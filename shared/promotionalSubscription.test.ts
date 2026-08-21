import { describe, expect, it } from "vitest";
import { buildPendingPromotionalPreapproval, buildRecurringAmountUpdate } from "./promotionalSubscription";

describe("promotional subscription payloads", () => {
  it("cria uma pré-aprovação pendente com preço inicial controlado pelo servidor", () => {
    expect(buildPendingPromotionalPreapproval({
      plan: "Standard",
      externalReference: "ktshield_9d6f77c7-80b8-4dc8-9a7a-5d0011a91a71",
      firstCyclePriceCents: 5000,
      backUrl: "https://app.example.test/assinatura",
      payerEmail: "comprador-teste@example.com",
    })).toMatchObject({
      status: "pending",
      external_reference: "ktshield_9d6f77c7-80b8-4dc8-9a7a-5d0011a91a71",
      auto_recurring: { frequency: 1, frequency_type: "months", transaction_amount: 50, currency_id: "BRL" },
    });
  });

  it("prepara somente a atualização da recorrência normal", () => {
    expect(buildRecurringAmountUpdate(14999)).toEqual({ auto_recurring: { transaction_amount: 149.99, currency_id: "BRL" } });
  });

  it("rejeita referência ou retorno não confiáveis", () => {
    expect(() => buildPendingPromotionalPreapproval({ plan: "Standard", externalReference: "client-value", firstCyclePriceCents: 5000, backUrl: "https://example.com", payerEmail: "comprador-teste@example.com" })).toThrow();
    expect(() => buildPendingPromotionalPreapproval({ plan: "Standard", externalReference: "ktshield_x", firstCyclePriceCents: 5000, backUrl: "http://example.com", payerEmail: "comprador-teste@example.com" })).toThrow();
    expect(() => buildPendingPromotionalPreapproval({ plan: "Standard", externalReference: "ktshield_x", firstCyclePriceCents: 5000, backUrl: "https://example.com", payerEmail: "invalido" })).toThrow();
  });
});
