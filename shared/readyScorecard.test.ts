import { describe, expect, it } from "vitest";
import { buildReadyScorecard, type ReadinessAnswer } from "./readyScorecard";

describe("KT-Ready Scorecard", () => {
  it("calculates an explainable readiness score and action plan", () => {
    const answers: ReadinessAnswer[] = [
      { area: "identity", status: "yes" },
      { area: "backup", status: "partial" },
      { area: "response", status: "no" },
      { area: "continuity", status: "unknown" },
    ];
    const result = buildReadyScorecard(answers);
    expect(result.score).toBe(3);
    expect(result.maxScore).toBe(8);
    expect(result.percentage).toBe(38);
    expect(result.priority).toBe("review");
    expect(result.gaps.map((gap) => gap.area)).toEqual(["backup", "response", "continuity"]);
  });

  it("redacts credential-like notes and performs no external action", () => {
    const result = buildReadyScorecard([{ area: "identity", status: "no", note: "senha=supersecret token=abc" }]);
    expect(result.answers[0]?.note).toMatch(/^\[redacted\](?: \[redacted\])*$/);
    expect(result.externalActions).toEqual([]);
    expect(result.disclaimer).toContain("não é auditoria");
  });

  it("limits input and does not certify or guarantee security", () => {
    const answers = Array.from({ length: 30 }, () => ({ area: "vendor" as const, status: "yes" as const }));
    const result = buildReadyScorecard(answers);
    expect(result.answers).toHaveLength(24);
    expect(result.disclaimer).toContain("não é auditoria");
    expect(result.disclaimer).toContain("garantia de segurança");
  });
});
