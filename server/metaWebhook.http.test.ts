import crypto from "node:crypto";
import http from "node:http";
import express from "express";
import { afterEach, describe, expect, it } from "vitest";
import { registerMetaWebhookRoutes } from "./metaWebhook";

const servers: http.Server[] = [];

afterEach(async () => {
  await Promise.all(servers.splice(0).map(server => new Promise<void>(resolve => server.close(() => resolve()))));
});

describe("Meta webhook HTTP integration", () => {
  it("blocks processing through the real Express endpoint when runtime flags are off", async () => {
    const app = express();
    app.use(express.json({
      verify: (req, _res, buffer) => {
        Object.assign(req, { rawBody: Buffer.from(buffer) });
      },
    }));
    registerMetaWebhookRoutes(app, {
      verifyToken: "verify-me",
      appSecret: "app-secret",
      persistEvents: false,
      processingEnabled: false,
      controlPlaneApproved: false,
    });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", () => resolve()));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("HTTP server did not expose a port");

    const payload = JSON.stringify({ object: "whatsapp_business_account", entry: [] });
    const signature = crypto.createHmac("sha256", "app-secret").update(Buffer.from(payload)).digest("hex");
    const response = await new Promise<{ status: number; body: string }>((resolve, reject) => {
      const request = http.request({
        hostname: "127.0.0.1",
        port: address.port,
        path: "/api/meta/webhook",
        method: "POST",
        headers: {
          "content-type": "application/json",
          "content-length": Buffer.byteLength(payload),
          "x-hub-signature-256": `sha256=${signature}`,
        },
      }, result => {
        const chunks: Buffer[] = [];
        result.on("data", chunk => chunks.push(Buffer.from(chunk)));
        result.on("end", () => resolve({ status: result.statusCode ?? 0, body: Buffer.concat(chunks).toString("utf8") }));
      });
      request.on("error", reject);
      request.end(payload);
    });

    expect(response.status).toBe(200);
    expect(JSON.parse(response.body)).toMatchObject({ processingEnabled: false, processingBlocked: "control_plane_not_approved" });
  });
});
