import { createHash, randomBytes, randomInt, randomUUID, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { parse as parseCookie } from "cookie";
import nodemailer from "nodemailer";
import type { Request } from "express";
import { and, eq, gt, isNull } from "drizzle-orm";
import { ownerAssistedEmailChallenges, ownerPrivateCredentials, ownerPrivateSessions } from "../drizzle/schema";
import { getDb } from "./db";
import { ENV } from "./_core/env";

const scrypt = promisify(scryptCallback);
export const OWNER_PRIVATE_COOKIE = "ktshield_owner_private";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7;
const CHALLENGE_DURATION_MS = 1000 * 60 * 10;
const MAX_CHALLENGE_ATTEMPTS = 5;
const OWNER_CHALLENGE_RECIPIENTS = {
  personal_email: "alexandrelazarus2025@gmail.com",
  kingstech_email: "kingstechalexandre@gmail.com",
} as const;

function hash(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("base64url");
  const derived = await scrypt(password, salt, 64) as Buffer;
  return `scrypt$${salt}$${derived.toString("base64url")}`;
}

async function verifyPassword(password: string, stored: string) {
  const [algorithm, salt, encoded] = stored.split("$");
  if (algorithm !== "scrypt" || !salt || !encoded) return false;
  const expected = Buffer.from(encoded, "base64url");
  const derived = await scrypt(password, salt, expected.length) as Buffer;
  return expected.length === derived.length && timingSafeEqual(expected, derived);
}

function verifyOwnerMasterPassword(password: string) {
  const configured = ENV.ownerMasterPassword;
  if (!configured) return false;
  const candidate = Buffer.from(password);
  const expected = Buffer.from(configured);
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

export function getOwnerEmailDeliveryReadiness() {
  return { configured: Boolean(ENV.gmailSmtpAppPassword) };
}

async function deliverOwnerEmailChallenge(input: { factorType: "personal_email" | "kingstech_email"; code: string }) {
  if (!ENV.gmailSmtpAppPassword) return false;
  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user: OWNER_CHALLENGE_RECIPIENTS.kingstech_email, pass: ENV.gmailSmtpAppPassword },
    });
    await transport.sendMail({
      from: `"KT-Shield 2026" <${OWNER_CHALLENGE_RECIPIENTS.kingstech_email}>`,
      to: OWNER_CHALLENGE_RECIPIENTS[input.factorType],
      subject: "Código de acesso do proprietário",
      text: `Seu código de acesso ao painel KT-Shield 2026 é ${input.code}. Ele expira em 10 minutos. Não compartilhe este código.`,
    });
    return true;
  } catch {
    return false;
  }
}

