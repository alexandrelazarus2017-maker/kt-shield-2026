import crypto from "node:crypto";
import type { Express, Request, Response } from "express";
import type { InsertMetaInboxMessage } from "../drizzle/schema";
import { reserveMetaWebhookEvent } from "./db";

export type MetaWebhookConfig = {
  verifyToken?: string;
  appSecret?: string;
  persistEvents?: boolean;
  processingEnabled?: boolean;
  controlPlaneApproved?: boolean;
  launchReady?: boolean;
};

type MetaWebhookRequest = Request & { rawBody?: Buffer };
type MetaChannel = "messenger" | "instagram" | "whatsapp" | "unknown";
type MetaDirection = "inbound" | "outbound";
type JsonRecord = Record<string, unknown>;

type ExtractedMetaMessage = {
  providerMessageId: string;
  channel: MetaChannel;
  direction: MetaDirection;
  conversationKey: string;
  senderKey: string;
  content: string;
  messageType: string;
  receivedAt: Date;
};

function asRecord(value: unknown): JsonRecord | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value as JsonRecord : undefined;
}

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function records(value: unknown): JsonRecord[] {
  return Array.isArray(value) ? value.map(asRecord).filter((item): item is JsonRecord => Boolean(item)) : [];
}

function hashKey(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function boundedContent(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  return normalized.length > 4000 ? `${normalized.slice(0, 3997)}...` : normalized;
}

function receivedAt(value: unknown): Date {
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) return new Date();
  const milliseconds = numeric < 10_000_000_000 ? numeric * 1000 : numeric;
  const date = new Date(milliseconds);
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

function channelForObject(objectName: string): MetaChannel {
  if (objectName === "page") return "messenger";
  if (objectName === "instagram") return "instagram";
  if (objectName === "whatsapp_business_account") return "whatsapp";
  return "unknown";
}

function messageContent(message: JsonRecord): { content: string; messageType: string } {
  const nestedText = asRecord(message.text);
  const text = stringValue(message.text) ?? stringValue(nestedText?.body);
  const explicitType = stringValue(message.type);
  if (text) return { content: boundedContent(text), messageType: explicitType ?? "text" };

  const attachment = records(message.attachments)[0];
  const attachmentType = stringValue(attachment?.type) ?? explicitType ?? "attachment";
  return { content: `[${attachmentType}]`, messageType: attachmentType };
}

function toInboxRecord(message: ExtractedMetaMessage): InsertMetaInboxMessage {
  return {
    eventKey: `message:${message.providerMessageId}`,
    providerMessageId: message.providerMessageId,
    channel: message.channel,
    direction: message.direction,
    conversationKey: message.conversationKey,
    senderKey: message.senderKey,
    content: message.content,
    messageType: message.messageType,
    receivedAt: message.receivedAt,
  };
}

/** Extracts message-level facts only; payloads, access tokens and profile data are not retained. */
export function extractMetaInboxMessages(payload: unknown): ExtractedMetaMessage[] {
  const root = asRecord(payload);
  if (!root) return [];
  const objectName = stringValue(root.object) ?? "unknown";
  const channel = channelForObject(objectName);
  const extracted: ExtractedMetaMessage[] = [];

  for (const entry of records(root.entry)) {
    const entryId = stringValue(entry.id) ?? "unknown";
    const entryTimestamp = entry.time;

    for (const messagingEvent of records(entry.messaging)) {
      const message = asRecord(messagingEvent.message);
      const senderId = stringValue(asRecord(messagingEvent.sender)?.id);
      const recipientId = stringValue(asRecord(messagingEvent.recipient)?.id) ?? entryId;
      const providerMessageId = stringValue(message?.mid) ?? stringValue(message?.id);
      if (!message || !senderId || !providerMessageId) continue;
      const direction: MetaDirection = message.is_echo === true ? "outbound" : "inbound";
      const content = messageContent(message);
      extracted.push({
        providerMessageId,
        channel,
        direction,
        conversationKey: hashKey([senderId, recipientId].sort().join(":")),
        senderKey: hashKey(senderId),
        content: content.content,
        messageType: content.messageType,
        receivedAt: receivedAt(messagingEvent.timestamp ?? entryTimestamp),
      });
    }

    for (const change of records(entry.changes)) {
      const value = asRecord(change.value);
      const metadata = asRecord(value?.metadata);
      const recipientId = stringValue(metadata?.display_phone_number) ?? entryId;
      for (const message of records(value?.messages)) {
        const senderId = stringValue(message.from);
        const providerMessageId = stringValue(message.id);
        if (!senderId || !providerMessageId) continue;
        const content = messageContent(message);
        extracted.push({
          providerMessageId,
          channel,
          direction: "inbound",
          conversationKey: hashKey([senderId, recipientId].sort().join(":")),
          senderKey: hashKey(senderId),
          content: content.content,
          messageType: content.messageType,
          receivedAt: receivedAt(message.timestamp ?? entryTimestamp),
        });
      }
    }
  }

  return extracted;
}

function verifySignature(rawBody: Buffer, header: string | undefined, appSecret: string): boolean {
  if (!header?.startsWith("sha256=") || !appSecret) return false;
  const expected = crypto.createHmac("sha256", appSecret).update(rawBody).digest("hex");
  const received = header.slice("sha256=".length);
  return received.length === expected.length && crypto.timingSafeEqual(Buffer.from(received), Buffer.from(expected));
}

function payloadHash(payload: unknown): string {
  return hashKey(JSON.stringify(payload ?? {}));
}

export function canProcessMetaEvents(config: MetaWebhookConfig): boolean {
  return config.processingEnabled === true && config.controlPlaneApproved === true && config.launchReady === true;
}

export function metaEventKey(payload: unknown): string {
  const root = asRecord(payload);
  const ids: string[] = [];
  for (const entry of records(root?.entry)) {
    for (const messagingEvent of records(entry.messaging)) {
      const message = asRecord(messagingEvent.message);
      const id = stringValue(message?.mid) ?? stringValue(message?.id);
      if (id) ids.push(id);
    }
    for (const change of records(entry.changes)) {
      const value = asRecord(change.value);
      for (const message of records(value?.messages)) {
        const id = stringValue(message.id);
        if (id) ids.push(id);
      }
      for (const status of records(value?.statuses)) {
        const id = stringValue(status.id);
        if (id) ids.push(id);
      }
    }
  }
  return ids.length > 0 ? `meta:${hashKey(ids.join(","))}` : `payload:${payloadHash(payload)}`;
}

function safePayloadSummary(payload: unknown) {
  const objectName = stringValue(asRecord(payload)?.object) ?? "unknown";
  return { received: true, object: objectName, readOnly: true };
}

export function registerMetaWebhookRoutes(app: Express, config: MetaWebhookConfig = {}) {
  app.get("/api/meta/webhook", (req: Request, res: Response) => {
    const mode = String(req.query["hub.mode"] ?? "");
    const token = String(req.query["hub.verify_token"] ?? "");
    const challenge = String(req.query["hub.challenge"] ?? "");
    if (mode === "subscribe" && config.verifyToken && token === config.verifyToken) {
      return res.status(200).send(challenge);
    }
    return res.sendStatus(403);
  });

  app.post("/api/meta/webhook", async (req: Request, res: Response) => {
    const rawBody = (req as MetaWebhookRequest).rawBody;
    if (!config.appSecret || !rawBody || !verifySignature(rawBody, req.header("x-hub-signature-256"), config.appSecret)) {
      return res.sendStatus(401);
    }

    const processingUnlocked = canProcessMetaEvents(config);
    const captureUnlocked = config.persistEvents === true && config.controlPlaneApproved === true;
    const inboxMessages = captureUnlocked ? extractMetaInboxMessages(req.body).map(toInboxRecord) : [];

    if (config.persistEvents) {
      const reserved = await reserveMetaWebhookEvent({
        eventKey: metaEventKey(req.body),
        objectName: safePayloadSummary(req.body).object,
        payloadHash: payloadHash(req.body),
        status: "received",
      }, inboxMessages);
      if (reserved === null) return res.sendStatus(503);
      if (!reserved) return res.status(200).json({ ...safePayloadSummary(req.body), duplicate: true });
    }

    if (!processingUnlocked) {
      return res.status(200).json({
        ...safePayloadSummary(req.body),
        captureEnabled: captureUnlocked,
        capturedMessages: inboxMessages.length,
        processingEnabled: false,
        processingBlocked: "control_plane_not_approved",
      });
    }

    // Processing remains intentionally read-only until a future approved send handler is added.
    return res.status(200).json({ ...safePayloadSummary(req.body), captureEnabled: captureUnlocked, capturedMessages: inboxMessages.length, processingEnabled: true, readOnly: true });
  });
}
