export const STRESS_TEST_DURATION_MS = 2 * 60 * 60 * 1000;

export type StressTestStatus = "active" | "expired" | "cancelled";

export type StressTestWindow = {
  startsAt: Date;
  expiresAt: Date;
  status: StressTestStatus;
};

export function buildStressTestWindow(now = new Date()): StressTestWindow {
  return {
    startsAt: now,
    expiresAt: new Date(now.getTime() + STRESS_TEST_DURATION_MS),
    status: "active",
  };
}

export function resolveStressTestStatus(session: StressTestWindow, now = new Date()): StressTestStatus {
  if (session.status !== "active") return session.status;
  return session.expiresAt.getTime() <= now.getTime() ? "expired" : "active";
}

export function canUseStressTest(session: StressTestWindow | null | undefined, now = new Date()) {
  return Boolean(session && resolveStressTestStatus(session, now) === "active");
}

export type StressTestVerificationState = "pending" | "available";
export type StressTestVerificationOutcome = "inconclusive" | "observed_with_limits";

export type StressTestVerificationReport = {
  state: StressTestVerificationState;
  outcome: StressTestVerificationOutcome;
  scopeObserved: string[];
  evidenceProcessed: string[];
  findings: string[];
  uncertainties: string[];
  recommendations: string[];
  generatedAt: Date | null;
};

/**
 * An evidence receipt is deliberately limited to opaque, session-scoped
 * operational metadata. It cannot carry a transaction, message, credential,
 * customer identifier or raw connector payload.
 */
export type AuthorizedStressTestEvidence = {
  source: "authorized_test_fixture" | "authorized_connector";
  kind: "integration_health" | "request_pattern" | "security_event";
  status: "observed" | "degraded" | "blocked_by_policy";
  observedAt: Date;
};

export function validateAuthorizedStressTestEvidence(evidence: AuthorizedStressTestEvidence) {
  if (!(evidence.observedAt instanceof Date) || Number.isNaN(evidence.observedAt.getTime())) {
    return { valid: false as const, reason: "observed_at_invalid" };
  }
  if (evidence.source !== "authorized_test_fixture" && evidence.source !== "authorized_connector") {
    return { valid: false as const, reason: "source_not_authorized" };
  }
  if (!["integration_health", "request_pattern", "security_event"].includes(evidence.kind)) {
    return { valid: false as const, reason: "kind_not_allowed" };
  }
  if (!["observed", "degraded", "blocked_by_policy"].includes(evidence.status)) {
    return { valid: false as const, reason: "status_not_allowed" };
  }
  return { valid: true as const };
}

function summarizeEvidence(evidence: AuthorizedStressTestEvidence[]) {
  const unique = new Map<string, AuthorizedStressTestEvidence>();
  for (const item of evidence) {
    const validation = validateAuthorizedStressTestEvidence(item);
    if (!validation.valid) continue;
    unique.set(`${item.source}:${item.kind}:${item.status}`, item);
  }
  return Array.from(unique.values()).slice(0, 12);
}

/**
 * Produces an auditable report without asserting that any customer system,
 * transaction or account has been inspected when no authorized evidence exists.
 */
export function buildStressTestVerificationReport(session: StressTestWindow, evidence: AuthorizedStressTestEvidence[] = [], now = new Date()): StressTestVerificationReport {
  const status = resolveStressTestStatus(session, now);
  const observedEvidence = summarizeEvidence(evidence);
  const evidenceLabels = observedEvidence.map((item) => `Indicador autorizado: ${item.source} · ${item.kind} · ${item.status}.`);
  if (status === "active") {
    return {
      state: "pending",
      outcome: "inconclusive",
      scopeObserved: ["Janela temporária de avaliação vinculada à conta autenticada."],
      evidenceProcessed: observedEvidence.length ? evidenceLabels : ["Registro de início da sessão; nenhuma evidência de cliente foi processada nesta etapa."],
      findings: ["A avaliação permanece em andamento até o encerramento da janela de duas horas."],
      uncertainties: ["Nenhuma evidência autoriza decisão automática, bloqueio, cobrança ou ação sobre clientes."],
      recommendations: ["Conecte somente fontes autorizadas e mantenha a revisão humana antes de qualquer decisão operacional."],
      generatedAt: null,
    };
  }

  if (observedEvidence.length) {
    return {
      state: "available",
      outcome: "observed_with_limits",
      scopeObserved: ["Janela temporária de avaliação concluída na conta autenticada.", "Somente metadados operacionais autorizados e minimizados foram considerados."],
      evidenceProcessed: evidenceLabels,
      findings: [`Foram processados ${observedEvidence.length} indicador(es) operacional(is) autorizado(s), sem payloads de cliente.`],
      uncertainties: ["Indicadores operacionais não identificam pessoas, não provam fraude e não avaliam uma transação específica.", "O resultado depende de revisão humana e de fonte autorizada compatível com o escopo do teste."],
      recommendations: ["Revisar os indicadores com o responsável antes de qualquer decisão.", "Manter a coleta limitada a fontes autorizadas, dados minimizados e trilha de auditoria."],
      generatedAt: now,
    };
  }

  return {
    state: "available",
    outcome: "inconclusive",
    scopeObserved: ["Janela temporária de avaliação concluída na conta autenticada."],
    evidenceProcessed: ["Registro de início e encerramento da sessão; nenhuma evidência de cliente ou pagamento foi processada."],
    findings: ["A sessão foi concluída sem observação suficiente para confirmar um cenário de risco específico."],
    uncertainties: ["O resultado não representa análise do ambiente, transações, contas ou clientes sem uma fonte autorizada conectada."],
    recommendations: ["Antes de depender de alertas, valide uma integração autorizada, o fluxo de evidências e a revisão humana dos resultados."],
    generatedAt: now,
  };
}
