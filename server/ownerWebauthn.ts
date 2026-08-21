import { randomUUID } from "node:crypto";
import { generateRegistrationOptions, verifyRegistrationResponse, type RegistrationResponseJSON } from "@simplewebauthn/server";
import { and, eq, gt, isNull } from "drizzle-orm";
import { ownerSecurityEvents, ownerSecurityFactors, ownerWebauthnChallenges } from "../drizzle/schema";
import { canManageRecoveryFactor, getSensitiveActionGuard, type OwnerFactorType } from "../shared/ownerRecovery";
import { getDb, getOwnerRecoveryStatus, getValidOwnerStepUpSession } from "./db";

const challengeLifetimeMs = 5 * 60 * 1000;
const physicalFactors = new Set<OwnerFactorType>(["linked_device", "hardware_key"]);

export function getRelyingParty(origin: string) {
  const url = new URL(origin);
  if (url.protocol !== "https:") throw new Error("WebAuthn exige origem HTTPS.");
  return { origin: url.origin, rpID: url.hostname };
}

export function getFactorRegistrationPurpose(factorType: "linked_device" | "hardware_key") {
  return factorType === "linked_device" ? "register_linked_device" as const : "register_hardware_key" as const;
}

async function assertPhysicalFactorManagement(input: { ownerOpenId: string; stepUpToken: string; now?: Date }) {
  const now = input.now ?? new Date();
  const recovery = await getOwnerRecoveryStatus(input.ownerOpenId);
  const stepUp = await getValidOwnerStepUpSession(input.ownerOpenId, input.stepUpToken, now);
  const activePhysical = recovery.factors.find((factor) => physicalFactors.has(factor.factorType) && factor.state === "active")?.factorType ?? null;
  const guard = canManageRecoveryFactor({
    purpose: "factor_binding",
    verifiedByFactor: activePhysical,
    factors: recovery.factors,
    lockState: recovery.lockState,
    hasValidStepUpSession: Boolean(stepUp),
  });
  return { guard, now, activePhysical };
}

export async function beginOwnerWebauthnRegistration(input: {
  ownerOpenId: string;
  factorType: "linked_device" | "hardware_key";
  stepUpToken: string;
  origin: string;
}) {
  const db = await getDb();
  if (!db) return { started: false as const, reason: "database-unavailable" as const };
  const management = await assertPhysicalFactorManagement(input);
  if (!management.guard.allowed) {
    await db.insert(ownerSecurityEvents).values({ ownerOpenId: input.ownerOpenId, action: "factor_binding_blocked", factorType: input.factorType, detail: management.guard.reason });
    return { started: false as const, reason: management.guard.reason };
  }
  const rp = getRelyingParty(input.origin);
  const existing = (await db.select().from(ownerSecurityFactors).where(and(eq(ownerSecurityFactors.ownerOpenId, input.ownerOpenId), isNull(ownerSecurityFactors.revokedAt)))).filter((factor) => factor.credentialId).map((factor) => ({ id: factor.credentialId!, transports: undefined }));
  const options = await generateRegistrationOptions({
    rpName: "KT-Shield 2026 — Console do proprietário",
    rpID: rp.rpID,
    userName: input.ownerOpenId,
    userID: Buffer.from(input.ownerOpenId, "utf8"),
    userDisplayName: "Proprietário KT-Shield 2026",
    timeout: challengeLifetimeMs,
    attestationType: "none",
    excludeCredentials: existing,
    authenticatorSelection: { residentKey: "required", userVerification: "required" },
    preferredAuthenticatorType: input.factorType === "hardware_key" ? "securityKey" : "localDevice",
  });
  const challengeId = randomUUID();
  await db.insert(ownerWebauthnChallenges).values({ id: challengeId, ownerOpenId: input.ownerOpenId, purpose: getFactorRegistrationPurpose(input.factorType), challenge: options.challenge, expiresAt: new Date(management.now.getTime() + challengeLifetimeMs) });
  await db.insert(ownerSecurityEvents).values({ ownerOpenId: input.ownerOpenId, action: "factor_binding_started", factorType: input.factorType, detail: `Desafio ${challengeId} preparado.` });
  return { started: true as const, challengeId, options };
}

