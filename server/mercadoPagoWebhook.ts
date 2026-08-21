import crypto from "node:crypto";
import type { Express, Request, Response } from "express";
import { correlateApprovedMercadoPagoPayment, reserveMercadoPagoEventReceipt, transitionLaunchEnrollmentPaymentStatus } from "./db";
import { classifyMercadoPagoEvent } from "./mercadoPagoEvents";
import { getMercadoPagoPaymentResource, type MercadoPagoPaymentResource } from "./mercadoPagoPaymentResource";

export type MercadoPagoWebhookConfig = {
  webhookSecret?: string;
  processingEnabled?: boolean;
  launchReady?: boolean;
  recordEventReceipts?: boolean;
  requireWebhookSecret?: boolean;
  maxTimestampSkewSeconds?: number;
  accessToken?: string;
  getPaymentResource?: (paymentId: string, topic: "payment" | "subscription_authorized_payment") => Promise<MercadoPagoPaymentResource | null>;
  correlateApprovedPayment?: (input: { externalPaymentId: string; externalReference: string; providerPreapprovalId?: string }) => Promise<"approved" | "unmatched" | "expired" | "unavailable">;
  transitionPaymentStatus?: (input: { externalPaymentId: string; status: "rejected" | "refunded" | "cancelled" }) => Promise<boolean | null>;
};

function parseSignatureHeader(header: string | undefined) {
  const values = new Map<string, string>();
  for (const part of (header ?? "").split(",")) {
    const [key, value] = part.trim().split("=", 2);
    if (key && value) values.set(key, value);
  }
  return { ts: values.get("ts"), v1: values.get("v1") };
}

export function verifyMercadoPagoSignature(input: { dataId: string; requestId: string; signatureHeader?: string; secret?: string; nowSeconds?: number; maxTimestampSkewSeconds?: number }) {
  if (!input.secret || !input.dataId || !input.requestId) return false;
  const { ts, v1 } = parseSignatureHeader(input.signatureHeader);
  if (!ts || !v1) return false;
  const timestamp = Number(ts);
  const nowSeconds = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  const maxSkew = input.maxTimestampSkewSeconds ?? 300;
  if (!Number.isSafeInteger(timestamp) || maxSkew < 0 || Math.abs(nowSeconds - timestamp) > maxSkew) return false;
  const manifest = `id:${input.dataId};request-id:${input.requestId};ts:${ts};`;
  const expected = crypto.createHmac("sha256", input.secret).update(manifest).digest("hex");
  return expected.length === v1.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(v1));
}

function safeSummary(payload: unknown) {
  const body = typeof payload === "object" && payload !== null ? payload as { type?: unknown; action?: unknown; data?: { id?: unknown } } : {};
  return { received: true, type: String(body.type ?? "unknown"), action: String(body.action ?? "unknown"), dataId: String(body.data?.id ?? "unknown") };
}

function isPaymentResourceTopic(topic: string) {
  return topic === "subscription_authorized_payment" || topic === "payment";
}

export function registerMercadoPagoWebhookRoutes(app: Express, config: MercadoPagoWebhookConfig = {}) {
  app.post("/api/mercado-pago/webhook", async (req: Request, res: Response) => {
    const dataId = String(req.body?.data?.id ?? "");
    const requestId = req.header("x-request-id") ?? "";
    if (config.requireWebhookSecret && !config.webhookSecret) {
      return res.status(503).json({ received: false, reason: "webhook_secret_not_configured" });
    }

    const signatureValid = config.webhookSecret
      ? verifyMercadoPagoSignature({
          dataId,
          requestId,
          signatureHeader: req.header("x-signature"),
          secret: config.webhookSecret,
          maxTimestampSkewSeconds: config.maxTimestampSkewSeconds,
        })
      : false;

    if (config.webhookSecret && !signatureValid) return res.sendStatus(401);

    const event = classifyMercadoPagoEvent(req.body);
    const eventReceipt = config.recordEventReceipts === true && event.externalId
      ? await reserveMercadoPagoEventReceipt({
        dedupeKey: `mercado_pago:${event.topic}:${event.status}:${event.externalId}`,
        externalPaymentId: event.externalId,
        topic: event.topic,
        eventStatus: event.status,
        receivedAt: new Date(),
      })
      : null;

    const processingUnlocked = config.processingEnabled === true && config.launchReady === true;
    if (!processingUnlocked) {
      const reason = config.processingEnabled === true ? "global_launch_not_approved" : "official_checkout_not_configured";
      return res.status(200).json({ ...safeSummary(req.body), processingEnabled: false, readOnly: true, reason, eventReceiptStored: eventReceipt === true, duplicate: eventReceipt === false });
    }

    if (eventReceipt === false) {
      return res.status(200).json({ ...safeSummary(req.body), processingEnabled: true, readOnly: false, duplicate: true, transition: "duplicate" });
    }
    if (!event.externalId || !isPaymentResourceTopic(event.topic)) {
      return res.status(200).json({ ...safeSummary(req.body), processingEnabled: true, readOnly: false, transition: "ignored_non_payment_resource" });
    }

    const getResource = config.getPaymentResource ?? ((paymentId: string, topic: "payment" | "subscription_authorized_payment") => getMercadoPagoPaymentResource({
      paymentId,
      topic,
      accessToken: config.accessToken ?? "",
    }));
    const resource = await getResource(event.externalId, event.topic);
    if (!resource) {
      return res.status(422).json({ ...safeSummary(req.body), processingEnabled: true, readOnly: false, transition: "resource_unverifiable" });
    }
    if (resource.status === "approved") {
      const correlate = config.correlateApprovedPayment ?? correlateApprovedMercadoPagoPayment;
      const transition = await correlate({
        externalPaymentId: resource.id,
        externalReference: resource.externalReference,
        providerPreapprovalId: resource.preapprovalId,
      });
      return res.status(200).json({ ...safeSummary(req.body), processingEnabled: true, readOnly: false, transition, eventReceiptStored: eventReceipt === true });
    }
    if (resource.status === "rejected" || resource.status === "refunded" || resource.status === "cancelled") {
      const applyTransition = config.transitionPaymentStatus ?? transitionLaunchEnrollmentPaymentStatus;
      const transitioned = await applyTransition({ externalPaymentId: resource.id, status: resource.status });
      return res.status(200).json({ ...safeSummary(req.body), processingEnabled: true, readOnly: false, transition: transitioned ? resource.status : "not_transitioned", eventReceiptStored: eventReceipt === true });
    }
    return res.status(200).json({ ...safeSummary(req.body), processingEnabled: true, readOnly: false, transition: "ignored_resource_status", eventReceiptStored: eventReceipt === true });
  });
}
