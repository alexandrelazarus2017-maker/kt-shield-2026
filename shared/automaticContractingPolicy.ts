export type AutomaticContractingReadiness = {
  realStressTestValidated: boolean;
  metaEventValidated: boolean;
  paymentsActivated: boolean;
  ownerApproved: boolean;
};

export type AssistedCheckoutSimulationInput = {
  selectedPlan?: "Standard" | "Professional" | "Advantage";
  termsAccepted: boolean;
};

export type AssistedCheckoutSimulationResult = {
  status: "selection_required" | "terms_required" | "awaiting_real_validation";
  customerCreated: false;
  paymentCreated: false;
  accessActivated: false;
};

export const AUTOMATIC_CONTRACTING_POLICY = {
  requiresRealStressTest: true,
  requiresMetaEvent: true,
  requiresPaymentActivation: true,
  requiresOwnerApproval: true,
  allowsCustomerCreationBeforeValidation: false,
} as const;

export function canActivateAutomaticContracting(readiness: AutomaticContractingReadiness) {
  return readiness.realStressTestValidated
    && readiness.metaEventValidated
    && readiness.paymentsActivated
    && readiness.ownerApproved;
}

export function simulateAssistedCheckout(input: AssistedCheckoutSimulationInput): AssistedCheckoutSimulationResult {
  if (!input.selectedPlan) return { status: "selection_required", customerCreated: false, paymentCreated: false, accessActivated: false };
  if (!input.termsAccepted) return { status: "terms_required", customerCreated: false, paymentCreated: false, accessActivated: false };
  return { status: "awaiting_real_validation", customerCreated: false, paymentCreated: false, accessActivated: false };
}
