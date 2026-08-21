import type { AnalystComparison, AnalystVerdict, ThreatArtifact } from "./aiPilot";

const SECRET_KEYS = /card|cvv|cvc|token|secret|password|senha|credential|credencial|access[_-]?key/i;

export function redactSensitiveRecord(input: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(input).map(([key, value]) => {
    if (SECRET_KEYS.test(key)) return [key, "[REDACTED]"];
    if (typeof value === "string" && /\b\d{12,19}\b/.test(value)) return [key, "[REDACTED]"];
    return [key, value];
  }));
}

export function buildHumanReviewPacket(input: {
  eventId: string;
  deterministic: AnalystVerdict;
  llm: AnalystVerdict;
  comparison: AnalystComparison;
}) {
  return {
    eventId: input.eventId,
    status: input.comparison.divergent ? "needs_human_review" : input.comparison.reviewRecommendation === "high_review" ? "priority_human_review" : "reviewable",
    decisionAuthority: "human_operator_only",
    forbiddenActions: ["charge", "transfer", "block_person", "cancel_service", "accuse_buyer"],
    analysts: [input.deterministic, input.llm],
    comparison: input.comparison,
  } as const;
}

export function assessSourceFreshness(artifact: ThreatArtifact, now = new Date()) {
  const published = artifact.publishedAt ? new Date(artifact.publishedAt) : null;
  if (!published || Number.isNaN(published.getTime())) return { status: "unknown" as const, ageHours: null };
  const ageHours = Math.max(0, (now.getTime() - published.getTime()) / 3_600_000);
  return { status: ageHours <= 72 ? "fresh" as const : ageHours <= 720 ? "aging" as const : "stale" as const, ageHours };
}

export function buildOfflineRuleProposal(artifact: ThreatArtifact, signals: string[]) {
  return {
    state: "candidate" as const,
    title: `Candidato: ${artifact.title}`.slice(0, 255),
    sourceUrl: artifact.sourceUrl,
    source: artifact.source,
    category: artifact.category,
    observableSignals: Array.from(new Set(signals)).slice(0, 24),
    requiresOfflineTest: true,
    requiresHumanApproval: true,
    changesProductionAutomatically: false,
  };
}
