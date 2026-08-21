import crypto from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { canProcessMetaEvents, registerMetaWebhookRoutes } from "./metaWebhook";
import { reserveMetaWebhookEvent } from "./db";

vi.mock("./db", () => ({ reserveMetaWebhookEvent: vi.fn() }));

type Handler = (req: any, res: any) => unknown;

function setup() {
  const handlers: { post?: Handler } = {};
  registerMetaWebhookRoutes({ post: (_path: string, handler: Handler) => { handlers.post = handler; }, get: () => undefined } as any, { appSecret: "app-secret", persistEvents: true });
  return handlers.post!;
}

function response() {
  const result: { statusCode?: number; body?: unknown; sent?: unknown } = {};
  const res = {
    status(code: number) { result.statusCode = code; return res; },
    json(body: unknown) { result.body = body; return res; },
    sendStatus(code: number) { result.statusCode = code; return res; },
  };
  return { result, res };
}

const payload = { object: "whatsapp_business_account", entry: [] };
const rawPayload = Buffer.from(JSON.stringify(payload));
const signature = `sha256=${crypto.createHmac("sha256", "app-secret").update(rawPayload).digest("hex")}`;

beforeEach(() => vi.mocked(reserveMetaWebhookEvent).mockReset());

describe("Meta webhook idempotency and Control Plane gate", () => {
  it("accepts the first signed delivery and keeps processing locked", async () => {
    vi.mocked(reserveMetaWebhookEvent).mockResolvedValue(true);
    const result = response();
    await setup()({ body: payload, rawBody: rawPayload, header: () => signature }, result.res);
    expect(result.result.statusCode).toBe(200);
    expect(result.result.body).toMatchObject({ received: true, processingEnabled: false });
    expect(reserveMetaWebhookEvent).toHaveBeenCalledOnce();
  });

  it("acknowledges a duplicate without processing it", async () => {
    vi.mocked(reserveMetaWebhookEvent).mockResolvedValue(false);
    const result = response();
    await setup()({ body: payload, rawBody: rawPayload, header: () => signature }, result.res);
    expect(result.result.statusCode).toBe(200);
    expect(result.result.body).toMatchObject({ received: true, duplicate: true });
  });

  it("returns service unavailable when persistence is unavailable", async () => {
    vi.mocked(reserveMetaWebhookEvent).mockResolvedValue(null);
    const result = response();
    await setup()({ body: payload, rawBody: rawPayload, header: () => signature }, result.res);
    expect(result.result.statusCode).toBe(503);
  });

  it("requires the local approvals and the global launch gate before processing can be unlocked", () => {
    expect(canProcessMetaEvents({ processingEnabled: false, controlPlaneApproved: true, launchReady: true })).toBe(false);
    expect(canProcessMetaEvents({ processingEnabled: true, controlPlaneApproved: false, launchReady: true })).toBe(false);
    expect(canProcessMetaEvents({ processingEnabled: true, controlPlaneApproved: true, launchReady: false })).toBe(false);
    expect(canProcessMetaEvents({ processingEnabled: true, controlPlaneApproved: true, launchReady: true })).toBe(true);
  });
});
