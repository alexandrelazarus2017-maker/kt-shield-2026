import { describe, expect, it } from "vitest";
import crypto from "node:crypto";
import { registerMetaWebhookRoutes } from "./metaWebhook";

type Handler = (req: any, res: any) => unknown;

function register(config: { verifyToken?: string; appSecret?: string }) {
  const handlers: { get?: Handler; post?: Handler } = {};
  const app = {
    get: (_path: string, handler: Handler) => { handlers.get = handler; },
    post: (_path: string, handler: Handler) => { handlers.post = handler; },
  } as any;
  registerMetaWebhookRoutes(app, config);
  return handlers;
}

function response() {
  const result: { statusCode?: number; body?: unknown; sent?: unknown } = {};
  const res = {
    status(code: number) { result.statusCode = code; return res; },
    send(body: unknown) { result.sent = body; return res; },
    json(body: unknown) { result.body = body; return res; },
    sendStatus(code: number) { result.statusCode = code; return res; },
  };
  return { result, res };
}

describe("Meta webhook preparation", () => {
  it("answers the verification challenge only with the configured token", () => {
    const handlers = register({ verifyToken: "verify-me" });
    const good = response();
    handlers.get!({ query: { "hub.mode": "subscribe", "hub.verify_token": "verify-me", "hub.challenge": "123" } }, good.res);
    expect(good.result.statusCode).toBe(200);
    expect(good.result.sent).toBe("123");

    const bad = response();
    handlers.get!({ query: { "hub.mode": "subscribe", "hub.verify_token": "wrong", "hub.challenge": "123" } }, bad.res);
    expect(bad.result.statusCode).toBe(403);
  });

  it("accepts only a valid HMAC signature and stays read-only", () => {
    const secret = "app-secret";
    const payload = { object: "whatsapp_business_account", entry: [] };
    const raw = Buffer.from(JSON.stringify(payload));
    const signature = crypto.createHmac("sha256", secret).update(raw).digest("hex");
    const handlers = register({ appSecret: secret });
    const good = response();
    handlers.post!({ body: payload, rawBody: raw, header: () => `sha256=${signature}` }, good.res);
    expect(good.result.statusCode).toBe(200);
    expect(good.result.body).toMatchObject({ received: true, readOnly: true });

    const bad = response();
    handlers.post!({ body: payload, rawBody: raw, header: () => "sha256=invalid" }, bad.res);
    expect(bad.result.statusCode).toBe(401);
  });

  it("rejects a signature when the original bytes are unavailable", () => {
    const secret = "app-secret";
    const payload = { object: "page", entry: [] };
    const signature = crypto.createHmac("sha256", secret).update(Buffer.from(JSON.stringify(payload))).digest("hex");
    const handlers = register({ appSecret: secret });
    const result = response();

    handlers.post!({ body: payload, header: () => `sha256=${signature}` }, result.res);

    expect(result.result.statusCode).toBe(401);
  });
});
