import { buildPendingPromotionalPreapproval, buildRecurringAmountUpdate } from "../shared/promotionalSubscription";
import type { BillingPlan } from "../shared/billing";

type FetchLike = (input: string, init?: RequestInit) => Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
  headers?: { get: (name: string) => string | null };
}>;

export type MercadoPagoPreapproval = { id: string; init_point?: string; status?: string };

function getMercadoPagoValidationDetail(payload: unknown) {
  if (!payload || typeof payload !== "object") return "";
  const value = payload as Record<string, unknown>;
  const error = typeof value.error === "string" ? value.error : typeof value.code === "string" ? value.code : "";
  const message = typeof value.message === "string" ? value.message : "";
  const cause = Array.isArray(value.cause)
    ? value.cause
      .map((item) => item && typeof item === "object" && typeof (item as Record<string, unknown>).code === "string"
        ? (item as Record<string, unknown>).code
        : "")
      .filter(Boolean)
      .join(", ")
    : "";
  return [error, message, cause].filter(Boolean).join("; ");
}

function assertMercadoPagoPreapproval(value: unknown, options: { requireInitPoint: boolean }): MercadoPagoPreapproval {
  if (!value || typeof value !== "object") throw new Error("Mercado Pago returned an invalid preapproval response");
  const payload = value as Record<string, unknown>;
  if (typeof payload.id !== "string" || !payload.id) throw new Error("Mercado Pago preapproval ID is missing");
  if (options.requireInitPoint && (typeof payload.init_point !== "string" || !payload.init_point.startsWith("https://"))) {
    throw new Error("Mercado Pago checkout URL is missing or invalid");
  }
  return {
    id: payload.id,
    ...(typeof payload.init_point === "string" ? { init_point: payload.init_point } : {}),
    ...(typeof payload.status === "string" ? { status: payload.status } : {}),
  };
}

async function request(input: { accessToken: string; path: string; method: "POST" | "PUT"; body: unknown; fetchFn?: FetchLike }) {
  if (!input.accessToken) throw new Error("Mercado Pago access token is unavailable");
  const fetchFn = input.fetchFn ?? fetch;
  const response = await fetchFn(`https://api.mercadopago.com${input.path}`, {
    method: input.method,
    headers: {
      Authorization: `Bearer ${input.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input.body),
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = getMercadoPagoValidationDetail(payload);
    const requestId = response.headers?.get("x-request-id") || response.headers?.get("X-Request-Id") || "";
    const evidence = [detail, requestId ? `x-request-id=${requestId}` : ""].filter(Boolean).join("; ");
    throw new Error(`Mercado Pago subscription request failed (${response.status})${evidence ? `: ${evidence}` : ""}`);
  }
  return payload;
}

/** Server-only creation; callers must enforce all launch gates before invoking it. */
export async function createPendingMercadoPagoPreapproval(input: {
  accessToken: string;
  plan: BillingPlan;
  externalReference: string;
  firstCyclePriceCents: number;
  backUrl: string;
  payerEmail: string;
  fetchFn?: FetchLike;
}) {
  const payload = await request({
    accessToken: input.accessToken,
    path: "/preapproval",
    method: "POST",
    body: buildPendingPromotionalPreapproval(input),
    fetchFn: input.fetchFn,
  });
  return assertMercadoPagoPreapproval(payload, { requireInitPoint: true });
}

/** Server-only amount update after a confirmed first-cycle payment. */
export async function updateMercadoPagoRecurringAmount(input: {
  accessToken: string;
  preapprovalId: string;
  recurringPriceCents: number;
  fetchFn?: FetchLike;
}) {
  if (!input.preapprovalId.trim()) throw new Error("Mercado Pago preapproval ID is required");
  const payload = await request({
    accessToken: input.accessToken,
    path: `/preapproval/${encodeURIComponent(input.preapprovalId)}`,
    method: "PUT",
    body: buildRecurringAmountUpdate(input.recurringPriceCents),
    fetchFn: input.fetchFn,
  });
  return assertMercadoPagoPreapproval(payload, { requireInitPoint: true });
}

/** Cancels a test or failed preapproval; callers must retain the provider evidence. */
export async function cancelMercadoPagoPreapproval(input: {
  accessToken: string;
  preapprovalId: string;
  fetchFn?: FetchLike;
}) {
  if (!input.preapprovalId.trim()) throw new Error("Mercado Pago preapproval ID is required");
  const payload = await request({
    accessToken: input.accessToken,
    path: `/preapproval/${encodeURIComponent(input.preapprovalId)}`,
    method: "PUT",
    body: { status: "cancelled" },
    fetchFn: input.fetchFn,
  });
  return assertMercadoPagoPreapproval(payload, { requireInitPoint: false });
}
