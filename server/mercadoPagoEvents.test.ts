import { describe, expect, it } from "vitest";
import { classifyMercadoPagoEvent } from "./mercadoPagoEvents";

describe("Mercado Pago event classification", () => {
  it("classifies an approved recurring payment without applying it", () => {
    expect(classifyMercadoPagoEvent({
      topic: "subscription_authorized_payment",
      action: "payment.updated",
      data: { id: "pay-1" },
      status: "approved",
    })).toEqual({ topic: "subscription_authorized_payment", externalId: "pay-1", status: "approved", actionable: true });
  });

  it.each([
    ["rejected", "rejected"],
    ["refunded", "refunded"],
    ["cancelled", "cancelled"],
  ])("classifies %s without treating it as approval", (status, expected) => {
    expect(classifyMercadoPagoEvent({ topic: "payment", action: `payment.${status}`, data: { id: "pay-2" }, status })).toMatchObject({ status: expected, actionable: true });
  });

  it("classifies subscription cancellation", () => {
    expect(classifyMercadoPagoEvent({ topic: "subscription_preapproval", action: "updated", data: { id: "sub-1" }, status: "cancelled" })).toMatchObject({ status: "cancelled", actionable: true });
  });

  it("keeps unknown events non-actionable", () => {
    expect(classifyMercadoPagoEvent({ topic: "subscription_preapproval_plan", action: "updated", data: { id: "plan-1" }, status: "authorized" })).toMatchObject({ status: "unknown", actionable: false });
  });
});