function newSixDigitCode() {
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

export async function getPrivateOwnerOpenId(req: Request, now = new Date()) {
  const token = parseCookie(req.headers.cookie ?? "")[OWNER_PRIVATE_COOKIE];
  if (!token) return null;
  const db = await getDb();
  if (!db) return null;
  const [session] = await db.select({ ownerOpenId: ownerPrivateSessions.ownerOpenId })
    .from(ownerPrivateSessions)
    .where(and(
      eq(ownerPrivateSessions.tokenHash, hash(token)),
      isNull(ownerPrivateSessions.revokedAt),
      gt(ownerPrivateSessions.expiresAt, now),
    )).limit(1);
  return session?.ownerOpenId ?? null;
}

export async function issuePrivateOwnerSession(ownerOpenId: string, now = new Date()) {
  const db = await getDb();
  if (!db) return null;
  const token = randomBytes(32).toString("base64url");
  await db.insert(ownerPrivateSessions).values({
    id: randomUUID(),
    ownerOpenId,
    tokenHash: hash(token),
    expiresAt: new Date(now.getTime() + SESSION_DURATION_MS),
  });
  return { token, expiresAt: new Date(now.getTime() + SESSION_DURATION_MS) };
}

export async function revokePrivateOwnerSession(rawToken: string | undefined, now = new Date()) {
  if (!rawToken) return;
  const db = await getDb();
  if (!db) return;
  await db.update(ownerPrivateSessions).set({ revokedAt: now }).where(eq(ownerPrivateSessions.tokenHash, hash(rawToken)));
}

export async function prepareAssistedEmailChallenge(input: { ownerOpenId: string; factorType: "personal_email" | "kingstech_email"; now?: Date }) {
  const now = input.now ?? new Date();
  const db = await getDb();
  if (!db) return null;
  const challengeId = randomUUID();
  const code = newSixDigitCode();
  const delivered = await deliverOwnerEmailChallenge({ factorType: input.factorType, code });
  await db.insert(ownerAssistedEmailChallenges).values({
    id: challengeId,
    ownerOpenId: input.ownerOpenId,
    factorType: input.factorType,
    codeHash: hash(code),
    state: delivered ? "sent" : "prepared",
    sentAt: delivered ? now : null,
    expiresAt: new Date(now.getTime() + CHALLENGE_DURATION_MS),
  });
  // The plaintext code is intentionally not returned, logged or persisted.
  return { challengeId, expiresAt: new Date(now.getTime() + CHALLENGE_DURATION_MS), deliveryState: delivered ? "sent" as const : "prepared" as const };
}

export async function verifyAssistedEmailChallenge(input: { challengeId: string; ownerOpenId: string; code: string; now?: Date }) {
  const now = input.now ?? new Date();
  const db = await getDb();
  if (!db) return { verified: false as const, reason: "database-unavailable" as const };
  const [challenge] = await db.select().from(ownerAssistedEmailChallenges).where(and(
    eq(ownerAssistedEmailChallenges.id, input.challengeId),
    eq(ownerAssistedEmailChallenges.ownerOpenId, input.ownerOpenId),
  )).limit(1);
  if (!challenge || challenge.state === "locked" || challenge.state === "cancelled") return { verified: false as const, reason: "invalid-challenge" as const };
  if (challenge.expiresAt <= now) {
    await db.update(ownerAssistedEmailChallenges).set({ state: "expired" }).where(eq(ownerAssistedEmailChallenges.id, input.challengeId));
    return { verified: false as const, reason: "expired" as const };
  }
  if (challenge.attemptCount >= MAX_CHALLENGE_ATTEMPTS) {
    await db.update(ownerAssistedEmailChallenges).set({ state: "locked" }).where(eq(ownerAssistedEmailChallenges.id, input.challengeId));
    return { verified: false as const, reason: "locked" as const };
  }
  if (!timingSafeEqual(Buffer.from(challenge.codeHash), Buffer.from(hash(input.code)))) {
    const attempts = challenge.attemptCount + 1;
    await db.update(ownerAssistedEmailChallenges).set({ attemptCount: attempts, state: attempts >= MAX_CHALLENGE_ATTEMPTS ? "locked" : challenge.state }).where(eq(ownerAssistedEmailChallenges.id, input.challengeId));
    return { verified: false as const, reason: attempts >= MAX_CHALLENGE_ATTEMPTS ? "locked" as const : "invalid-code" as const };
  }
  await db.update(ownerAssistedEmailChallenges).set({ state: "verified", verifiedAt: now }).where(eq(ownerAssistedEmailChallenges.id, input.challengeId));
  return { verified: true as const, factorType: challenge.factorType };
}

export async function setPrivateOwnerPassword(input: { ownerOpenId: string; challengeId: string; password: string; now?: Date }) {
  const now = input.now ?? new Date();
  const db = await getDb();
  if (!db) return { updated: false as const, reason: "database-unavailable" as const };
  const [challenge] = await db.select({ state: ownerAssistedEmailChallenges.state, expiresAt: ownerAssistedEmailChallenges.expiresAt })
    .from(ownerAssistedEmailChallenges).where(and(eq(ownerAssistedEmailChallenges.id, input.challengeId), eq(ownerAssistedEmailChallenges.ownerOpenId, input.ownerOpenId))).limit(1);
  if (!challenge || challenge.state !== "verified" || challenge.expiresAt <= now) return { updated: false as const, reason: "verified-challenge-required" as const };
  const passwordHash = await hashPassword(input.password);
  await db.insert(ownerPrivateCredentials).values({ ownerOpenId: input.ownerOpenId, passwordHash, passwordUpdatedAt: now })
    .onDuplicateKeyUpdate({ set: { passwordHash, passwordUpdatedAt: now } });
  await db.update(ownerAssistedEmailChallenges).set({ state: "cancelled" }).where(eq(ownerAssistedEmailChallenges.id, input.challengeId));
  return { updated: true as const };
}

export async function loginPrivateOwner(input: { ownerOpenId: string; password: string; now?: Date }) {
  const usedMasterPassword = verifyOwnerMasterPassword(input.password);
  if (!usedMasterPassword) {
    const db = await getDb();
    if (!db) return { authenticated: false as const, reason: "database-unavailable" as const };
    const [credential] = await db.select().from(ownerPrivateCredentials).where(eq(ownerPrivateCredentials.ownerOpenId, input.ownerOpenId)).limit(1);
    if (!credential || !await verifyPassword(input.password, credential.passwordHash)) return { authenticated: false as const, reason: "invalid-credentials" as const };
  }
  const session = await issuePrivateOwnerSession(input.ownerOpenId, input.now);
  if (!session) return { authenticated: false as const, reason: "database-unavailable" as const };
  return { authenticated: true as const, session, method: usedMasterPassword ? "master" as const : "password" as const };
}
