import crypto from "node:crypto";
import { describe, expect, it, vi } from "vitest";

const { reserveMetaWebhookEvent } = vi.hoisted(() => ({ reserveMetaWebhookEvent: vi.fn() }));
vi.mock("./db", () => ({ reserveMetaWebhookEvent }));

import { extractMetaInboxMessages, registerMetaWebhookRoutes } from "./metaWebhook";

type Handler = (req: any, res: any) => unknown;

function response() {
  const result: { statusCode?: number; body?: unknown } = {};
  const res = {
    status(code: number) { result.statusCode = code; return res; },
    json(body: unknown) { result.body = body; return res; },
    sendStatus(code: number) { result.statusCode = code; return res; },
  };
  return { result, res };
}

describe("Meta inbox extraction", () => {
  it("normalizes Messenger questions and echoed human responses without storing raw participant IDs", () => {
    const payload = {
      object: "page",
      entry: [{ id: "page-001", time: 1_724_000_000_000, messaging: [
        { sender: { id: "customer-001" }, recipient: { id: "page-001" }, timestamp: 1_724_000_000_000, message: { mid: "m-inbound", text: "Preciso saber mais sobre o plano." } },
        { sender: { id: "page-001" }, recipient: { id: "customer-001" }, timestamp: 1_724_000_010_000, message: { mid: "m-outbound", text: "Vamos ajudar.", is_echo: true } },
      ] }],
    };

    const messages = extractMetaInboxMessages(payload);

    expect(messages).toHaveLength(2);
    expect(messages[0]).toMatchObject({ providerMessageId: "m-inbound", channel: "messenger", direction: "inbound", content: "Preciso saber mais sobre o plano.", messageType: "text" });
    expect(messages[1]).toMatchObject({ providerMessageId: "m-outbound", channel: "messenger", direction: "outbound", content: "Vamos ajudar." });
    expect(messages[0]?.senderKey).not.toContain("customer-001");
    expect(messages[0]?.conversationKey).not.toContain("page-001");
  });

  it("captures verified messages only when the control plane allows inbox persistence", async () => {
    reserveMetaWebhookEvent.mockResolvedValue(true);
    let postHandler: Handler | undefined;
    registerMetaWebhookRoutes({ get: () => undefined, post: (_path: string, handler: Handler) => { postHandler = handler; } } as any, {
      appSecret: "app-secret",
      persistEvents: true,
      controlPlaneApproved: true,
      processingEnabled: false,
      launchReady: false,
    });
    const payload = { object: "page", entry: [{ id: "page-001", messaging: [{ sender: { id: "customer-001" }, recipient: { id: "page-001" }, message: { mid: "m-capture", text: "Quero uma proposta." } }] }] };
    const rawBody = Buffer.from(JSON.stringify(payload));
    const signature = crypto.createHmac("sha256", "app-secret").update(rawBody).digest("hex");
    const result = response();

    await postHandler!({ body: payload, rawBody, header: () => `sha256=${signature}` }, result.res);

    expect(result.result.statusCode).toBe(200);
    expect(result.result.body).toMatchObject({ captureEnabled: true, capturedMessages: 1, processingEnabled: false });
    expect(reserveMetaWebhookEvent).toHaveBeenCalledWith(expect.objectContaining({ objectName: "page" }), [expect.objectContaining({ providerMessageId: "m-capture", content: "Quero uma proposta.", channel: "messenger" })]);
  });
});
