export function canProceedToCheckout({
  selectedPlan,
  termsAccepted,
  checkoutConnected,
}: {
  selectedPlan: string | null | undefined;
  termsAccepted: boolean;
  checkoutConnected: boolean;
}) {
  return Boolean(selectedPlan && termsAccepted && checkoutConnected);
}
