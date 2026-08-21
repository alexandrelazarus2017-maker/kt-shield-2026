import type { PaymentStatus } from "@shared/payment";

export type MercadoPagoPaymentResource = {
  id: string;
  status: PaymentStatus | "unknown";
  externalReference: string;
  preapprovalId?: string;
};

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

function toPaymentStatus(value: unknown): PaymentStatus | "unknown" {
  return value === "approved" || value === "rejected" || value === "refunded" || value === "cancelled"
    ? value
    : "unknown";
}

function getStatusFromPayload(payload: Record<string, unknown>) {
  const invoicePayment = typeof payload.payment === "object" && payload.payment !== null
    ? payload.payment as Record<string, unknown>
    : null;
  return toPaymentStatus(invoicePayment?.status ?? payload.status);
}

/** Reads an authoritative payment or authorized-invoice resource; it never creates, updates, or refunds anything. */
export async function getMercadoPagoPaymentResource(input: {
  paymentId: string;
  accessToken: string;
  topic?: "payment" | "subscription_authorized_payment";
  fetchFn?: FetchLike;
}): Promise<MercadoPagoPaymentResource | null> {
  if (!input.paymentId.trim() || !input.accessToken.trim()) return null;
  const fetchFn = input.fetchFn ?? fetch;
  const url = input.topic === "subscription_authorized_payment"
    ? `https://api.mercadopago.com/authorized_payments/${encodeURIComponent(input.paymentId)}`
    : `https://api.mercadopago.com/v1/payments/${encodeURIComponent(input.paymentId)}`;
  const response = await fetchFn(url, {
    headers: { Authorization: `Bearer ${input.accessToken}`, Accept: "application/json" },
  });
  if (!response.ok) return null;
  const payload = await response.json() as Record<string, unknown>;
  const id = String(payload.id ?? "");
  const externalReference = typeof payload.external_reference === "string" || typeof payload.external_reference === "number"
    ? String(payload.external_reference)
    : "";
  if (!id || id !== input.paymentId || !externalReference) return null;
  return {
    id,
    status: getStatusFromPayload(payload),
    externalReference,
    preapprovalId: typeof payload.preapproval_id === "string" ? payload.preapproval_id : undefined,
  };
}
