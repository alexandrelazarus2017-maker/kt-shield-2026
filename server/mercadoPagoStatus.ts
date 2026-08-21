export type MercadoPagoStatusInput = {
  accessToken?: string;
  publicKey?: string;
  webhookSecret?: string;
  directSignupUrl?: string;
  processingEnabled?: boolean;
};

export function getMercadoPagoStatus(input: MercadoPagoStatusInput) {
  const credentialsConfigured = Boolean(input.accessToken && input.publicKey && input.webhookSecret);
  const checkoutConfigured = Boolean(input.directSignupUrl);
  const processingEnabled = input.processingEnabled === true;

  return {
    credentialsConfigured,
    webhookConfigured: Boolean(input.webhookSecret),
    checkoutConfigured,
    processingEnabled,
    readOnly: !processingEnabled,
    productionReady: credentialsConfigured && checkoutConfigured && processingEnabled,
    activationBlocked: !credentialsConfigured || !checkoutConfigured || !processingEnabled,
  } as const;
}
