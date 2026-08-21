import { describe, expect, it } from "vitest";
import { buildHumanReviewPacket, buildOfflineRuleProposal, assessSourceFreshness, redactSensitiveRecord } from "./pilotTools";
import { analyzeDeterministically, compareAnalysts, normalizeThreatArtifact } from "./aiPilot";

describe("KT-Shield pilot tools", () => {
  const event = { eventId: "evt", merchantKey: "merchant", amountBand: "medium" as const, currency: "BRL", paymentMethod: "pix" as const, providerState: "approved" as const, velocityBand: "low" as const, technicalSignals: ["device:new"], deliveryMismatch: false };

  it("redacts secrets and long card-like values", () => {
    const safe = redactSensitiveRecord({ token: "secret-value", cvv: "123", note: "4111111111111111" });
    expect(safe).toEqual({ token: "[REDACTED]", cvv: "[REDACTED]", note: "[REDACTED]" });
  });

  it("creates a human-only review packet", () => {
    const a = analyzeDeterministically(event);
    const b = { ...a, analyst: "llm" as const, riskBand: "high" as const, reviewRecommendation: "high_review" as const };
    const packet = buildHumanReviewPacket({ eventId: event.eventId, deterministic: a, llm: b, comparison: compareAnalysts(a, b) });
    expect(packet.status).toBe("needs_human_review");
    expect(packet.decisionAuthority).toBe("human_operator_only");
    expect(packet.forbiddenActions).toContain("charge");
  });

  it("marks freshness without claiming predictive certainty", () => {
    const artifact = normalizeThreatArtifact({ source: "CISA", sourceUrl: "https://cisa.gov/a", title: "Phishing", summary: "alert", publishedAt: "2026-08-15T00:00:00Z" });
    expect(assessSourceFreshness(artifact, new Date("2026-08-15T12:00:00Z")).status).toBe("fresh");
  });

  it("creates a candidate rule that cannot change production", () => {
    const artifact = normalizeThreatArtifact({ source: "CERT.br", sourceUrl: "https://cert.br/a", title: "Pix phishing", summary: "public alert", publishedAt: null });
    const proposal = buildOfflineRuleProposal(artifact, ["payment:pix", "channel:whatsapp"]);
    expect(proposal.state).toBe("candidate");
    expect(proposal.requiresOfflineTest).toBe(true);
    expect(proposal.changesProductionAutomatically).toBe(false);
  });
});
