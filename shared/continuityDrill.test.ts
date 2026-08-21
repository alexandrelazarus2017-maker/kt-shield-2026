import { describe, expect, it } from "vitest";
import { createContinuityDrill } from "./continuityDrill";

describe("KT-Continuity Drill", () => {
  it("creates a guided scenario with owners and evidence prompts", () => {
    const result = createContinuityDrill("ransomware", "líder de continuidade");
    expect(result.steps).toHaveLength(3);
    expect(result.steps[0]?.ownerRole).toBe("líder de continuidade");
    expect(result.steps.every((step) => step.evidence.includes("sem incluir segredos"))).toBe(true);
    expect(result.status).toBe("planning");
  });

  it("never executes external actions or restoration", () => {
    const result = createContinuityDrill("cloud-outage");
    expect(result.externalActions).toEqual([]);
    expect(result.disclaimer).toContain("não isola sistemas");
    expect(result.disclaimer).toContain("não restaura backups");
  });

  it("keeps scenario guidance bounded and non-financial", () => {
    const result = createContinuityDrill("payment-outage", "a".repeat(500));
    expect(result.steps[0]?.ownerRole).toHaveLength(120);
    expect(result.steps.map((step) => step.prompt).join(" ")).toContain("cobrança");
    expect(JSON.stringify(result)).not.toMatch(/senha|token|chave privada|número completo de cartão/i);
  });
});
