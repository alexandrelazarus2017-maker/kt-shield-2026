export const HYGIENE_CHECKS = [
  { id: "mfa", label: "MFA ativado em contas críticas", category: "Acesso" },
  { id: "updates", label: "Atualizações automáticas habilitadas", category: "Dispositivos" },
  { id: "backups", label: "Backups testados e recuperáveis", category: "Continuidade" },
  { id: "passwords", label: "Senhas únicas e gerenciadas", category: "Acesso" },
  { id: "phishing-training", label: "Treinamento recorrente contra phishing", category: "Pessoas" },
  { id: "incident-plan", label: "Plano de resposta a incidentes", category: "Resposta" },
  { id: "email-auth", label: "SPF, DKIM e DMARC revisados", category: "Comunicação" },
  { id: "vendor-review", label: "Fornecedores críticos revisados", category: "Governança" },
] as const;

export type HygieneCheckId = (typeof HYGIENE_CHECKS)[number]["id"];
export type HygieneAnswers = Partial<Record<HygieneCheckId, boolean>>;

export function evaluateHygiene(answers: HygieneAnswers) {
  const completed = HYGIENE_CHECKS.filter((check) => answers[check.id] === true).length;
  const total = HYGIENE_CHECKS.length;
  const score = Math.round((completed / total) * 100);
  const gaps = HYGIENE_CHECKS.filter((check) => answers[check.id] !== true).map((check) => ({ id: check.id, label: check.label, category: check.category }));
  return {
    score,
    completed,
    total,
    gaps,
    level: score >= 80 ? "base-strong" as const : score >= 50 ? "developing" as const : "priority" as const,
    disclaimer: "Indicador educativo baseado nas respostas fornecidas; não é auditoria, certificação, parecer jurídico ou garantia de segurança.",
  };
}

export function buildHygieneActionPlan(answers: HygieneAnswers) {
  return evaluateHygiene(answers).gaps.map((gap, index) => ({
    order: index + 1,
    title: `Revisar: ${gap.label}`,
    category: gap.category,
    action: `Defina um responsável e registre a evidência da prática “${gap.label}” sem incluir senhas, tokens ou dados pessoais.`,
  }));
}
