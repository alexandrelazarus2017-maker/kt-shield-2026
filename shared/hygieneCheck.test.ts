import { describe, expect, it } from "vitest";
import { buildHygieneActionPlan, evaluateHygiene, HYGIENE_CHECKS } from "./hygieneCheck";

describe("KT-Hygiene Check", () => {
  it("produces an explainable score from boolean answers", () => {
    const result = evaluateHygiene({ mfa: true, backups: true });
    expect(result.total).toBe(HYGIENE_CHECKS.length);
    expect(result.completed).toBe(2);
    expect(result.score).toBe(25);
    expect(result.gaps.some((gap) => gap.id === "mfa")).toBe(false);
    expect(result.disclaimer).toContain("não é auditoria");
  });

  it("creates a safe action plan without retaining credentials", () => {
    const plan = buildHygieneActionPlan({ passwords: false });
    expect(plan.length).toBe(HYGIENE_CHECKS.length);
    expect(plan[0].action).not.toMatch(/password123|sk-[a-z0-9]+|cpf|email@/i);
    expect(plan.every((item) => item.action.includes("sem incluir senhas"))).toBe(true);
  });

  it("does not classify people or make financial decisions", () => {
    const result = evaluateHygiene({ mfa: true });
    expect(result).not.toHaveProperty("person");
    expect(result).not.toHaveProperty("decision");
    expect(result).not.toHaveProperty("financialAction");
  });
});
