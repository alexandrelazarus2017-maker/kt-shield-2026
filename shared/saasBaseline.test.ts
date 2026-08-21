import { describe, expect, it } from "vitest";
import { evaluateSaaSBaseline, type SaasControlInput } from "./saasBaseline";

describe("KT-SaaS Baseline", () => {
  it("scores manual controls and returns actionable gaps", () => {
    const inputs: SaasControlInput[] = [
      { control: "mfa", status: "present" },
      { control: "logging", status: "partial" },
      { control: "sharing", status: "missing" },
      { control: "owner", status: "unknown" },
    ];
    const result = evaluateSaaSBaseline(inputs);
    expect(result.score).toBe(3);
    expect(result.maxScore).toBe(8);
    expect(result.percentage).toBe(38);
    expect(result.gaps.map((gap) => gap.control)).toEqual(["logging", "sharing", "owner"]);
    expect(result.actions).toHaveLength(3);
  });

  it("redacts credential-like note content and performs no external action", () => {
    const result = evaluateSaaSBaseline([{ control: "mfa", status: "missing", note: "token=secret-value" }]);
    expect(result.inputs[0]?.note).toBe("[redacted]");
    expect(result.externalActions).toEqual([]);
    expect(result.disclaimer).toContain("não é auditoria");
  });

  it("does not certify compliance and limits manual input", () => {
    const inputs = Array.from({ length: 40 }, () => ({ control: "mfa" as const, status: "present" as const }));
    const result = evaluateSaaSBaseline(inputs);
    expect(result.inputs).toHaveLength(30);
    expect(result.disclaimer).toContain("certificação");
  });
});
