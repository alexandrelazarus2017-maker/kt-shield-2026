export const RECOVERY_CHECKS = [
  { id: "critical-assets", label: "Ativos e serviços críticos identificados", category: "Prioridade" },
  { id: "backup-frequency", label: "Frequência de backup definida", category: "Backup" },
  { id: "restore-test", label: "Restauração parcial testada", category: "Recuperação" },
  { id: "offline-copy", label: "Existe cópia isolada ou offline", category: "Resiliência" },
  { id: "rto-rpo", label: "Objetivos de recuperação documentados", category: "Continuidade" },
  { id: "manual-operation", label: "Procedimento manual para serviço crítico", category: "Continuidade" },
  { id: "owner", label: "Responsável pela recuperação definido", category: "Governança" },
] as const;

export type RecoveryCheckId = (typeof RECOVERY_CHECKS)[number]["id"];
export type RecoveryAnswers = Partial<Record<RecoveryCheckId, boolean>>;

export function evaluateRecovery(answers: RecoveryAnswers) {
  const completed = RECOVERY_CHECKS.filter((check) => answers[check.id] === true).length;
  const total = RECOVERY_CHECKS.length;
  const score = Math.round((completed / total) * 100);
  const gaps = RECOVERY_CHECKS.filter((check) => answers[check.id] !== true).map(({ id, label, category }) => ({ id, label, category }));
  return {
    score,
    completed,
    total,
    gaps,
    level: score >= 80 ? "readying" as const : score >= 50 ? "developing" as const : "priority" as const,
    disclaimer: "Indicador educativo baseado nas respostas fornecidas; não é auditoria, certificação, garantia de restauração ou plano profissional de continuidade.",
  };
}

export function buildRecoveryPlan(answers: RecoveryAnswers) {
  return evaluateRecovery(answers).gaps.map((gap, index) => ({
    order: index + 1,
    title: `Revisar: ${gap.label}`,
    category: gap.category,
    action: `Defina evidência e responsável para “${gap.label}”. Não inclua credenciais, chaves ou conteúdo de backup no relatório.`,
  }));
}
