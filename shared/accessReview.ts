export type AccessReviewRow = {
  system: string;
  ownerRole: string;
  mfaEnabled: boolean;
  adminAccess: boolean;
  lastReviewedAt?: string;
};

export function evaluateAccessReview(rows: AccessReviewRow[]) {
  const normalized = rows.map((row) => ({
    system: row.system.trim().slice(0, 120),
    ownerRole: row.ownerRole.trim().slice(0, 80),
    mfaEnabled: row.mfaEnabled === true,
    adminAccess: row.adminAccess === true,
    lastReviewedAt: row.lastReviewedAt ?? null,
  }));
  const gaps = normalized.filter((row) => !row.mfaEnabled || row.adminAccess || !row.lastReviewedAt).map((row) => ({
    system: row.system,
    reasons: [
      ...(row.mfaEnabled ? [] : ["MFA não confirmado"]),
      ...(row.adminAccess ? ["Acesso administrativo requer revisão"] : []),
      ...(row.lastReviewedAt ? [] : ["Revisão ainda não registrada"]),
    ],
  }));
  const reviewed = normalized.filter((row) => Boolean(row.lastReviewedAt)).length;
  const score = normalized.length === 0 ? 0 : Math.round((reviewed / normalized.length) * 100);
  return {
    rows: normalized,
    gaps,
    reviewed,
    total: normalized.length,
    score,
    disclaimer: "Inventário interno baseado nas informações fornecidas; não é auditoria, não verifica contas externas e não altera permissões automaticamente.",
    externalActions: [] as string[],
  };
}
