import { describe, expect, it } from "vitest";
import { evaluateAccessReview } from "./accessReview";

describe("KT-Access Review", () => {
  it("normalizes a manual inventory and calculates reviewed coverage", () => {
    const result = evaluateAccessReview([
      { system: " Email ", ownerRole: "admin", mfaEnabled: true, adminAccess: false, lastReviewedAt: "2026-08-16" },
      { system: "CRM", ownerRole: "sales", mfaEnabled: false, adminAccess: true },
    ]);
    expect(result.total).toBe(2);
    expect(result.reviewed).toBe(1);
    expect(result.score).toBe(50);
    expect(result.gaps[0].reasons).toContain("MFA não confirmado");
  });

  it("does not retain secrets or access credentials", () => {
    const result = evaluateAccessReview([{ system: "Email", ownerRole: "admin", mfaEnabled: true, adminAccess: false }]);
    expect(JSON.stringify(result)).not.toMatch(/password|token|secret|BEGIN PRIVATE KEY/i);
    expect(result.externalActions).toEqual([]);
  });

  it("does not produce an external blocking decision", () => {
    const result = evaluateAccessReview([]);
    expect(result.disclaimer).toContain("não altera permissões automaticamente");
    expect(result).not.toHaveProperty("block");
  });
});
