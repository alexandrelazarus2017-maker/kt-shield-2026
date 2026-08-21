import { describe, expect, it } from "vitest";
import { canProceedToCheckout } from "./checkout";

describe("checkout guard", () => {
  it("allows checkout only with a plan, accepted contract and official destination", () => {
    expect(canProceedToCheckout({ selectedPlan: "Standard", termsAccepted: true, checkoutConnected: true })).toBe(true);
  });

  it("blocks missing contract acceptance, plan or official destination", () => {
    expect(canProceedToCheckout({ selectedPlan: "Standard", termsAccepted: false, checkoutConnected: true })).toBe(false);
    expect(canProceedToCheckout({ selectedPlan: null, termsAccepted: true, checkoutConnected: true })).toBe(false);
    expect(canProceedToCheckout({ selectedPlan: "Standard", termsAccepted: true, checkoutConnected: false })).toBe(false);
  });
});
