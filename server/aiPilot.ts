import { invokeLLM } from "./_core/llm";
import { analyzeDeterministically, compareAnalysts, minimizeThreatEvent, normalizeThreatArtifact, type AnalystVerdict, type MinimizedThreatEvent, type ThreatArtifact } from "../shared/aiPilot";

const analystSchema = {
  name: "ktshield_analyst_verdict",
  strict: true,
  schema: {
    type: "object",
    properties: {
      risk_band: { type: "string", enum: ["low", "medium", "high", "unknown"] },
      review_recommendation: { type: "string", enum: ["low_review", "manual_review", "high_review", "insufficient_data"] },
      signals: { type: "array", items: { type: "string" } },
      counter_signals: { type: "array", items: { type: "string" } },
      uncertainties: { type: "array", items: { type: "string" } },
      human_review_required: { type: "boolean" },
    },
    required: ["risk_band", "review_recommendation", "signals", "counter_signals", "uncertainties", "human_review_required"],
    additionalProperties: false,
  },
} as const;

function contentToText(content: string | Array<{ type: string; text?: string }>): string {
  if (typeof content === "string") return content;
  return content.map(part => part.text ?? "").join("\n");
}

export async function analyzeWithLlm(input: MinimizedThreatEvent): Promise<AnalystVerdict> {
  const event = minimizeThreatEvent(input);
  const response = await invokeLLM({
    model: "gpt-5-mini",
    reasoning: { effort: "minimal" },
    messages: [
      {
        role: "system",
        content: "Você é o analista LLM do KT-Shield. Analise somente sinais minimizados de uma transação. Não identifique pessoas, não declare alguém fraudador, não aprove ou recuse pagamento e não faça decisões financeiras. Gere JSON estrito com recomendação de revisão humana. Se os dados forem insuficientes, use insufficient_data.",
      },
      { role: "user", content: JSON.stringify(event) },
    ],
    response_format: { type: "json_schema", json_schema: analystSchema },
  });
  const raw = response.choices[0]?.message?.content;
  if (!raw) throw new Error("LLM analyst returned empty content");
  const parsed = JSON.parse(contentToText(raw));
  return {
    analyst: "llm",
    riskBand: parsed.risk_band,
    reviewRecommendation: parsed.review_recommendation,
    signals: parsed.signals.slice(0, 24),
    counterSignals: parsed.counter_signals.slice(0, 24),
    uncertainties: parsed.uncertainties.slice(0, 24),
    analystVersion: "llm-2026.08.1",
    modelId: response.model || "gpt-5-mini",
    humanReviewRequired: parsed.human_review_required || parsed.review_recommendation !== "low_review",
  };
}

export async function runPilotAnalysis(input: MinimizedThreatEvent) {
  const deterministic = analyzeDeterministically(input);
  const llm = await analyzeWithLlm(input);
  return { deterministic, llm, comparison: compareAnalysts(deterministic, llm), mode: "non_financial_pilot" as const };
}

type FetchLike = typeof fetch;
const PUBLIC_SOURCE_FETCH_TIMEOUT_MS = 6_000;
const ALLOWED_SOURCES = [
  { source: "CISC", url: "https://www.gov.br/cisc/pt-br/alertas-de-golpes-digitais/golpistas-enviam-mensagens-no-whatsapp-se-passando-por-entidades-do-governo" },
  { source: "CERT.br", url: "https://stats.cert.br/incidentes/" },
  { source: "CISA", url: "https://www.cisa.gov/news-events/cybersecurity-advisories" },
] as const;

export function getAllowedThreatSources() {
  return ALLOWED_SOURCES.map(item => ({ ...item }));
}

export async function collectAllowedThreatSources(fetcher: FetchLike = fetch): Promise<ThreatArtifact[]> {
  const artifacts = await Promise.all(ALLOWED_SOURCES.map(async (source) => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), PUBLIC_SOURCE_FETCH_TIMEOUT_MS);
    try {
      const response = await fetcher(source.url, { headers: { accept: "text/html,application/xhtml+xml" }, signal: controller.signal });
      if (!response.ok) return null;
      const html = await response.text();
      const title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() || `${source.source} public alert page`;
      const text = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      return normalizeThreatArtifact({ source: source.source, sourceUrl: source.url, title, summary: text.slice(0, 1800), publishedAt: null });
    } catch {
      // A source outage is contained; other permitted sources remain available.
      return null;
    } finally {
      clearTimeout(timeout);
    }
  }));
  return artifacts.filter((artifact): artifact is ThreatArtifact => artifact !== null);
}
