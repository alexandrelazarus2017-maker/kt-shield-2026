export const ASSISTED_CHECKOUT_MODE = "owner_review" as const;

export function buildAssistedCheckoutMessage(input: {
  plan: string;
  firstCyclePrice: string;
  recurringPrice: string;
  externalReference: string;
}) {
  return [
    "Solicitação de contratação assistida",
    `Plano: ${input.plan}`,
    `Primeiro ciclo: ${input.firstCyclePrice}`,
    `Recorrência prevista: ${input.recurringPrice}`,
    `Referência: ${input.externalReference}`,
    "A cobrança só deve ser enviada após autorização manual do proprietário; a ativação depende da confirmação oficial do pagamento.",
  ].join(". ");
}

export function assistedCheckoutStatus(copy: {
  selectedPlan: boolean;
  termsAccepted: boolean;
}) {
  if (!copy.selectedPlan) return "Selecione um plano para solicitar uma contratação assistida.";
  if (!copy.termsAccepted) return "Leia e aceite as condições apresentadas para enviar a solicitação.";
  return "Solicitação assistida: a KingsTech revisará o pedido e enviará a cobrança somente após autorização manual. Nenhum pagamento é iniciado nesta página.";
}
