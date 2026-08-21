export type SaasControl = "mfa" | "logging" | "sharing" | "orphaned-accounts" | "owner" | "vendor-review";

export type SaasControlInput = {
  control: SaasControl;
  status: "present" | "partial" | "missing" | "unknown";
  note?: string;
};

const labels: Record<SaasControl, string> = {
  mfa: "MFA",
  logging: "logging e auditoria",
  sharing: "compartilhamento e links públicos",
  "orphaned-accounts": "contas órfãs",
  owner: "responsável pelo sistema",
  "vendor-review": "revisão do fornecedor",
};

export function evaluateSaaSBaseline(inputs: SaasControlInput[]) {
  const safeInputs = inputs.slice(0, 30).map((item) => ({
    control: item.control,
    status: item.status,
    note: typeof item.note === "string" ? item.note.slice(0, 240).replace(/(?:password|senha|token|secret|api[_ -]?key)\s*[:=]\s*\S+/gi, "[redacted]") : undefined,
  }));
  const score = safeInputs.reduce((sum, item) => sum + (item.status === "present" ? 2 : item.status === "partial" ? 1 : 0), 0);
  const max = safeInputs.length * 2;
  const gaps = safeInputs.filter((item) => item.status !== "present").map((item) => ({ control: item.control, label: labels[item.control], status: item.status }));
  return {
    score,
    maxScore: max,
    percentage: max ? Math.round((score / max) * 100) : 0,
    inputs: safeInputs,
    gaps,
    actions: gaps.map((gap) => `Revisar ${gap.label} e registrar responsável e evidência.`),
    externalActions: [] as string[],
    disclaimer: "Checklist educativo baseado em informações fornecidas manualmente; não é auditoria, certificação, atestado de conformidade ou alteração de configuração.",
  };
}
