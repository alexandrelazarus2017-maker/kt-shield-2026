import type { PaymentStatus } from "@shared/payment";

export type MercadoPagoEventClassification = {
  topic: string;
  externalId: string;
  status: PaymentStatus | "unknown";
  actionable: boolean;
};

type EventPayload = {
  type?: unknown;
  topic?: unknown;
  action?: unknown;
  data?: { id?: unknown };
  resource?: { id?: unknown; status?: unknown };
  status?: unknown;
};

function text(value: unknown) {
  return typeof value === "string" ? value.toLowerCase() : "";
}

/**
 * Conservative mapping only. It never activates a subscription; callers must
 * fetch and validate the provider resource before applying a state transition.
 */
export function classifyMercadoPagoEvent(payload: unknown): MercadoPagoEventClassification {
  const body = typeof payload === "object" && payload !== null ? payload as EventPayload : {};
  const topic = text(body.topic || body.type || "unknown");
  const action = text(body.action);
  const status = text(body.status || body.resource?.status);
  const externalId = String(body.data?.id ?? body.resource?.id ?? "");

  if (topic === "subscription_authorized_payment" || topic === "payment") {
    if (status === "approved" || action.includes("approved")) return { topic, externalId, status: "approved", actionable: true };
    if (status === "rejected" || action.includes("rejected")) return { topic, externalId, status: "rejected", actionable: true };
    if (status === "refunded" || action.includes("refund")) return { topic, externalId, status: "refunded", actionable: true };
    if (status === "cancelled" || status === "canceled" || action.includes("cancel")) return { topic, externalId, status: "cancelled", actionable: true };
  }

  if (topic === "subscription_preapproval" || topic === "subscription_preapproval_plan") {
    if (status === "cancelled" || status === "canceled" || action.includes("cancel")) return { topic, externalId, status: "cancelled", actionable: true };
  }

  return { topic, externalId, status: "unknown", actionable: false };
}