export async function completeOwnerWebauthnRegistration(input: {
  ownerOpenId: string;
  factorType: "linked_device" | "hardware_key";
  stepUpToken: string;
  challengeId: string;
  response: RegistrationResponseJSON;
  origin: string;
}) {
  const db = await getDb();
  if (!db) return { verified: false as const, reason: "database-unavailable" as const };
  const management = await assertPhysicalFactorManagement(input);
  if (!management.guard.allowed) return { verified: false as const, reason: management.guard.reason };
  const [challenge] = await db.select().from(ownerWebauthnChallenges).where(and(eq(ownerWebauthnChallenges.id, input.challengeId), eq(ownerWebauthnChallenges.ownerOpenId, input.ownerOpenId), eq(ownerWebauthnChallenges.purpose, getFactorRegistrationPurpose(input.factorType)), gt(ownerWebauthnChallenges.expiresAt, management.now), isNull(ownerWebauthnChallenges.consumedAt))).limit(1);
  if (!challenge) return { verified: false as const, reason: "challenge-invalid" as const };
  const rp = getRelyingParty(input.origin);
  const verification = await verifyRegistrationResponse({ response: input.response, expectedChallenge: challenge.challenge, expectedOrigin: rp.origin, expectedRPID: rp.rpID, requireUserVerification: true });
  if (!verification.verified || !verification.registrationInfo) return { verified: false as const, reason: "verification-failed" as const };
  const credential = verification.registrationInfo.credential;
  await db.update(ownerWebauthnChallenges).set({ consumedAt: management.now }).where(eq(ownerWebauthnChallenges.id, challenge.id));
  await db.insert(ownerSecurityFactors).values({
    ownerOpenId: input.ownerOpenId,
    factorType: input.factorType,
    state: "active",
    label: input.factorType === "hardware_key" ? "Chave física WebAuthn" : "Dispositivo vinculado WebAuthn",
    credentialId: credential.id,
    publicKey: Buffer.from(credential.publicKey).toString("base64url"),
    signatureCounter: credential.counter,
    verifiedAt: management.now,
  }).onDuplicateKeyUpdate({ set: { state: "active", credentialId: credential.id, publicKey: Buffer.from(credential.publicKey).toString("base64url"), signatureCounter: credential.counter, verifiedAt: management.now, revokedAt: null, updatedAt: management.now } });
  await db.insert(ownerSecurityEvents).values({ ownerOpenId: input.ownerOpenId, action: "factor_bound", factorType: input.factorType, detail: "Fator físico WebAuthn verificado e vinculado." });
  return { verified: true as const };
}

export async function revokeOwnerPhysicalFactor(input: { ownerOpenId: string; factorType: "linked_device" | "hardware_key"; stepUpToken: string }) {
  const db = await getDb();
  if (!db) return { revoked: false as const, reason: "database-unavailable" as const };
  const recovery = await getOwnerRecoveryStatus(input.ownerOpenId);
  const stepUp = await getValidOwnerStepUpSession(input.ownerOpenId, input.stepUpToken);
  const guard = getSensitiveActionGuard({ factors: recovery.factors, lockState: recovery.lockState, hasValidStepUpSession: Boolean(stepUp) });
  const activePhysical = recovery.factors.filter((factor) => physicalFactors.has(factor.factorType) && factor.state === "active");
  if (!guard.allowed || activePhysical.length < 2) {
    const reason = !guard.allowed ? guard.reason : "alternate-physical-factor-required";
    await db.insert(ownerSecurityEvents).values({ ownerOpenId: input.ownerOpenId, action: "factor_binding_blocked", factorType: input.factorType, detail: reason });
    return { revoked: false as const, reason };
  }
  await db.update(ownerSecurityFactors).set({ state: "revoked", revokedAt: new Date() }).where(and(eq(ownerSecurityFactors.ownerOpenId, input.ownerOpenId), eq(ownerSecurityFactors.factorType, input.factorType), eq(ownerSecurityFactors.state, "active")));
  await db.insert(ownerSecurityEvents).values({ ownerOpenId: input.ownerOpenId, action: "factor_revoked", factorType: input.factorType, detail: "Fator físico revogado após sessão reforçada." });
  return { revoked: true as const };
}
