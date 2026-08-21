import type { AnalystComparison, AnalystVerdict, MinimizedThreatEvent, ThreatArtifact } from "../shared/aiPilot";
import { buildPublicThreatAnalysisInput } from "../shared/publicThreatIntelligence";
import { collectAllowedThreatSources, runPilotAnalysis } from "./aiPilot";
import { persistPilotRun, upsertThreatArtifact } from "./db";

type CycleDependencies = {
  collect?: () => Promise<ThreatArtifact[]>;
  persistArtifact?: (artifact: ThreatArtifact) => Promise<unknown>;
  analyze?: (input: MinimizedThreatEvent) => Promise<{ deterministic: AnalystVerdict; llm: AnalystVerdict; comparison: AnalystComparison }>;
  persistAnalysis?: (input: { eventId: string; minimizedInput: Record<string, unknown>; deterministic: AnalystVerdict; llm: AnalystVerdict; comparison: AnalystComparison }) => Promise<unknown>;
};

export type PublicThreatCycleOptions = {
  /** Caps potentially slow LLM calls while preserving collection and artifact persistence. */
  maxAnalysisAttempts?: number;
  /** Fails a slow analysis attempt before the Heartbeat callback response budget is exhausted. */
  analysisTimeoutMs?: number;
};

export type PublicThreatCycleResult = {
  collected: number;
  persisted: number;
  analyzed: number;
  failed: number;
  mode: "public_non_financial_intelligence";
};

function resolveWithin<T>(work: () => Promise<T>, timeoutMs?: number): Promise<T> {
  if (!timeoutMs || timeoutMs <= 0) return work();
  return new Promise<T>((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("public threat analysis deadline exceeded")), timeoutMs);
    void work().then(resolve, reject).finally(() => clearTimeout(timeout));
  });
}

/**
 * Executes the collector -> A/B analysis portion of the four-role design.
 * This cycle never creates restricted-risk records, editorial briefs, packages,
 * deliveries, or external actions. Artifact writes use fingerprints so retries are safe.
 */
export async function runPublicThreatIntelligenceCycle(
  deps: CycleDependencies = {},
  options: PublicThreatCycleOptions = {},
): Promise<PublicThreatCycleResult> {
  const collect = deps.collect ?? collectAllowedThreatSources;
  const persistArtifact = deps.persistArtifact ?? upsertThreatArtifact;
  const analyze = deps.analyze ?? runPilotAnalysis;
  const persistAnalysis = deps.persistAnalysis ?? persistPilotRun;
  const artifacts = await collect();
  let persisted = 0;
  let analyzed = 0;
  let failed = 0;
  let analysisAttempts = 0;
  const maxAnalysisAttempts = Math.max(0, options.maxAnalysisAttempts ?? Number.POSITIVE_INFINITY);

  for (const artifact of artifacts) {
    try {
      await persistArtifact(artifact);
      persisted += 1;
      if (analysisAttempts >= maxAnalysisAttempts) continue;
      analysisAttempts += 1;
      const minimizedInput = buildPublicThreatAnalysisInput(artifact);
      const result = await resolveWithin(() => analyze(minimizedInput), options.analysisTimeoutMs);
      await persistAnalysis({
        eventId: minimizedInput.eventId,
        minimizedInput,
        deterministic: result.deterministic,
        llm: result.llm,
        comparison: result.comparison,
      });
      analyzed += 1;
    } catch {
      // One unavailable source, model error, or persistence error must not abort the full cycle.
      failed += 1;
    }
  }

  return { collected: artifacts.length, persisted, analyzed, failed, mode: "public_non_financial_intelligence" };
}

/**
 * Heartbeat callbacks have a short response budget. One A/B pass per hour keeps
 * the public pilot responsive while later runs distribute analysis across sources.
 */
export function runHourlyPublicThreatIntelligenceCycle(): Promise<PublicThreatCycleResult> {
  return runPublicThreatIntelligenceCycle({}, { maxAnalysisAttempts: 1, analysisTimeoutMs: 16_000 });
}
