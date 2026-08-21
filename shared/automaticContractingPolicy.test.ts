import { describe, expect, it } from "vitest";
import { AUTOMATIC_CONTRACTING_POLICY, canActivateAutomaticContracting, simulateAssistedCheckout } from "./automaticContractingPolicy";

describe("automatic contracting policy", () => {
  it("stays blocked until every real-world gate is validated", () => {
    expect(AUTOMATIC_CONTRACTING_POLICY.allowsCustomerCreationBeforeValidation).toBe(false);
    expect(canActivateAutomaticContracting({ realStressTestValidated: false, metaEventValidated: true, paymentsActivated: true, ownerApproved: true })).toBe(false);
    expect(canActivateAutomaticContracting({ realStressTestValidated: true, metaEventValidated: false, paymentsActivated: true, ownerApproved: true })).toBe(false);
  });

  it("requires the complete validation set before activation", () => {
    expect(canActivateAutomaticContracting({ realStressTestValidated: true, metaEventValidated: true, paymentsActivated: true, ownerApproved: true })).toBe(true);
  });

  it("simulates selection and terms acceptance without creating a customer, payment or access", () => {
    expect(simulateAssistedCheckout({ termsAccepted: false })).toMatchObject({ status: "selection_required", customerCreated: false, paymentCreated: false, accessActivated: false });
    expect(simulateAssistedCheckout({ selectedPlan: "Professional", termsAccepted: false })).toMatchObject({ status: "terms_required", customerCreated: false, paymentCreated: false, accessActivated: false });
    expect(simulateAssistedCheckout({ selectedPlan: "Advantage", termsAccepted: true })).toMatchObject({ status: "awaiting_real_validation", customerCreated: false, paymentCreated: false, accessActivated: false });
  });
});
