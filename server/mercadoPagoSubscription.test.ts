import { describe, expect, it } from "vitest";
import { cancelMercadoPagoPreapproval, createPendingMercadoPagoPreapproval, updateMercadoPagoRecurringAmount } from "./mercadoPagoSubscription";

describe("Mercado Pago promotional subscriptions", () => {
  it("envia uma pré-aprovação pendente sem expor o token no corpo", async () => {
    let request: RequestInit | undefined;
    const result = await createPendingMercadoPagoPreapproval({
      accessToken: "secret-token",
      plan: "Standard",
      externalReference: "ktshield_1e57a11d-744c-4202-bb8e-a422975ea1d2",
      firstCyclePriceCents: 5000,
      backUrl: "https://app.example.test/assinatura",
      payerEmail: "comprador-teste@example.com",
      fetchFn: async (_url, init) => {
        request = init;
        return { ok: true, status: 201, json: async () => ({ id: "pre_1", init_point: "https://www.mercadopago.com.br/subscriptions/checkout?preapproval_id=pre_1", status: "pending" }) };
      },
    });
    expect(result.id).toBe("pre_1");
    expect(request?.method).toBe("POST");
    expect(request?.headers).toMatchObject({ Authorization: "Bearer secret-token" });
    expect(String(request?.body)).toContain('"transaction_amount":50');
    expect(String(request?.body)).toContain('"payer_email":"comprador-teste@example.com"');
    expect(String(request?.body)).not.toContain("secret-token");
    expect(request?.headers).not.toHaveProperty("X-scope");
  });

  it("não adiciona escopo stage, inclusive com credencial legada TEST-", async () => {
    let request: RequestInit | undefined;
    await createPendingMercadoPagoPreapproval({
      accessToken: "TEST-secret-token",
      plan: "Standard",
      externalReference: "ktshield_1e57a11d-744c-4202-bb8e-a422975ea1d2",
      firstCyclePriceCents: 5000,
      backUrl: "https://app.example.test/assinatura",
      payerEmail: "comprador-teste@example.com",
      fetchFn: async (_url, init) => {
        request = init;
        return { ok: true, status: 201, json: async () => ({ id: "pre_test", init_point: "https://www.mercadopago.com.br/subscriptions/checkout?preapproval_id=pre_test", status: "pending" }) };
      },
    });
    expect(request?.headers).not.toHaveProperty("X-scope");
  });

  it("preserva o código estruturado de recusa sem registrar credenciais", async () => {
    await expect(createPendingMercadoPagoPreapproval({
      accessToken: "TEST-secret-token",
      plan: "Standard",
      externalReference: "ktshield_1e57a11d-744c-4202-bb8e-a422975ea1d2",
      firstCyclePriceCents: 5000,
      backUrl: "https://app.example.test/assinatura",
      payerEmail: "test_payer@testuser.com",
      fetchFn: async () => ({
        ok: false,
        status: 403,
        json: async () => ({
          error: "PA_UNAUTHORIZED_RESULT_FROM_POLICIES",
          message: "At least one policy returned UNAUTHORIZED.",
        }),
      }),
    })).rejects.toThrow("Mercado Pago subscription request failed (403): PA_UNAUTHORIZED_RESULT_FROM_POLICIES; At least one policy returned UNAUTHORIZED.");
  });

  it("preserva x-request-id para suporte em indisponibilidade externa", async () => {
    await expect(createPendingMercadoPagoPreapproval({
      accessToken: "TEST-secret-token",
      plan: "Standard",
      externalReference: "ktshield_1e57a11d-744c-4202-bb8e-a422975ea1d2",
      firstCyclePriceCents: 5000,
      backUrl: "https://app.example.test/assinatura",
      payerEmail: "test_payer@testuser.com",
      fetchFn: async () => ({
        ok: false,
        status: 503,
        headers: { get: (name: string) => name.toLowerCase() === "x-request-id" ? "req_sandbox_503" : null },
        json: async () => ({ message: "Service unavailable" }),
      }),
    })).rejects.toThrow("Mercado Pago subscription request failed (503): Service unavailable; x-request-id=req_sandbox_503");
  });

  it("aceita cancelamento sem init_point e preserva o status", async () => {
    let request: RequestInit | undefined;
    const result = await cancelMercadoPagoPreapproval({
      accessToken: "secret-token",
      preapprovalId: "pre_1",
      fetchFn: async (_url, init) => {
        request = init;
        return { ok: true, status: 200, json: async () => ({ id: "pre_1", status: "cancelled" }) };
      },
    });
    expect(result).toEqual({ id: "pre_1", status: "cancelled" });
    expect(request?.method).toBe("PUT");
    expect(String(request?.body)).toBe('{"status":"cancelled"}');
  });

  it("atualiza somente o valor recorrente depois da confirmação", async () => {
    let request: RequestInit | undefined;
    await updateMercadoPagoRecurringAmount({
      accessToken: "secret-token",
      preapprovalId: "pre_1",
      recurringPriceCents: 14999,
      fetchFn: async (_url, init) => {
        request = init;
        return { ok: true, status: 200, json: async () => ({ id: "pre_1", init_point: "https://www.mercadopago.com.br/subscriptions/checkout?preapproval_id=pre_1" }) };
      },
    });
    expect(request?.method).toBe("PUT");
    expect(String(request?.body)).toContain('"transaction_amount":149.99');
  });
});
