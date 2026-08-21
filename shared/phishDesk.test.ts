import { describe, expect, it } from "vitest";
import { triagePhishText } from "./phishDesk";

describe("KT-Phish Desk", () => {
  it("identifies observable signals in text without opening links", () => {
    const result = triagePhishText("Urgente: sua conta será suspensa. Clique aqui e confirme sua senha para pagar o boleto.");
    expect(result.signals.map((item) => item.signal)).toEqual(expect.arrayContaining(["urgency", "credential-request", "payment-request", "suspicious-link"]));
    expect(result.severity).toBe("review-now");
  });

  it("limits input and never retains credential-like instructions as actions", () => {
    const result = triagePhishText("Envie sua senha e token para suporte.");
    expect(result.externalActions).toEqual([]);
    expect(result.recommendation).toContain("não envie credenciais");
    expect(result.disclaimer).toContain("não é confirmação de fraude");
  });

  it("does not label a person or claim certainty", () => {
    const result = triagePhishText("Olá, tudo bem?");
    expect(result.severity).toBe("no-signal");
    expect(JSON.stringify(result)).not.toMatch(/criminoso|golpista|certeza|bloquear pessoa/i);
  });
});
