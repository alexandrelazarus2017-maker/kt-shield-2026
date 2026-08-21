import { describe, expect, it } from "vitest";
import { ASSISTED_CHECKOUT_MODE, assistedCheckoutStatus, buildAssistedCheckoutMessage } from "./assistedCheckout";

describe("assisted checkout", () => {
  it("identifies the owner-review mode", () => {
    expect(ASSISTED_CHECKOUT_MODE).toBe("owner_review");
  });

  it("builds an explicit manual-approval message", () => {
    const message = buildAssistedCheckoutMessage({
      plan: "Standard",
      firstCyclePrice: "R$ 50,00",
      recurringPrice: "R$ 149,99/mês",
      externalReference: "KT-2026-reference-123456789012",
    });

    expect(message).toContain("Solicitação de contratação assistida");
    expect(message).toContain("autorização manual do proprietário");
    expect(message).toContain("confirmação oficial do pagamento");
  });

  it("does not present payment as started before owner review", () => {
    expect(assistedCheckoutStatus({ selectedPlan: true, termsAccepted: true })).toContain("Nenhum pagamento é iniciado");
    expect(assistedCheckoutStatus({ selectedPlan: false, termsAccepted: false })).toContain("Selecione um plano");
    expect(assistedCheckoutStatus({ selectedPlan: true, termsAccepted: false })).toContain("Leia e aceite");
  });
});
