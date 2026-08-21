import { describe, expect, it } from "vitest";
import { analyzeDeterministically, compareAnalysts, normalizeThreatArtifact } from "../shared/aiPilot";
import { collectAllowedThreatSources } from "./aiPilot";

describe("KT-Shield AI pilot", () => {
  it("minimizes signals and produces a human-reviewable deterministic verdict", () => {
    const verdict = analyzeDeterministically({
      eventId: " evt-1 ",
      merchantKey: " merchant-1 ",
      amountBand: "high",
      currency: "brl",
      paymentMethod: "pix",
      providerState: "chargeback",
      velocityBand: "high",
      technicalSignals: ["IP:REUSED", "IP:REUSED", "not allowed signal!"],
      deliveryMismatch: true,
    });
    expect(verdict.riskBand).toBe("high");
    expect(verdict.reviewRecommendation).toBe("high_review");
    expect(verdict.humanReviewRequired).toBe(true);
    expect(verdict.signals).toContain("provider:chargeback");
  });

  it("forces manual review when analysts diverge", () => {
    const a = analyzeDeterministically({ eventId: "1", merchantKey: "m", amountBand: "none", currency: "BRL", paymentMethod: "pix", providerState: "approved", velocityBand: "none", technicalSignals: [], deliveryMismatch: false });
    const b = { ...a, analyst: "llm" as const, riskBand: "high" as const, reviewRecommendation: "high_review" as const };
    const comparison = compareAnalysts(a, b);
    expect(comparison.divergent).toBe(true);
    expect(comparison.reviewRecommendation).toBe("manual_review");
    expect(comparison.riskBand).toBe("unknown");
  });

  it("normalizes a public threat artifact without executing its content", () => {
    const artifact = normalizeThreatArtifact({ source: "CISA", sourceUrl: "https://www.cisa.gov/advisories", title: "Phishing via fake payment page", summary: "A public advisory describes a phishing pattern.", publishedAt: null });
    expect(artifact.category).toBe("phishing");
    expect(artifact.fingerprint).toMatch(/^cisa-/);
  });

  it("continues when a public source is unavailable", async () => {
    const artifacts = await collectAllowedThreatSources(async (url) => {
      if (url.includes("cert.br")) throw new Error("simulated outage");
      return new Response(`<title>Public advisory</title><p>phishing and Pix</p>`, { status: 200 });
    });
    expect(artifacts.length).toBe(2);
    expect(artifacts.every(item => item.sourceUrl.startsWith("https://"))).toBe(true);
  });
});
