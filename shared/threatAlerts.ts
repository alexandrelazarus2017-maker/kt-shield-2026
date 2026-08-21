import type { ThreatArtifact } from "./aiPilot";

export function buildDefensiveAlert(artifact: ThreatArtifact, signals: string[] = []) {
  return {
    title: `Possível padrão de fraude: ${artifact.title}`.slice(0, 255),
    source: artifact.source,
    sourceUrl: artifact.sourceUrl,
    category: artifact.category,
    publishedAt: artifact.publishedAt,
    observedSignals: Array.from(new Set(signals)).slice(0, 24),
    message: "Alerta informativo para revisão humana; não confirma ocorrência, não prevê fraude e não bloqueia transações.",
    recommendation: "Revisar a fonte, comparar com sinais permitidos e considerar teste offline antes de qualquer mudança.",
    humanReviewRequired: true,
    changesProductionAutomatically: false,
  } as const;
}
