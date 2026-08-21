import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import { registerMetaWebhookRoutes } from "./metaWebhook";

describe("Meta webhook configured secrets", () => {
  it("validates the configured challenge and HMAC without exposing secrets", () => {
    const verifyToken = process.env.META_WEBHOOK_VERIFY_TOKEN;
    const appSecret = process.env.META_APP_SECRET;
    expect(verifyToken).toBeTruthy();
    expect(appSecret).toBeTruthy();

    let getHandler: any;
    let postHandler: any;
    registerMetaWebhookRoutes({
      get: (_path: string, handler: any) => { getHandler = handler; },
      post: (_path: string, handler: any) => { postHandler = handler; },
    } as any, { verifyToken, appSecret });

    const getResponse: any = {
      statusCode: 0,
      status(code: number) { this.statusCode = code; return this; },
      send(value: unknown) { this.value = value; return this; },
      sendStatus(code: number) { this.statusCode = code; return this; },
    };
    getHandler({ query: { "hub.mode": "subscribe", "hub.verify_token": verifyToken, "hub.challenge": "secret-test" } }, getResponse);
    expect(getResponse.statusCode).toBe(200);
    expect(getResponse.value).toBe("secret-test");

    const body = { object: "whatsapp_business_account", entry: [] };
    const rawBody = Buffer.from(JSON.stringify(body));
    const signature = crypto.createHmac("sha256", appSecret!).update(rawBody).digest("hex");
    const postResponse: any = {
      statusCode: 0,
      status(code: number) { this.statusCode = code; return this; },
      json(value: unknown) { this.value = value; return this; },
      sendStatus(code: number) { this.statusCode = code; return this; },
    };
    postHandler({ body, rawBody, header: () => `sha256=${signature}` }, postResponse);
    expect(postResponse.statusCode).toBe(200);
    expect(postResponse.value).toMatchObject({ received: true, readOnly: true });
    expect(JSON.stringify(postResponse.value)).not.toContain(verifyToken);
    expect(JSON.stringify(postResponse.value)).not.toContain(appSecret);
  });
});
