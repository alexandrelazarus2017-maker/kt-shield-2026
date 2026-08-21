import http from "node:http";
import express from "express";
import { afterEach, describe, expect, it } from "vitest";
import {
  buildMercadoLivreAuthorizationUrl,
  constantTimeStateMatches,
  createPkcePair,
  createOAuthState,
  getMercadoLivreStatus,
  parseMercadoLivreNotification,
  registerMercadoLivreRoutes,
  type MercadoLivreObservationStore,
} from "./mercadoLivreIntegration";

const servers: http.Server[] = [];

afterEach(async () => {
  await Promise.all(servers.splice(0).map(server => new Promise<void>(resolve => server.close(() => resolve()))));
});

async function request(port: number, path: string, method: "GET" | "POST", body?: unknown) {
  const payload = body === undefined ? undefined : JSON.stringify(body);
  return new Promise<{ status: number; body: Record<string, unknown> }>((resolve, reject) => {
    const req = http.request({ hostname: "127.0.0.1", port, path, method, headers: payload ? { "content-type": "application/json", "content-length": Buffer.byteLength(payload) } : undefined }, res => {
      const chunks: Buffer[] = [];
      res.on("data", chunk => chunks.push(Buffer.from(chunk)));
      res.on("end", () => resolve({ status: res.statusCode ?? 0, body: JSON.parse(Buffer.concat(chunks).toString("utf8")) }));
    });
    req.on("error", reject);
    if (payload) req.end(payload); else req.end();
  });
}

describe("Mercado Livre integration safety layer", () => {
  it("builds OAuth state and PKCE without secrets", () => {
    const state = createOAuthState();
    const pkce = createPkcePair();
    const url = new URL(buildMercadoLivreAuthorizationUrl({ clientId: "app-123", redirectUri: "https://example.com/callback", state, codeChallenge: pkce.challenge }));
    expect(state).toHaveLength(43);
    expect(pkce.method).toBe("S256");
    expect(url.searchParams.get("client_id")).toBe("app-123");
    expect(url.searchParams.get("state")).toBe(state);
    expect(url.searchParams.get("code_challenge_method")).toBe("S256");
    expect(url.toString()).not.toContain("client_secret");
  });

  it("compares state in constant time and parses a stable dedupe key", () => {
    expect(constantTimeStateMatches("abc", "abc")).toBe(true);
    expect(constantTimeStateMatches("abc", "abd")).toBe(false);
    const first = parseMercadoLivreNotification({ topic: "orders_v2", resource: "/orders/42", user_id: 77 });
    const second = parseMercadoLivreNotification({ topic: "orders_v2", resource: "/orders/42", user_id: 77 });
    expect(first).toMatchObject({ topic: "orders_v2", resource: "/orders/42", userId: "77", mode: "observation" });
    expect(second?.dedupeKey).toBe(first?.dedupeKey);
  });

  it("reports unconfigured state without exposing values", () => {
    expect(getMercadoLivreStatus({})).toEqual({ configured: false, enabled: false, mode: "observation", secretsExposed: false, apiBaseUrl: "https://api.mercadolibre.com" });
  });

  it("fails closed when Mercado Livre observation mode is disabled", async () => {
    const app = express();
    app.use(express.json());
    registerMercadoLivreRoutes(app, { enabled: false });
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", () => resolve()));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("HTTP server did not expose a port");

    const oauth = await request(address.port, "/api/mercado-livre/oauth/start", "GET");
    expect(oauth.status).toBe(503);
    expect(oauth.body.readOnly).toBe(true);

    const notification = await request(address.port, "/api/mercado-livre/webhook", "POST", { topic: "orders_v2", resource: "/orders/42", user_id: 77 });
    expect(notification.status).toBe(503);
    expect(notification.body.readOnly).toBe(true);
  });

  it("persists one-time state and notifications through the observation store without token exchange", async () => {
    const consumedStates = new Set<string>();
    const notificationKeys = new Set<string>();
    const store: MercadoLivreObservationStore = {
      createOAuthState: async () => true,
      consumeOAuthState: async (state) => {
        if (consumedStates.has(state)) return false;
        consumedStates.add(state);
        return true;
      },
      reserveNotification: async (notification) => {
        if (notificationKeys.has(notification.dedupeKey)) return false;
        notificationKeys.add(notification.dedupeKey);
        return true;
      },
    };
    const app = express();
    app.use(express.json());
    registerMercadoLivreRoutes(app, { clientId: "app-123", clientSecret: "server-secret", redirectUri: "https://example.com/callback", enabled: true }, store);
    const server = app.listen(0);
    servers.push(server);
    await new Promise<void>(resolve => server.once("listening", () => resolve()));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("HTTP server did not expose a port");

    const oauthStart = await request(address.port, "/api/mercado-livre/oauth/start", "GET");
    expect(oauthStart.status).toBe(202);
    expect(oauthStart.body).toMatchObject({ ok: true, readOnly: true });
    expect(String(oauthStart.body.authorizationUrl)).not.toContain("server-secret");

    const callback = await request(address.port, "/api/mercado-livre/oauth/callback?state=state-1&code=authorization-code", "GET");
    expect(callback.status).toBe(202);
    expect(callback.body).toMatchObject({ ok: true, readOnly: true, codeReceived: true });
    const reused = await request(address.port, "/api/mercado-livre/oauth/callback?state=state-1&code=authorization-code", "GET");
    expect(reused.status).toBe(403);

    const body = { topic: "orders_v2", resource: "/orders/42", user_id: 77 };
    const first = await request(address.port, "/api/mercado-livre/webhook", "POST", body);
    const duplicate = await request(address.port, "/api/mercado-livre/webhook", "POST", body);
    expect(first.body).toMatchObject({ ok: true, readOnly: true, duplicate: false, topic: "orders_v2" });
    expect(duplicate.body).toMatchObject({ ok: true, readOnly: true, duplicate: true, topic: "orders_v2" });
  });
});
