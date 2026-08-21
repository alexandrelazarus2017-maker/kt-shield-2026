import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import type { Express, Request, Response } from "express";
import { createMercadoLivreOAuthState, consumeMercadoLivreOAuthState, reserveMercadoLivreNotification } from "./db";

type MercadoLivreConfig = {
  clientId?: string;
  clientSecret?: string;
  redirectUri?: string;
  apiBaseUrl?: string;
  authBaseUrl?: string;
  enabled?: boolean;
};

export type MercadoLivreNotification = {
  topic: string;
  resource?: string;
  userId?: string;
  applicationId?: string;
  receivedAt: string;
  dedupeKey: string;
  mode: "observation";
};

export type MercadoLivreObservationStore = {
  createOAuthState: (input: { state: string; redirectUri: string; expiresAt: Date }) => Promise<boolean | null>;
  consumeOAuthState: (state: string) => Promise<boolean | null>;
  reserveNotification: (input: { dedupeKey: string; topic: string; resource?: string; sellerId?: string; applicationId?: string; receivedAt: Date }) => Promise<boolean | null>;
};

const DEFAULT_AUTH_BASE_URL = "https://auth.mercadolivre.com.br/authorization";
const DEFAULT_API_BASE_URL = "https://api.mercadolibre.com";

function base64Url(value: Buffer) {
  return value.toString("base64url");
}

export function createOAuthState() {
  return base64Url(randomBytes(32));
}

export function createPkcePair() {
  const verifier = base64Url(randomBytes(32));
  const challenge = base64Url(createHash("sha256").update(verifier).digest());
  return { verifier, challenge, method: "S256" as const };
}

export function buildMercadoLivreAuthorizationUrl(input: {
  clientId: string;
  redirectUri: string;
  state: string;
  codeChallenge?: string;
  authBaseUrl?: string;
}) {
  if (!input.clientId || !input.redirectUri || !input.state) throw new Error("Mercado Livre OAuth parameters are incomplete");
  const url = new URL(input.authBaseUrl ?? DEFAULT_AUTH_BASE_URL);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", input.clientId);
  url.searchParams.set("redirect_uri", input.redirectUri);
  url.searchParams.set("state", input.state);
  if (input.codeChallenge) {
    url.searchParams.set("code_challenge", input.codeChallenge);
    url.searchParams.set("code_challenge_method", "S256");
  }
  return url.toString();
}

export function constantTimeStateMatches(expected: string, received: string) {
  if (!expected || !received) return false;
  const left = Buffer.from(expected);
  const right = Buffer.from(received);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function parseMercadoLivreNotification(body: unknown, receivedAt = new Date()) {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  const topic = typeof record.topic === "string" ? record.topic : typeof record.type === "string" ? record.type : "";
  const resource = typeof record.resource === "string" ? record.resource : undefined;
  const userId = typeof record.user_id === "string" || typeof record.user_id === "number" ? String(record.user_id) : undefined;
  const applicationId = typeof record.application_id === "string" || typeof record.application_id === "number" ? String(record.application_id) : undefined;
  if (!topic) return null;
  const dedupeSource = [topic, resource ?? "", userId ?? "", applicationId ?? ""].join("|");
  return {
    topic,
    resource,
    userId,
    applicationId,
    receivedAt: receivedAt.toISOString(),
    dedupeKey: createHash("sha256").update(dedupeSource).digest("hex"),
    mode: "observation" as const,
  } satisfies MercadoLivreNotification;
}

export function getMercadoLivreStatus(config: MercadoLivreConfig) {
  return {
    configured: Boolean(config.clientId && config.clientSecret && config.redirectUri),
    enabled: config.enabled === true,
    mode: "observation" as const,
    secretsExposed: false,
    apiBaseUrl: config.apiBaseUrl ?? DEFAULT_API_BASE_URL,
  };
}

const defaultObservationStore: MercadoLivreObservationStore = {
  createOAuthState: createMercadoLivreOAuthState,
  consumeOAuthState: consumeMercadoLivreOAuthState,
  reserveNotification: reserveMercadoLivreNotification,
};

export function registerMercadoLivreRoutes(app: Express, config: MercadoLivreConfig, store: MercadoLivreObservationStore = defaultObservationStore) {
  app.get("/api/mercado-livre/oauth/start", async (_req: Request, res: Response) => {
    if (!config.clientId || !config.redirectUri || config.enabled !== true) {
      res.status(503).json({ ok: false, readOnly: true, reason: "Mercado Livre OAuth is not configured for production" });
      return;
    }
    const state = createOAuthState();
    const pkce = createPkcePair();
    const authorizationUrl = buildMercadoLivreAuthorizationUrl({ clientId: config.clientId, redirectUri: config.redirectUri, state, codeChallenge: pkce.challenge, authBaseUrl: config.authBaseUrl });
    const stored = await store.createOAuthState({ state, redirectUri: config.redirectUri, expiresAt: new Date(Date.now() + 10 * 60 * 1000) });
    if (stored !== true) {
      res.status(503).json({ ok: false, readOnly: true, reason: "OAuth state storage is unavailable" });
      return;
    }
    res.status(202).json({ ok: true, readOnly: true, authorizationUrl, reason: "State persisted; token exchange remains disabled" });
  });

  app.get("/api/mercado-livre/oauth/callback", async (req: Request, res: Response) => {
    const state = typeof req.query.state === "string" ? req.query.state : "";
    const codeReceived = typeof req.query.code === "string" && req.query.code.length > 0;
    if (!state || !codeReceived) {
      res.status(400).json({ ok: false, readOnly: true, reason: "OAuth callback requires state and code" });
      return;
    }
    const consumed = await store.consumeOAuthState(state);
    if (consumed === null) {
      res.status(503).json({ ok: false, readOnly: true, reason: "OAuth state storage is unavailable" });
      return;
    }
    if (!consumed) {
      res.status(403).json({ ok: false, readOnly: true, reason: "OAuth state is invalid, expired or already consumed" });
      return;
    }
    res.status(202).json({ ok: true, readOnly: true, codeReceived: true, reason: "OAuth state validated; token exchange remains disabled" });
  });

  app.post("/api/mercado-livre/webhook", async (req: Request, res: Response) => {
    if (!config.clientId || !config.redirectUri || config.enabled !== true) {
      res.status(503).json({ ok: false, readOnly: true, reason: "Mercado Livre observation is not configured" });
      return;
    }
    const notification = parseMercadoLivreNotification(req.body);
    if (!notification) {
      res.status(400).json({ ok: false, readOnly: true, reason: "Unsupported notification payload" });
      return;
    }
    const reserved = await store.reserveNotification({
      dedupeKey: notification.dedupeKey,
      topic: notification.topic,
      resource: notification.resource,
      sellerId: notification.userId,
      applicationId: notification.applicationId,
      receivedAt: new Date(notification.receivedAt),
    });
    if (reserved === null) {
      res.status(503).json({ ok: false, readOnly: true, reason: "Notification storage is unavailable" });
      return;
    }
    res.status(202).json({ ok: true, readOnly: true, mode: notification.mode, duplicate: reserved === false, topic: notification.topic });
  });
}
