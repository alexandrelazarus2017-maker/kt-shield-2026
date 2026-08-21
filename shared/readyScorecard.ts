export type ReadinessArea = "identity" | "backup" | "response" | "continuity" | "training" | "vendor";

export type ReadinessAnswer = {
  area: ReadinessArea;
  status: "yes" | "partial" | "no" | "unknown";
  note?: string;
};

const labels: Record<ReadinessArea, string> = {
  identity: "identidade e MFA",
  backup: "backup e restauração",
  response: "resposta a incidentes",
  continuity: "continuidade operacional",
  training: "treinamento de equipe",
  vendor: "risco de fornecedores",
};

export function buildReadyScorecard(answers: ReadinessAnswer[]) {
  const safeAnswers = answers.slice(0, 24).map((answer) => ({
    area: answer.area,
    status: answer.status,
    note: typeof answer.note === "string" ? answer.note.slice(0, 200).replace(/(?:password|senha|token|secret|api[_ -]?key|cartão)\s*[:=]\s*\S+/gi, "[redacted]") : undefined,
  }));
  const score = safeAnswers.reduce((sum, answer) => sum + (answer.status === "yes" ? 2 : answer.status === "partial" ? 1 : 0), 0);
  const maxScore = safeAnswers.length * 2;
  const gaps = safeAnswers.filter((answer) => answer.status !== "yes").map((answer) => ({ area: answer.area, label: labels[answer.area], status: answer.status, action: `Definir próximo passo verificável para ${labels[answer.area]}.` }));
  return {
    score,
    maxScore,
    percentage: maxScore ? Math.round((score / maxScore) * 100) : 0,
    answers: safeAnswers,
    gaps,
    priority: gaps.length >= 4 ? "high" as const : gaps.length > 0 ? "review" as const : "maintain" as const,
    externalActions: [] as string[],
    disclaimer: "Autoavaliação educativa baseada em respostas informadas; não é auditoria, certificação, conformidade jurídica, seguro ou garantia de segurança.",
  };
}
