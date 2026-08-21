import { describe, expect, it } from "vitest";
import { canManageRecoveryFactor, canStartOwnerRecovery, getOwnerRecoveryReadiness, getSensitiveActionGuard } from "./ownerRecovery";

describe("recuperação do proprietário", () => {
  it("lista os cinco fatores sem aceitar um único e-mail como recuperação completa", () => {
    const readiness = getOwnerRecoveryReadiness([
      { factorType: "personal_email", state: "active" },
    ], "none");
    expect(readiness.active).toBe(1);
    expect(readiness.missing).toContain("kingstech_email");
    expect(readiness.canBeginSensitiveAction).toBe(false);
  });

  it("bloqueia ações sensíveis enquanto uma recuperação está pendente", () => {
    const readiness = getOwnerRecoveryReadiness([
      { factorType: "linked_device", state: "active" },
      { factorType: "hardware_key", state: "active" },
    ], "recovery_verifying");
    expect(readiness.recoveryLocked).toBe(true);
    expect(readiness.canBeginSensitiveAction).toBe(false);
    expect(canStartOwnerRecovery({ lockState: "recovery_pending", verifiedFactors: 2 })).toBe(false);
  });

  it("exige sessão reforçada recente mesmo quando existem dois fatores ativos", () => {
    const factors = [
      { factorType: "linked_device" as const, state: "active" as const },
      { factorType: "hardware_key" as const, state: "active" as const },
    ];
    expect(getSensitiveActionGuard({ factors, lockState: "none", hasValidStepUpSession: false }))
      .toEqual({ allowed: false, reason: "step-up-required" });
    expect(getSensitiveActionGuard({ factors, lockState: "none", hasValidStepUpSession: true }))
      .toEqual({ allowed: true, reason: null });
  });

  it("impede gerar códigos offline ou vincular fator com desafio de e-mail isolado", () => {
    const factors = [
      { factorType: "linked_device" as const, state: "active" as const },
      { factorType: "personal_email" as const, state: "active" as const },
    ];
    expect(canManageRecoveryFactor({
      purpose: "offline_codes",
      verifiedByFactor: "personal_email",
      factors,
      lockState: "none",
      hasValidStepUpSession: true,
    })).toEqual({ allowed: false, reason: "hardware-step-up-required" });
  });

  it("falha fechado para vínculo de fator quando a recuperação está ativa", () => {
    const factors = [
      { factorType: "linked_device" as const, state: "active" as const },
      { factorType: "hardware_key" as const, state: "active" as const },
    ];
    expect(canManageRecoveryFactor({
      purpose: "factor_binding",
      verifiedByFactor: "hardware_key",
      factors,
      lockState: "recovery_verifying",
      hasValidStepUpSession: true,
    })).toEqual({ allowed: false, reason: "recovery-locked" });
  });
});
