import crypto from "node:crypto";
import http from "node:http";
import express from "express";
import { afterEach, describe, expect, it, vi } from "vitest";
import { registerMercadoPagoWebhookRoutes, verifyMercadoPagoSignature } from "./mercadoPagoWebhook";

const servers: http.Server[] = [];

afterEach(async () => {
  await Promise.all(servers.splice(0).map(server => new Promise<void>(resolve => server.close(() => resolve()))));
});

function signature(dataId: string, requestId: string, ts: string, secret: string) {
  const manifest = `id:${dataId};request-id:${requestId};ts:${ts};`;
  return `ts=${ts},v1=${crypto.createHmac("sha256", secret).update(manifest).digest("hex")}`;
}

function postJson(server: http.Server, path: string, payload: unknown, headers: Record<string, string> = {}) {
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("HTTP server did not expose a port");
  const body = JSON.stringify(payload);
  return new Promise<{ status: number; body: Record<string, unknown> }>((resolve, reject) => {
    const request = http.request({ hostname: "127.0.0.1", port: address.port, path, method: "POST", headers: { "content-type": "application/json", "content-length": Buffer.byteLength(body), ...headers } }, response => {
      const chunks: Buffer[] = [];
      response.on("data", chunk => chunks.push(Buffer.from(chunk)));
      response.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        let body: Record<string, unknown> = {};
        try { body = JSON.parse(text) as Record<string, unknown>; } catch { body = { text }; }
        resolve({ status: response.statusCode ?? 0, body });
      });
    });
    request.on("error", reject);
    request.end(body);
  });
}

describe("Mercado Pago webhook", () => {
  it("verifies the documented signature shape", () => {
    expect(verifyMercadoPagoSignature({ dataId: "pay-1", requestId: "req-1", signatureHeader: signature("pay-1", "req-1", "1700000000", "secret"), secret: "secret", nowSeconds: 1700000000 })).toBe(true);
    expect(verifyMercadoPagoSignature({ dataId: "pay-1", requestId: "req-1", signatureHeader: signature("pay-1", "req-1", "1700000000", "wrong"), secret: "secret", nowSeconds: 1700000000 })).toBe(false);
  });

  it("rejects signatures outside the replay protection window", () => {
    const now = 1_700_000_300;
    const oldHeader = signature("pay-1", "req-1", "1700000000", "secret");
    const freshHeader = signature("pay-1", "req-1", "1700000000", "secret");

    expect(verifyMercadoPagoSignature({
      dataId: "pay-1",
      requestId: "req-1",
      signatureHeader: oldHeader,
      secret: "secret",
      nowSeconds: now,
      maxTimestampSkewSeconds: 300,
    })).toBe(true);
    expect(verifyMercadoPagoSignature({
      dataId: "pay-1",
      requestId: "req-1",
      signatureHeader: freshHeader,
      secret: "secret",
      nowSeconds: now + 301,
      maxTimestampSkewSeconds: 300,
    })).toBe(false);
  });

  it("fails closed when production requires a missing webhook secret", async () => {
    const app = express();
    app.use(express.json());
    registerMercadoPagoWebhookRoutes(app, { processingEnabled: false, requireWebhookSecret: true });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", resolve));
    const response = await postJson(server, "/api/mercado-pago/webhook", { type: "payment", data: { id: "pay-1" } });
    expect(response.status).toBe(503);
    expect(response.body.reason).toBe("webhook_secret_not_configured");
  });

  it("does not process while disabled", async () => {
    const app = express();
    app.use(express.json());
    registerMercadoPagoWebhookRoutes(app, { processingEnabled: false });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", resolve));
    const response = await postJson(server, "/api/mercado-pago/webhook", { type: "payment", data: { id: "pay-1" } });
    expect(response.status).toBe(200);
    expect(response.body.processingEnabled).toBe(false);
    expect(response.body.readOnly).toBe(true);
  });

  it("keeps the webhook read-only when the local flag is enabled but the global launch gate is closed", async () => {
    const app = express();
    app.use(express.json());
    registerMercadoPagoWebhookRoutes(app, { processingEnabled: true, launchReady: false });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", resolve));
    const response = await postJson(server, "/api/mercado-pago/webhook", { type: "payment", data: { id: "pay-1" } });
    expect(response.status).toBe(200);
    expect(response.body.processingEnabled).toBe(false);
    expect(response.body.reason).toBe("global_launch_not_approved");
  });

  it("não consulta o recurso do provedor enquanto o gate global estiver fechado", async () => {
    const getPaymentResource = vi.fn();
    const app = express();
    app.use(express.json());
    registerMercadoPagoWebhookRoutes(app, { processingEnabled: true, launchReady: false, getPaymentResource });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", resolve));

    const response = await postJson(server, "/api/mercado-pago/webhook", { type: "subscription_authorized_payment", data: { id: "pay-1" } });
    expect(response.body.readOnly).toBe(true);
    expect(getPaymentResource).not.toHaveBeenCalled();
  });

  it("consulta o recurso e correlaciona uma aprovação somente depois de todos os gates", async () => {
    const getPaymentResource = vi.fn(async () => ({ id: "pay-1", status: "approved" as const, externalReference: "ktshield_9d6f77c7-80b8-4dc8-9a7a-5d0011a91a71", preapprovalId: "pre-1" }));
    const correlateApprovedPayment = vi.fn(async () => "approved" as const);
    const app = express();
    app.use(express.json());
    registerMercadoPagoWebhookRoutes(app, { processingEnabled: true, launchReady: true, getPaymentResource, correlateApprovedPayment });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", resolve));

    const response = await postJson(server, "/api/mercado-pago/webhook", { type: "subscription_authorized_payment", data: { id: "pay-1" } });
    expect(response.status).toBe(200);
    expect(response.body.readOnly).toBe(false);
    expect(response.body.transition).toBe("approved");
    expect(correlateApprovedPayment).toHaveBeenCalledWith({ externalPaymentId: "pay-1", externalReference: "ktshield_9d6f77c7-80b8-4dc8-9a7a-5d0011a91a71", providerPreapprovalId: "pre-1" });
  });

  it("rejects an invalid signature even while read-only when a secret is configured", async () => {
    const app = express();
    app.use(express.json());
    registerMercadoPagoWebhookRoutes(app, { processingEnabled: false, webhookSecret: "secret" });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", resolve));
    const response = await postJson(server, "/api/mercado-pago/webhook", { type: "payment", data: { id: "pay-1" } }, { "x-request-id": "req-1", "x-signature": "ts=1700000000,v1=invalid" });
    expect(response.status).toBe(401);
  });

  it("rejects an invalid signature when enabled", async () => {
    const app = express();
    app.use(express.json());
    registerMercadoPagoWebhookRoutes(app, { processingEnabled: true, webhookSecret: "secret" });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", resolve));
    const response = await postJson(server, "/api/mercado-pago/webhook", { type: "payment", data: { id: "pay-1" } }, { "x-request-id": "req-1", "x-signature": "ts=1700000000,v1=invalid" });
    expect(response.status).toBe(401);
  });
});
