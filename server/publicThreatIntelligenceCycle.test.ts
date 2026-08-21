import { describe, expect, it } from "vitest";
import type { AnalystVerdict, ThreatArtifact } from "../shared/aiPilot";
import { buildPublicThreatAnalysisInput } from "../shared/publicThreatIntelligence";
import { runPublicThreatIntelligenceCycle } from "./publicThreatIntelligenceCycle";

const artifact: ThreatArtifact = {
  source: "CISA",
  sourceUrl: "https://www.cisa.gov/example",
  title: "Public advisory",
  summary: "A public advisory about phishing.",
  publishedAt: null,
  category: "phishing",
  fingerprint: "cisa-example-public-advisory",
};

const verdict: AnalystVerdict = {
  analyst: "deterministic",
  riskBand: "unknown",
  reviewRecommendation: "insufficient_data",
  signals: ["public:advisory"],
  counterSignals: [],
  uncertainties: ["public_context_only"],
  analystVersion: "test",
  modelId: "test",
  humanReviewRequired: true,
};

describe("public threat intelligence cycle", () => {
  it("minimizes public artifacts without creating a customer event", () => {
    const input = buildPublicThreatAnalysisInput({ ...artifact, category: "pix" });
    expect(input.eventId).toMatch(/^public-[a-f0-9]{32}$/);
    expect(input.merchantKey).toBe("public-threat-intelligence");
    expect(input.paymentMethod).toBe("pix");
    expect(input.amountBand).toBe("none");
    expect(input.technicalSignals).toContain("public:advisory");
  });

  it("persists and analyzes each artifact while containing individual failures", async () => {
    const persisted: string[] = [];
    const analyses: string[] = [];
    const result = await runPublicThreatIntelligenceCycle({
      collect: async () => [artifact, { ...artifact, fingerprint: "cisa-failing-public-advisory" }],
      persistArtifact: async (item) => { persisted.push(item.fingerprint); },
      analyze: async (input) => {
        if (input.eventId.endsWith("00000000")) throw new Error("unreachable branch");
        return { deterministic: verdict, llm: { ...verdict, analyst: "llm" }, comparison: { riskBand: "unknown", reviewRecommendation: "manual_review", divergent: true, reasons: ["test_divergence"] } };
      },
      persistAnalysis: async (input) => { analyses.push(input.eventId); },
    });
    expect(result).toEqual({ collected: 2, persisted: 2, analyzed: 2, failed: 0, mode: "public_non_financial_intelligence" });
    expect(persisted).toHaveLength(2);
    expect(analyses).toHaveLength(2);
  });

  it("continues after an analysis failure without producing editorial output", async () => {
    const result = await runPublicThreatIntelligenceCycle({
      collect: async () => [artifact],
      persistArtifact: async () => undefined,
      analyze: async () => { throw new Error("model unavailable"); },
      persistAnalysis: async () => undefined,
    });
    expect(result).toEqual({ collected: 1, persisted: 1, analyzed: 0, failed: 1, mode: "public_non_financial_intelligence" });
  });

  it("caps potentially slow A/B analysis attempts for a scheduled callback while preserving public artifacts", async () => {
    const analyses: string[] = [];
    const result = await runPublicThreatIntelligenceCycle({
      collect: async () => [artifact, { ...artifact, fingerprint: "cert-public-advisory" }],
      persistArtifact: async () => undefined,
      analyze: async (input) => {
        analyses.push(input.eventId);
        return { deterministic: verdict, llm: { ...verdict, analyst: "llm" }, comparison: { riskBand: "unknown", reviewRecommendation: "manual_review", divergent: false, reasons: [] } };
      },
      persistAnalysis: async () => undefined,
    }, { maxAnalysisAttempts: 1 });

    expect(result).toEqual({ collected: 2, persisted: 2, analyzed: 1, failed: 0, mode: "public_non_financial_intelligence" });
    expect(analyses).toHaveLength(1);
  });

  it("records a slow A/B analysis as a contained failure before the callback deadline", async () => {
    const result = await runPublicThreatIntelligenceCycle({
      collect: async () => [artifact, { ...artifact, fingerprint: "cisc-public-advisory" }],
      persistArtifact: async () => undefined,
      analyze: async () => new Promise(() => undefined),
      persistAnalysis: async () => undefined,
    }, { maxAnalysisAttempts: 1, analysisTimeoutMs: 10 });

    expect(result).toEqual({ collected: 2, persisted: 2, analyzed: 0, failed: 1, mode: "public_non_financial_intelligence" });
  });
});
