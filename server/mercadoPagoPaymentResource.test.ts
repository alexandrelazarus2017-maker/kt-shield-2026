import { describe, expect, it, vi } from "vitest";
import { getMercadoPagoPaymentResource } from "./mercadoPagoPaymentResource";

describe("getMercadoPagoPaymentResource", () => {
  it("lê e normaliza apenas um recurso de pagamento confirmado", async () => {
    const fetchFn = vi.fn(async () => new Response(JSON.stringify({ id: "pay-1", status: "approved", external_reference: "ktshield_9d6f77c7-80b8-4dc8-9a7a-5d0011a91a71", preapproval_id: "pre-1" }), { status: 200 }));

    await expect(getMercadoPagoPaymentResource({ paymentId: "pay-1", accessToken: "token", fetchFn })).resolves.toEqual({
      id: "pay-1",
      status: "approved",
      externalReference: "ktshield_9d6f77c7-80b8-4dc8-9a7a-5d0011a91a71",
      preapprovalId: "pre-1",
    });
    expect(fetchFn).toHaveBeenCalledWith("https://api.mercadopago.com/v1/payments/pay-1", expect.objectContaining({ headers: expect.objectContaining({ Authorization: "Bearer token" }) }));
  });

  it("falha fechado quando o recurso não contém a referência externa correlacionável", async () => {
    const fetchFn = vi.fn(async () => new Response(JSON.stringify({ id: "pay-1", status: "approved" }), { status: 200 }));
    await expect(getMercadoPagoPaymentResource({ paymentId: "pay-1", accessToken: "token", fetchFn })).resolves.toBeNull();
  });

  it("consulta a fatura autorizada para notificações de assinatura recorrente", async () => {
    const fetchFn = vi.fn(async () => new Response(JSON.stringify({ id: 6114264375, external_reference: "ktshield_9d6f77c7-80b8-4dc8-9a7a-5d0011a91a71", preapproval_id: "pre-1", payment: { status: "approved" } }), { status: 200 }));

    await expect(getMercadoPagoPaymentResource({ paymentId: "6114264375", accessToken: "token", topic: "subscription_authorized_payment", fetchFn })).resolves.toMatchObject({
      id: "6114264375",
      status: "approved",
    });
    expect(fetchFn).toHaveBeenCalledWith("https://api.mercadopago.com/authorized_payments/6114264375", expect.anything());
  });
});
