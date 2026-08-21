export const ownerFactorTypes = ["linked_device", "hardware_key", "offline_codes", "personal_email", "kingstech_email"] as const;
export type OwnerFactorType = (typeof ownerFactorTypes)[number];

export const ownerFactorStates = ["not_configured", "pending", "active", "revoked", "expired"] as const;
export type OwnerFactorState = (typeof ownerFactorStates)[number];

export const ownerRecoveryLocks = ["none", "recovery_pending", "recovery_verifying", "recovery_completed", "recovery_expired"] as const;
export type OwnerRecoveryLock = (typeof ownerRecoveryLocks)[number];

export const ownerStepUpPurposes = ["factor_binding", "offline_codes", "critical_action"] as const;
export type OwnerStepUpPurpose = (typeof ownerStepUpPurposes)[number];

export type OwnerSensitiveAction = "factor_binding" | "offline_codes" | "editorial_approval" | "integration_change" | "billing_change";

export const ownerFactorLabels: Record<OwnerFactorType, string> = {
  linked_device: "Dispositivo vinculado",
  hardware_key: "Chave física",
  offline_codes: "Códigos offline",
  personal_email: "E-mail pessoal",
  kingstech_email: "E-mail KingsTech",
};

export function getOwnerRecoveryReadiness(factors: Array<{ factorType: OwnerFactorType; state: OwnerFactorState }>, lockState: OwnerRecoveryLock) {
  const activeFactorTypes = new Set(factors.filter((factor) => factor.state === "active").map((factor) => factor.factorType));
  const missing = ownerFactorTypes.filter((factorType) => !activeFactorTypes.has(factorType));
  return {
    active: activeFactorTypes.size,
    total: ownerFactorTypes.length,
    missing,
    recoveryLocked: ["recovery_pending", "recovery_verifying"].includes(lockState),
    canBeginSensitiveAction: activeFactorTypes.size >= 2 && lockState === "none",
  };
}

export function canStartOwnerRecovery(input: { lockState: OwnerRecoveryLock; verifiedFactors: number }) {
  return input.lockState === "none" && input.verifiedFactors >= 2;
}

/**
 * Fails closed for any irreversible owner action. A valid owner identity alone
 * is insufficient: recovery must be clear, at least two factors must be active,
 * and a recent proof from a physical authenticator is required.
 */
export function getSensitiveActionGuard(input: {
  factors: Array<{ factorType: OwnerFactorType; state: OwnerFactorState }>;
  lockState: OwnerRecoveryLock;
  hasValidStepUpSession: boolean;
}) {
  const readiness = getOwnerRecoveryReadiness(input.factors, input.lockState);
  if (readiness.recoveryLocked) return { allowed: false as const, reason: "recovery-locked" as const };
  if (readiness.active < 2) return { allowed: false as const, reason: "insufficient-active-factors" as const };
  if (!input.hasValidStepUpSession) return { allowed: false as const, reason: "step-up-required" as const };
  return { allowed: true as const, reason: null };
}

/** Offline-code generation and physical-factor binding require a recent hardware-backed step-up. */
export function canManageRecoveryFactor(input: {
  purpose: OwnerStepUpPurpose;
  verifiedByFactor: OwnerFactorType | null;
  factors: Array<{ factorType: OwnerFactorType; state: OwnerFactorState }>;
  lockState: OwnerRecoveryLock;
  hasValidStepUpSession: boolean;
}) {
  const guard = getSensitiveActionGuard(input);
  if (!guard.allowed) return guard;
  if (!input.verifiedByFactor || !["linked_device", "hardware_key"].includes(input.verifiedByFactor)) {
    return { allowed: false as const, reason: "hardware-step-up-required" as const };
  }
  if (!ownerStepUpPurposes.includes(input.purpose)) return { allowed: false as const, reason: "invalid-purpose" as const };
  return { allowed: true as const, reason: null };
}
