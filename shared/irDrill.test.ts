import { describe, expect, it } from "vitest";
import { buildIrDrill, listIrScenarios } from "./irDrill";

describe("KT-IR Drill", () => {
  it("lists safe, explicit incident scenarios", () => {
    const scenarios = listIrScenarios();
    expect(scenarios.map((item) => item.id)).toEqual(["phishing", "ransomware", "service-outage"]);
  });

  it("builds an auditable exercise with before, during and after phases", () => {
    const drill = buildIrDrill("ransomware");
    expect(drill.steps.map((step) => step.phase)).toEqual(["before", "during", "during", "after"]);
    expect(drill.steps.every((step) => step.evidence.length > 0 && step.ownerRole.length > 0)).toBe(true);
    expect(drill.disclaimer).toContain("Exercício educativo");
  });

  it("does not execute external actions or make claims about people", () => {
    const drill = buildIrDrill("phishing");
    expect(drill.externalActions).toEqual([]);
    expect(JSON.stringify(drill)).not.toMatch(/culpado|criminoso|bloquear pessoa|cobrar/i);
  });
});
