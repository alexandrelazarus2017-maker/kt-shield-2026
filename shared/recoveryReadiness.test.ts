import { describe, expect, it } from "vitest";
import { buildRecoveryPlan, evaluateRecovery, RECOVERY_CHECKS } from "./recoveryReadiness";

describe("KT-Recovery Readiness", () => {
  it("evaluates recovery readiness from explicit boolean answers", () => {
    const result = evaluateRecovery({ "critical-assets": true, "restore-test": true });
    expect(result.total).toBe(RECOVERY_CHECKS.length);
    expect(result.completed).toBe(2);
    expect(result.score).toBe(29);
    expect(result.disclaimer).toContain("não é auditoria");
  });

  it("creates actionable gaps without retaining backup contents or secrets", () => {
    const plan = buildRecoveryPlan({ "offline-copy": false });
    expect(plan).toHaveLength(RECOVERY_CHECKS.length);
    expect(plan.every((item) => item.action.includes("Não inclua credenciais"))).toBe(true);
    expect(JSON.stringify(plan)).not.toMatch(/BEGIN|password123|sk-[a-z0-9]+/i);
  });

  it("does not promise restoration or take external actions", () => {
    const result = evaluateRecovery({});
    expect(result).not.toHaveProperty("externalActions");
    expect(result.disclaimer).toContain("garantia de restauração");
  });
});
