import { and, desc, eq, gt, isNull, isNotNull, lte, or, sql } from "drizzle-orm";
import { createHash, randomUUID } from "node:crypto";
import { drizzle } from "drizzle-orm/mysql2";
import { metaInboxMessages, type InsertMetaInboxMessage } from "../drizzle/schema";
import { AiPilotRun, ContentDraftRecord, ContentPackage, ContentPackageApprovalEvent, ContentPackageAsset, ContentChannelDelivery, ContentOperation, InsertAiPilotRun, InsertContentDraftRecord, InsertInternalInteractiveVideo, InsertLaunchEnrollment, InsertMetaWebhookEvent, InsertShowcaseListing, InsertSubscriptionCheckoutIntent, InsertThreatArtifactRecord, InsertUser, InternalInteractiveVideo, OwnerRecoveryRequest, OwnerSecurityFactor, ShowcaseListing, StressTestEvidenceReceipt, StressTestReport, StressTestSession, SubscriptionCheckoutIntent, ThreatIntelligenceOperation, aiPilotRuns, contentChannelDeliveries, contentDraftJobs, contentDrafts, contentOperations, contentPackageApprovalEvents, contentPackageAssets, contentPackages, editorialExecutionJobs, editorialScenarioBriefs, internalInteractiveVideos, launchEnrollments, launchPromotionClaims, mercadoLivreNotifications, mercadoLivreOAuthStates, mercadoPagoEventReceipts, metaWebhookEvents, ownerOfflineRecoveryCodes, ownerRecoveryRequests, ownerSecurityEvents, ownerSecurityFactors, ownerStepUpSessions, restrictedRiskRecords, showcaseListingMetrics, showcaseListings, stressTestEvidenceReceipts, stressTestReports, stressTestSessions, subscriptionCheckoutIntents, threatArtifacts, threatIntelligenceOperations, users } from "../drizzle/schema";
import { CURRENT_CONTRACT_VERSION, LAUNCH_CAMPAIGN_KEY, getFirstCyclePriceCents, getPlanPricing, BillingPlan } from "../shared/billing";
import { buildStressTestVerificationReport, buildStressTestWindow, validateAuthorizedStressTestEvidence, type AuthorizedStressTestEvidence, type StressTestVerificationReport } from "../shared/stressTest";
import { buildSubscriptionIntentDraft } from "../shared/subscriptionIntent";
import { isLaunchPromotionClaimEligible } from "../shared/promotionClaim";
import { canTransitionPayment, type PaymentStatus } from "../shared/payment";
import { ENV } from './_core/env';
import type { AnalystComparison, AnalystVerdict, ThreatArtifact } from "../shared/aiPilot";
import { canTransitionContentPackage, hasValidEditorialApproval, type ContentPackageStatus } from "../shared/contentApproval";
import { getOwnerRecoveryReadiness, getSensitiveActionGuard, type OwnerRecoveryLock } from "../shared/ownerRecovery";
import { generateOfflineRecoveryCodes } from "./ownerOfflineCodes";
import { sanitizeEditorialBrief, type SanitizedEditorialBrief } from "../shared/editorialSanitization";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function createPendingLaunchEnrollment(input: { externalPaymentId: string; plan: BillingPlan; provider?: string; contractVersion: string; contractAcceptedAt: Date }): Promise<InsertLaunchEnrollment | null> {
  if (!input.externalPaymentId) throw new Error("externalPaymentId is required");
  if (input.contractVersion !== CURRENT_CONTRACT_VERSION) throw new Error("contractVersion is not current");
  if (!(input.contractAcceptedAt instanceof Date) || Number.isNaN(input.contractAcceptedAt.getTime())) throw new Error("contractAcceptedAt is required");
  const pricing = getPlanPricing(input.plan);
  const db = await getDb();
  if (!db) return null;

  const enrollment: InsertLaunchEnrollment = {
    campaignKey: LAUNCH_CAMPAIGN_KEY,
    provider: input.provider ?? "mercado_pago",
    externalPaymentId: input.externalPaymentId,
    plan: input.plan,
    paymentStatus: "pending",
    firstMonthPriceCents: pricing.firstMonthPriceCents,
    recurringPriceCents: pricing.recurringPriceCents,
    contractVersion: input.contractVersion,
    contractAcceptedAt: input.contractAcceptedAt,
  };

  await db.insert(launchEnrollments).values(enrollment).onDuplicateKeyUpdate({
    set: { updatedAt: new Date() },
  });
  return enrollment;
}

export async function approveLaunchEnrollment(externalPaymentId: string, approvedAt = new Date()): Promise<boolean | null> {
  if (!externalPaymentId) throw new Error("externalPaymentId is required");
  const db = await getDb();
  if (!db) return null;

  const result = await db.update(launchEnrollments)
    .set({ paymentStatus: "approved", approvedAt, enrolledAt: approvedAt, updatedAt: new Date() })
    .where(and(eq(launchEnrollments.externalPaymentId, externalPaymentId), eq(launchEnrollments.paymentStatus, "pending")));
  return Number(result[0]?.affectedRows ?? 0) > 0;
}

/**
 * Creates an expiring, tenant-bound record before a provider subscription is
 * created. The record alone cannot redirect, charge, or activate a customer.
 */
export async function createSubscriptionCheckoutIntent(input: { tenantKey: string; plan: BillingPlan; now?: Date }): Promise<InsertSubscriptionCheckoutIntent | null> {
  if (!input.tenantKey.trim()) throw new Error("tenantKey is required");
  const db = await getDb();
  if (!db) return null;

  const now = input.now ?? new Date();
  const approved = await db
    .select({ id: launchEnrollments.id })
    .from(launchEnrollments)
    .where(and(eq(launchEnrollments.campaignKey, LAUNCH_CAMPAIGN_KEY), eq(launchEnrollments.paymentStatus, "approved")));
  const draft = buildSubscriptionIntentDraft({
    tenantKey: input.tenantKey,
    externalReference: `ktshield_${randomUUID()}`,
    plan: input.plan,
    confirmedApprovedEnrollments: approved.length,
    now,
  });
  const intent: InsertSubscriptionCheckoutIntent = { ...draft, status: "pending" };
  await db.insert(subscriptionCheckoutIntents).values(intent);
  return intent;
}

/** Only the authenticated tenant that created an intent may read it back. */
export async function getSubscriptionCheckoutIntent(tenantKey: string, externalReference: string) {
  if (!tenantKey.trim() || !externalReference.trim()) return null;
  const db = await getDb();
  if (!db) return null;
  const [intent] = await db.select()
    .from(subscriptionCheckoutIntents)
    .where(and(
      eq(subscriptionCheckoutIntents.tenantKey, tenantKey),
      eq(subscriptionCheckoutIntents.externalReference, externalReference),
    ))
    .limit(1);
  return intent ?? null;
}

/** Attaches one Mercado Pago preapproval to its owner-bound intent exactly once. */
export async function attachMercadoPagoPreapprovalToIntent(input: {
  tenantKey: string;
  externalReference: string;
  preapprovalId: string;
  checkoutUrl: string;
  now?: Date;
}) {
  if (!input.preapprovalId || !input.checkoutUrl.startsWith("https://")) throw new Error("Mercado Pago preapproval data is invalid");
  const db = await getDb();
  if (!db) return null;
  const now = input.now ?? new Date();
  const [intent] = await db.select().from(subscriptionCheckoutIntents).where(and(
    eq(subscriptionCheckoutIntents.tenantKey, input.tenantKey),
    eq(subscriptionCheckoutIntents.externalReference, input.externalReference),
  )).limit(1);
  if (!intent || intent.expiresAt <= now) return null;
  if (intent.providerPreapprovalId || intent.providerCheckoutUrl) return intent;
  const result = await db.update(subscriptionCheckoutIntents).set({
    status: "submitted",
    providerPreapprovalId: input.preapprovalId,
    providerCheckoutUrl: input.checkoutUrl,
    updatedAt: now,
  }).where(and(
    eq(subscriptionCheckoutIntents.id, intent.id),
    eq(subscriptionCheckoutIntents.status, "pending"),
  ));
  if (Number(result[0]?.affectedRows ?? 0) === 0) return getSubscriptionCheckoutIntent(input.tenantKey, input.externalReference);
  return getSubscriptionCheckoutIntent(input.tenantKey, input.externalReference);
}

/**
 * Inserts one immutable claim per externally approved payment. Database
 * uniqueness makes concurrent webhook deliveries converge to the same claim.
 */
export async function claimLaunchPromotion(input: { externalPaymentId: string; externalReference: string }) {
  if (!input.externalPaymentId.trim() || !input.externalReference.trim()) throw new Error("promotion claim is incomplete");
  const db = await getDb();
  if (!db) return null;
  try {
    const result = await db.insert(launchPromotionClaims).values({
      campaignKey: LAUNCH_CAMPAIGN_KEY,
      externalPaymentId: input.externalPaymentId,
      externalReference: input.externalReference,
    });
    const insertedId = Number(result[0]?.insertId ?? 0);
    if (!insertedId) throw new Error("promotion claim insert did not return an id");
    return { id: insertedId, launchEligible: isLaunchPromotionClaimEligible(insertedId), duplicate: false };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!/duplicate|unique/i.test(message)) throw error;
    const [existing] = await db.select().from(launchPromotionClaims)
      .where(eq(launchPromotionClaims.externalPaymentId, input.externalPaymentId)).limit(1);
    if (!existing || existing.externalReference !== input.externalReference) {
      throw new Error("promotion claim conflicts with an existing external reference");
    }
    return { id: existing.id, launchEligible: isLaunchPromotionClaimEligible(existing.id), duplicate: true };
  }
}

/** Persists only the server-side data copied from a previously accepted intent. */
export async function createPendingLaunchEnrollmentFromIntent(input: {
  externalPaymentId: string;
  intent: SubscriptionCheckoutIntent;
  launchEligible: boolean;
  provider?: string;
}): Promise<InsertLaunchEnrollment | null> {
  if (!input.externalPaymentId.trim()) throw new Error("externalPaymentId is required");
  const db = await getDb();
  if (!db) return null;
  const enrollment: InsertLaunchEnrollment = {
    campaignKey: LAUNCH_CAMPAIGN_KEY,
    provider: input.provider ?? "mercado_pago",
    externalPaymentId: input.externalPaymentId,
    plan: input.intent.plan,
    paymentStatus: "pending",
    firstMonthPriceCents: getFirstCyclePriceCents(input.intent.plan, input.launchEligible),
    recurringPriceCents: input.intent.recurringPriceCents,
    contractVersion: input.intent.contractVersion,
    contractAcceptedAt: input.intent.contractAcceptedAt,
  };
  await db.insert(launchEnrollments).values(enrollment).onDuplicateKeyUpdate({ set: { updatedAt: new Date() } });
  return enrollment;
}

export async function correlateApprovedMercadoPagoPayment(input: {
  externalPaymentId: string;
  externalReference: string;
  providerPreapprovalId?: string;
  approvedAt?: Date;
}): Promise<"approved" | "unmatched" | "expired" | "unavailable"> {
  const db = await getDb();
  if (!db) return "unavailable";
  const now = input.approvedAt ?? new Date();
  const [intent] = await db.select().from(subscriptionCheckoutIntents)
    .where(eq(subscriptionCheckoutIntents.externalReference, input.externalReference))
    .limit(1);
  if (!intent) return "unmatched";
  if (intent.expiresAt.getTime() <= now.getTime()) {
    await db.update(subscriptionCheckoutIntents)
      .set({ status: "expired", updatedAt: now })
      .where(and(eq(subscriptionCheckoutIntents.id, intent.id), eq(subscriptionCheckoutIntents.status, "pending")));
    return "expired";
  }
  if (intent.status !== "pending" && intent.status !== "submitted" && intent.status !== "linked") return "unmatched";

  const claim = await claimLaunchPromotion({
    externalPaymentId: input.externalPaymentId,
    externalReference: input.externalReference,
  });
  if (!claim) return "unavailable";
  const enrollment = await createPendingLaunchEnrollmentFromIntent({
    externalPaymentId: input.externalPaymentId,
    intent,
    launchEligible: claim.launchEligible,
  });
  if (!enrollment) return "unavailable";
  await db.update(subscriptionCheckoutIntents)
    .set({
      status: "linked",
      ...(input.providerPreapprovalId ? { providerPreapprovalId: input.providerPreapprovalId } : {}),
      updatedAt: now,
    })
    .where(eq(subscriptionCheckoutIntents.id, intent.id));
  await approveLaunchEnrollment(input.externalPaymentId, now);
  return "approved";
}

/** Applies only an allowed terminal or approved transition to an existing enrollment. */
export async function transitionLaunchEnrollmentPaymentStatus(input: { externalPaymentId: string; status: PaymentStatus; at?: Date }): Promise<boolean | null> {
  const db = await getDb();
  if (!db) return null;
  const [current] = await db.select().from(launchEnrollments)
    .where(eq(launchEnrollments.externalPaymentId, input.externalPaymentId)).limit(1);
  if (!current || !canTransitionPayment(current.paymentStatus, input.status)) return false;
  const at = input.at ?? new Date();
  const result = await db.update(launchEnrollments).set({
    paymentStatus: input.status,
    approvedAt: input.status === "approved" ? at : current.approvedAt,
    enrolledAt: input.status === "approved" ? at : current.enrolledAt,
    updatedAt: at,
  }).where(and(
    eq(launchEnrollments.id, current.id),
    eq(launchEnrollments.paymentStatus, current.paymentStatus),
  ));
  return Number(result[0]?.affectedRows ?? 0) > 0;
}

export async function getStressTestForTenant(tenantKey: string, now = new Date()): Promise<StressTestSession | null> {
  if (!tenantKey) throw new Error("tenantKey is required");
  const db = await getDb();
  if (!db) return null;
  const [session] = await db.select().from(stressTestSessions).where(eq(stressTestSessions.tenantKey, tenantKey)).limit(1);
  if (!session) return null;

  if (session.status === "active" && session.expiresAt.getTime() <= now.getTime()) {
    await db.update(stressTestSessions)
      .set({ status: "expired", updatedAt: now })
      .where(and(eq(stressTestSessions.id, session.id), eq(stressTestSessions.status, "active")));
    return { ...session, status: "expired", updatedAt: now };
  }
  return session;
}

function decodeReportField(value: string | null, fallback: string[]) {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) && parsed.every((item) => typeof item === "string") ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function fromStoredStressTestReport(row: StressTestReport, fallback: StressTestVerificationReport): StressTestVerificationReport {
  return {
    state: row.state,
    outcome: row.outcome,
    scopeObserved: decodeReportField(row.scopeObservedJson, fallback.scopeObserved),
    evidenceProcessed: decodeReportField(row.evidenceProcessedJson, fallback.evidenceProcessed),
    findings: decodeReportField(row.findingsJson, fallback.findings),
    uncertainties: decodeReportField(row.uncertaintiesJson, fallback.uncertainties),
    recommendations: decodeReportField(row.recommendationsJson, fallback.recommendations),
    generatedAt: row.generatedAt,
  };
}

function toAuthorizedStressTestEvidence(receipt: StressTestEvidenceReceipt): AuthorizedStressTestEvidence {
  return {
    source: receipt.source,
    kind: receipt.kind,
    status: receipt.status,
    observedAt: receipt.observedAt,
  };
}

async function listAuthorizedStressTestEvidence(session: StressTestSession): Promise<AuthorizedStressTestEvidence[]> {
  const db = await getDb();
  if (!db) return [];
  const receipts = await db.select().from(stressTestEvidenceReceipts)
    .where(and(eq(stressTestEvidenceReceipts.sessionId, session.id), eq(stressTestEvidenceReceipts.tenantKey, session.tenantKey)))
    .orderBy(desc(stressTestEvidenceReceipts.observedAt));
  return receipts.map(toAuthorizedStressTestEvidence);
}

async function ensureStressTestVerificationReport(session: StressTestSession, now: Date) {
  const db = await getDb();
  if (!db) return null;
  const evidence = await listAuthorizedStressTestEvidence(session);
  const fallback = buildStressTestVerificationReport(session, evidence, now);
  const [existing] = await db.select().from(stressTestReports).where(eq(stressTestReports.sessionId, session.id)).limit(1);
  if (existing?.state === "available") return fromStoredStressTestReport(existing, fallback);

  const values = {
    tenantKey: session.tenantKey,
    state: fallback.state,
    outcome: fallback.outcome,
    scopeObservedJson: JSON.stringify(fallback.scopeObserved),
    evidenceProcessedJson: JSON.stringify(fallback.evidenceProcessed),
    findingsJson: JSON.stringify(fallback.findings),
    uncertaintiesJson: JSON.stringify(fallback.uncertainties),
    recommendationsJson: JSON.stringify(fallback.recommendations),
    generatedAt: fallback.generatedAt,
    updatedAt: now,
  };
  await db.insert(stressTestReports).values({ sessionId: session.id, ...values })
    .onDuplicateKeyUpdate({ set: values });
  return fallback;
}

export async function getStressTestVerificationForTenant(tenantKey: string, now = new Date()): Promise<StressTestVerificationReport | null> {
  const session = await getStressTestForTenant(tenantKey, now);
  if (!session) return null;
  return ensureStressTestVerificationReport(session, now);
}

/**
 * Internal-only insertion point for a future, explicitly authorized connector.
 * The router intentionally does not expose this helper: a customer cannot post
 * arbitrary payloads, identifiers, transactions or messages into a test report.
 */
export async function recordAuthorizedStressTestEvidenceForTenant(tenantKey: string, evidence: AuthorizedStressTestEvidence, now = new Date()) {
  if (!tenantKey) throw new Error("tenantKey is required");
  const validation = validateAuthorizedStressTestEvidence(evidence);
  if (!validation.valid) throw new Error(`stress test evidence rejected: ${validation.reason}`);

  const session = await getStressTestForTenant(tenantKey, now);
  if (!session || session.status !== "active") throw new Error("an active stress test session is required");
  if (evidence.observedAt.getTime() < session.startsAt.getTime() || evidence.observedAt.getTime() > now.getTime()) {
    throw new Error("stress test evidence must be observed during the active session");
  }

  const db = await getDb();
  if (!db) return null;
  const fingerprint = createHash("sha256")
    .update([tenantKey, session.id, evidence.source, evidence.kind, evidence.status, evidence.observedAt.toISOString()].join("|"))
    .digest("hex");
  await db.insert(stressTestEvidenceReceipts).values({
    sessionId: session.id,
    tenantKey,
    source: evidence.source,
    kind: evidence.kind,
    status: evidence.status,
    observedAt: evidence.observedAt,
    fingerprint,
  }).onDuplicateKeyUpdate({ set: { fingerprint } });
  return { sessionId: session.id, fingerprint };
}

/** Each authenticated tenant receives at most one free two-hour evaluation. */
export async function startStressTestForTenant(tenantKey: string, now = new Date()): Promise<StressTestSession | null> {
  if (!tenantKey) throw new Error("tenantKey is required");
  const existing = await getStressTestForTenant(tenantKey, now);
  if (existing) return existing;
  const db = await getDb();
  if (!db) return null;
  const window = buildStressTestWindow(now);
  try {
    await db.insert(stressTestSessions).values({
      tenantKey,
      experiencePlan: "Advanced",
      status: window.status,
      startsAt: window.startsAt,
      expiresAt: window.expiresAt,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!/duplicate|unique/i.test(message)) throw error;
  }
  const session = await getStressTestForTenant(tenantKey, now);
  if (session) await ensureStressTestVerificationReport(session, now);
  return session;
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export type MetaInboxStatus = "new" | "in_review" | "answered" | "archived" | "ignored";

export async function reserveMetaWebhookEvent(event: InsertMetaWebhookEvent, inboxMessages: InsertMetaInboxMessage[] = []): Promise<boolean | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    await db.transaction(async (tx) => {
      await tx.insert(metaWebhookEvents).values(event);
      if (inboxMessages.length > 0) {
        await tx.insert(metaInboxMessages).values(inboxMessages);
      }
    });
    return true;
  } catch (error) {
    // Unique delivery and message keys make webhook retries safe.
    const message = error instanceof Error ? error.message : String(error);
    if (/duplicate|unique/i.test(message)) return false;
    throw error;
  }
}

export async function listMetaInboxMessagesForAdmin() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(metaInboxMessages).orderBy(desc(metaInboxMessages.receivedAt)).limit(100);
}

export async function updateMetaInboxMessageStatus(input: { id: number; status: MetaInboxStatus; handledBy: string }) {
  const db = await getDb();
  if (!db) return undefined;

  const handled = input.status !== "new";
  await db.update(metaInboxMessages).set({
    status: input.status,
    handledAt: handled ? new Date() : null,
    handledBy: handled ? input.handledBy : null,
  }).where(eq(metaInboxMessages.id, input.id));

  const result = await db.select().from(metaInboxMessages).where(eq(metaInboxMessages.id, input.id)).limit(1);
  return result[0];
}

/** Stores only dedupe metadata for an authenticated Mercado Pago delivery. */
export async function reserveMercadoPagoEventReceipt(input: { dedupeKey: string; externalPaymentId: string; topic: string; eventStatus: string; receivedAt: Date }): Promise<boolean | null> {
  if (!input.dedupeKey || !input.externalPaymentId || !input.topic || !input.eventStatus || !(input.receivedAt instanceof Date) || Number.isNaN(input.receivedAt.getTime())) {
    throw new Error("Mercado Pago event receipt is incomplete");
  }
  const db = await getDb();
  if (!db) return null;
  try {
    await db.insert(mercadoPagoEventReceipts).values(input);
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/duplicate|unique/i.test(message)) return false;
    throw error;
  }
}

function hashMercadoLivreOAuthState(state: string) {
  return createHash("sha256").update(state).digest("hex");
}

/** Stores a one-way state digest only; observation mode never persists OAuth tokens. */
export async function createMercadoLivreOAuthState(input: { state: string; redirectUri: string; expiresAt: Date }): Promise<boolean | null> {
  if (!input.state || !input.redirectUri || !(input.expiresAt instanceof Date) || Number.isNaN(input.expiresAt.getTime())) {
    throw new Error("Mercado Livre OAuth state is incomplete");
  }
  const db = await getDb();
  if (!db) return null;
  try {
    await db.insert(mercadoLivreOAuthStates).values({
      stateHash: hashMercadoLivreOAuthState(input.state),
      redirectUri: input.redirectUri,
      expiresAt: input.expiresAt,
    });
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/duplicate|unique/i.test(message)) return false;
    throw error;
  }
}

/** Atomically consumes a valid state once; callers must still keep token exchange disabled until approved. */
export async function consumeMercadoLivreOAuthState(state: string, consumedAt = new Date()): Promise<boolean | null> {
  if (!state) return false;
  const db = await getDb();
  if (!db) return null;
  const result = await db.update(mercadoLivreOAuthStates)
    .set({ consumedAt })
    .where(and(
      eq(mercadoLivreOAuthStates.stateHash, hashMercadoLivreOAuthState(state)),
      isNull(mercadoLivreOAuthStates.consumedAt),
      gt(mercadoLivreOAuthStates.expiresAt, consumedAt),
    ));
  return Number(result[0]?.affectedRows ?? 0) > 0;
}

/** Stores only notification metadata and a dedupe key, not order or buyer payloads. */
export async function reserveMercadoLivreNotification(input: { dedupeKey: string; topic: string; resource?: string; sellerId?: string; applicationId?: string; receivedAt: Date }): Promise<boolean | null> {
  if (!input.dedupeKey || !input.topic || !(input.receivedAt instanceof Date) || Number.isNaN(input.receivedAt.getTime())) {
    throw new Error("Mercado Livre notification is incomplete");
  }
  const db = await getDb();
  if (!db) return null;
  try {
    await db.insert(mercadoLivreNotifications).values(input);
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/duplicate|unique/i.test(message)) return false;
    throw error;
  }
}

export function isPubliclyVisibleShowcaseListing(listing: ShowcaseListing, now = new Date()) {
  return listing.status === "published"
    && Boolean(listing.consentVersion && listing.consentedAt && listing.approvedAt)
    && (!listing.startsAt || listing.startsAt <= now)
    && (!listing.expiresAt || listing.expiresAt > now);
}

export function toPublicShowcaseListing(listing: ShowcaseListing) {
  return {
    id: listing.id,
    sellerDisplayName: listing.sellerDisplayName,
    productTitle: listing.productTitle,
    productDescription: listing.productDescription,
    category: listing.category,
    imageUrl: listing.imageUrl,
    officialUrl: listing.officialUrl,
    startsAt: listing.startsAt,
    expiresAt: listing.expiresAt,
  };
}

export async function recordShowcaseMetric(
  listingId: number,
  kind: "view" | "click",
  overrides?: { db?: unknown; published?: Array<{ id: number }>; now?: Date },
) {
  const db = (overrides?.db ?? await getDb()) as Awaited<ReturnType<typeof getDb>>;
  if (!db) return false;

  const published = overrides?.published ?? await listPublishedShowcaseListings();
  if (!published.some((listing) => listing.id === listingId)) return false;

  const dayKey = (overrides?.now ?? new Date()).toISOString().slice(0, 10);
  const values = kind === "view"
    ? { listingId, dayKey, viewCount: 1 }
    : { listingId, dayKey, clickCount: 1 };
  const updates = kind === "view"
    ? { viewCount: sql`${showcaseListingMetrics.viewCount} + 1`, updatedAt: new Date() }
    : { clickCount: sql`${showcaseListingMetrics.clickCount} + 1`, updatedAt: new Date() };

  await db.insert(showcaseListingMetrics).values(values).onDuplicateKeyUpdate({ set: updates });
  return true;
}

export async function listShowcaseMetricsForAdmin() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(showcaseListingMetrics).orderBy(showcaseListingMetrics.dayKey);
}

export async function listShowcaseListingsForAdmin() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(showcaseListings).orderBy(showcaseListings.createdAt);
}

export async function requestShowcaseListing(listing: Omit<InsertShowcaseListing, "status">) {
  const db = await getDb();
  if (!db) return null;

  const values: InsertShowcaseListing = {
    ...listing,
    status: "pending",
  };
  const result = await db.insert(showcaseListings).values(values);
  return result;
}

export async function approveShowcaseListing(id: number, imageUrl?: string) {
  const db = await getDb();
  if (!db) return false;

  await db
    .update(showcaseListings)
    .set({
      status: "approved",
      approvedAt: new Date(),
      ...(imageUrl ? { imageUrl } : {}),
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(showcaseListings.id, id),
        isNotNull(showcaseListings.consentVersion),
        isNotNull(showcaseListings.consentedAt),
      ),
    );
  return true;
}

export async function publishShowcaseListing(id: number) {
  const db = await getDb();
  if (!db) return false;

  await db
    .update(showcaseListings)
    .set({ status: "published", updatedAt: new Date() })
    .where(
      and(
        eq(showcaseListings.id, id),
        isNotNull(showcaseListings.consentVersion),
        isNotNull(showcaseListings.consentedAt),
        isNotNull(showcaseListings.approvedAt),
      ),
    );
  return true;
}

export async function removeShowcaseListing(id: number) {
  const db = await getDb();
  if (!db) return false;

  await db
    .update(showcaseListings)
    .set({ status: "rejected", updatedAt: new Date() })
    .where(eq(showcaseListings.id, id));
  return true;
}

export async function pauseShowcaseListing(id: number) {
  const db = await getDb();
  if (!db) return false;

  await db
    .update(showcaseListings)
    .set({ status: "paused", updatedAt: new Date() })
    .where(eq(showcaseListings.id, id));
  return true;
}

export async function getAdminSubscriptionSummary(campaignKey = "launch-100-2026", overrides?: { db?: unknown }) {
  const db = (overrides?.db ?? await getDb()) as Awaited<ReturnType<typeof getDb>>;
  if (!db) return { campaignKey, source: "database-unavailable" as const, byPlan: { Standard: 0, Professional: 0, Advanced: 0 }, byMonth: [] };

  const rows = await db
    .select({ plan: launchEnrollments.plan, approvedAt: launchEnrollments.approvedAt })
    .from(launchEnrollments)
    .where(and(eq(launchEnrollments.campaignKey, campaignKey), eq(launchEnrollments.paymentStatus, "approved")));

  const byPlan = { Standard: 0, Professional: 0, Advanced: 0 };
  const monthly = new Map<string, number>();
  for (const row of rows) {
    byPlan[row.plan] += 1;
    if (row.approvedAt) {
      const month = row.approvedAt.toISOString().slice(0, 7);
      monthly.set(month, (monthly.get(month) ?? 0) + 1);
    }
  }

  return {
    campaignKey,
    source: "database" as const,
    byPlan,
    byMonth: Array.from(monthly.entries()).sort(([left], [right]) => left.localeCompare(right)).map(([month, confirmedCount]) => ({ month, confirmedCount })),
  };
}

export async function persistPilotRun(input: { eventId: string; minimizedInput: Record<string, unknown>; deterministic: AnalystVerdict; llm: AnalystVerdict; comparison: AnalystComparison }): Promise<AiPilotRun | null> {
  const db = await getDb();
  if (!db) return null;
  const inputHash = createHash("sha256").update(JSON.stringify(input.minimizedInput)).digest("hex");
  const row: InsertAiPilotRun = {
    eventId: input.eventId,
    inputHash,
    deterministicJson: JSON.stringify(input.deterministic),
    llmJson: JSON.stringify(input.llm),
    comparisonJson: JSON.stringify(input.comparison),
    mode: "non_financial_pilot",
  };
  const result = await db.insert(aiPilotRuns).values(row);
  const id = Number(result[0]?.insertId ?? 0);
  if (!id) return null;
  const [saved] = await db.select().from(aiPilotRuns).where(eq(aiPilotRuns.id, id)).limit(1);
  return saved ?? null;
}

export async function upsertThreatArtifact(artifact: ThreatArtifact): Promise<InsertThreatArtifactRecord | null> {
  const db = await getDb();
  if (!db) return null;
  const row: InsertThreatArtifactRecord = {
    source: artifact.source,
    sourceUrl: artifact.sourceUrl,
    title: artifact.title,
    summary: artifact.summary,
    publishedAt: artifact.publishedAt ? new Date(artifact.publishedAt) : null,
    category: artifact.category,
    fingerprint: artifact.fingerprint,
    status: "candidate",
  };
  await db.insert(threatArtifacts).values(row).onDuplicateKeyUpdate({ set: { updatedAt: new Date() } });
  const [saved] = await db.select().from(threatArtifacts).where(eq(threatArtifacts.fingerprint, artifact.fingerprint)).limit(1);
  return saved ?? null;
}

export async function listThreatArtifactsForAdmin() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(threatArtifacts).orderBy(threatArtifacts.collectedAt);
}

export type ThreatIntelligenceRunSummary = {
  collected: number;
  analyzed: number;
  failed: number;
};

export async function upsertThreatIntelligenceOperation(input: {
  operationKey: string;
  scheduleCronTaskUid?: string | null;
  enabled?: boolean;
}): Promise<ThreatIntelligenceOperation | null> {
  const db = await getDb();
  if (!db) return null;

  const values = {
    scheduleCronTaskUid: input.scheduleCronTaskUid ?? null,
    enabled: input.enabled ?? false,
    updatedAt: new Date(),
  };
  await db.insert(threatIntelligenceOperations).values({
    operationKey: input.operationKey,
    ...values,
  }).onDuplicateKeyUpdate({ set: values });

  const [saved] = await db.select()
    .from(threatIntelligenceOperations)
    .where(eq(threatIntelligenceOperations.operationKey, input.operationKey))
    .limit(1);
  return saved ?? null;
}

export async function getThreatIntelligenceOperation(operationKey: string): Promise<ThreatIntelligenceOperation | null> {
  const db = await getDb();
  if (!db) return null;
  const [operation] = await db.select()
    .from(threatIntelligenceOperations)
    .where(eq(threatIntelligenceOperations.operationKey, operationKey))
    .limit(1);
  return operation ?? null;
}

export async function getThreatIntelligenceOperationByTaskUid(taskUid: string): Promise<ThreatIntelligenceOperation | null> {
  const db = await getDb();
  if (!db) return null;
  const [operation] = await db.select()
    .from(threatIntelligenceOperations)
    .where(eq(threatIntelligenceOperations.scheduleCronTaskUid, taskUid))
    .limit(1);
  return operation ?? null;
}

export async function updateThreatIntelligenceOperationRun(operationKey: string, result: ThreatIntelligenceRunSummary): Promise<ThreatIntelligenceOperation | null> {
  const db = await getDb();
  if (!db) return null;

  await db.update(threatIntelligenceOperations)
    .set({
      lastRunAt: new Date(),
      lastCollectedCount: result.collected,
      lastAnalyzedCount: result.analyzed,
      lastFailedCount: result.failed,
      updatedAt: new Date(),
    })
    .where(eq(threatIntelligenceOperations.operationKey, operationKey));
  return getThreatIntelligenceOperation(operationKey);
}

export async function curateThreatArtifact(id: number, status: "curated" | "archived") {
  const db = await getDb();
  if (!db) return false;
  const result = await db.update(threatArtifacts)
    .set({ status, updatedAt: new Date() })
    .where(eq(threatArtifacts.id, id));
  return Number(result[0]?.affectedRows ?? 0) > 0;
}

export async function createContentDraftJob(input: { ownerOpenId: string; name: string; scheduleCronTaskUid: string }) {
  const db = await getDb();
  if (!db) return null;
  await db.insert(contentDraftJobs).values({ ...input, enabled: true }).onDuplicateKeyUpdate({ set: { scheduleCronTaskUid: input.scheduleCronTaskUid, enabled: true, updatedAt: new Date() } });
  const [saved] = await db.select().from(contentDraftJobs).where(eq(contentDraftJobs.name, input.name)).limit(1);
  return saved ?? null;
}

export async function getContentDraftJobByTaskUid(taskUid: string) {
  const db = await getDb();
  if (!db || !taskUid) return null;
  const [job] = await db.select().from(contentDraftJobs).where(eq(contentDraftJobs.scheduleCronTaskUid, taskUid)).limit(1);
  return job ?? null;
}

export async function markContentDraftJobRun(id: number, runAt = new Date()) {
  const db = await getDb();
  if (!db) return false;
  const result = await db.update(contentDraftJobs).set({ lastRunAt: runAt, updatedAt: runAt }).where(eq(contentDraftJobs.id, id));
  return Number(result[0]?.affectedRows ?? 0) > 0;
}

export async function createContentDraft(input: Omit<InsertContentDraftRecord, "requiresHumanApproval" | "canPublishAutomatically" | "status">): Promise<ContentDraftRecord | null> {
  const db = await getDb();
  if (!db) return null;
  const row: InsertContentDraftRecord = {
    ...input,
    status: "draft",
    requiresHumanApproval: true,
    canPublishAutomatically: false,
  };
  await db.insert(contentDrafts).values(row).onDuplicateKeyUpdate({ set: { updatedAt: new Date() } });
  const [saved] = await db.select().from(contentDrafts).where(eq(contentDrafts.draftId, input.draftId)).limit(1);
  return saved ?? null;
}

export async function listContentDraftsForAdmin() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(contentDrafts).orderBy(contentDrafts.createdAt);
}

export async function updateContentDraftStatus(id: number, status: "draft" | "ready_for_review" | "approved") {
  const db = await getDb();
  if (!db) return false;
  const result = await db.update(contentDrafts).set({ status, updatedAt: new Date() }).where(eq(contentDrafts.id, id));
  return Number(result[0]?.affectedRows ?? 0) > 0;
}

export type ContentPackageAssetInput = {
  assetType: "image" | "video";
  position: number;
  storageUrl: string;
  altText: string;
  hasNarration: boolean;
  isInteractiveEducational: boolean;
};

export type ContentChannelDeliveryInput = {
  channel: "instagram" | "facebook" | "tiktok" | "kwai" | "other";
};

export type ContentPackageInput = {
  packageKey: string;
  slot: "morning" | "midday" | "evening" | "night";
  scheduledFor: Date;
  title: string;
  caption: string;
  createdBy: string;
  assets: ContentPackageAssetInput[];
  channels: ContentChannelDeliveryInput[];
};

export async function createContentPackage(input: ContentPackageInput): Promise<ContentPackage | null> {
  const db = await getDb();
  if (!db) return null;

  await db.insert(contentPackages).values({
    packageKey: input.packageKey,
    slot: input.slot,
    scheduledFor: input.scheduledFor,
    title: input.title,
    caption: input.caption,
    status: "ready_for_review",
    createdBy: input.createdBy,
  }).onDuplicateKeyUpdate({
    set: {
      slot: input.slot,
      scheduledFor: input.scheduledFor,
      title: input.title,
      caption: input.caption,
      status: "ready_for_review",
      approvedBy: null,
      approvedAt: null,
      approvalTokenHash: null,
      approvalExpiresAt: null,
      rejectedBy: null,
      rejectedAt: null,
      rejectionReason: null,
      updatedAt: new Date(),
    },
  });

  const [saved] = await db.select().from(contentPackages).where(eq(contentPackages.packageKey, input.packageKey)).limit(1);
  if (!saved) return null;

  for (const asset of input.assets) {
    await db.insert(contentPackageAssets).values({
      packageId: saved.id,
      assetType: asset.assetType,
      position: asset.position,
      storageUrl: asset.storageUrl,
      altText: asset.altText,
      hasNarration: asset.hasNarration,
      isInteractiveEducational: asset.isInteractiveEducational,
      status: "ready",
    }).onDuplicateKeyUpdate({
      set: { storageUrl: asset.storageUrl, altText: asset.altText, hasNarration: asset.hasNarration, isInteractiveEducational: asset.isInteractiveEducational, status: "ready", updatedAt: new Date() },
    });
  }

  for (const delivery of input.channels) {
    await db.insert(contentChannelDeliveries).values({ packageId: saved.id, channel: delivery.channel, status: "pending" })
      .onDuplicateKeyUpdate({ set: { status: "pending", detail: null, attemptedAt: null, updatedAt: new Date() } });
  }

  await db.insert(contentPackageApprovalEvents).values({
    packageId: saved.id,
    action: "submitted",
    actorOpenId: input.createdBy,
    detail: "Pacote completo encaminhado para aprovação do proprietário.",
  });

  return saved;
}

export async function listContentHubForAdmin(): Promise<{
  operation: ContentOperation | null;
  packages: ContentPackage[];
  assets: ContentPackageAsset[];
  deliveries: ContentChannelDelivery[];
  approvalEvents: ContentPackageApprovalEvent[];
}> {
  const db = await getDb();
  if (!db) return { operation: null, packages: [], assets: [], deliveries: [], approvalEvents: [] };
  const [operation] = await db.select().from(contentOperations).where(eq(contentOperations.operationKey, "kingstech-multichannel-2026")).limit(1);
  const [packages, assets, deliveries, approvalEvents] = await Promise.all([
    db.select().from(contentPackages).orderBy(desc(contentPackages.scheduledFor)),
    db.select().from(contentPackageAssets).orderBy(contentPackageAssets.packageId, contentPackageAssets.assetType, contentPackageAssets.position),
    db.select().from(contentChannelDeliveries).orderBy(desc(contentChannelDeliveries.updatedAt)),
    db.select().from(contentPackageApprovalEvents).orderBy(desc(contentPackageApprovalEvents.createdAt)),
  ]);
  return { operation: operation ?? null, packages, assets, deliveries, approvalEvents };
}

export type InternalInteractiveVideoInput = Pick<InsertInternalInteractiveVideo, "videoKey" | "title" | "description" | "storageUrl" | "durationSeconds" | "hasNarration" | "isInteractiveEducational" | "createdBy">;

export async function listInternalInteractiveVideos(): Promise<InternalInteractiveVideo[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(internalInteractiveVideos).orderBy(desc(internalInteractiveVideos.updatedAt));
}

export async function createInternalInteractiveVideo(input: InternalInteractiveVideoInput): Promise<InternalInteractiveVideo | null> {
  const db = await getDb();
  if (!db) return null;
  await db.insert(internalInteractiveVideos).values({ ...input, status: "internal_draft" }).onDuplicateKeyUpdate({
    set: { title: input.title, description: input.description, storageUrl: input.storageUrl, durationSeconds: input.durationSeconds, hasNarration: input.hasNarration, isInteractiveEducational: input.isInteractiveEducational, status: "internal_draft", updatedAt: new Date() },
  });
  const [saved] = await db.select().from(internalInteractiveVideos).where(eq(internalInteractiveVideos.videoKey, input.videoKey)).limit(1);
  return saved ?? null;
}

export async function updateInternalInteractiveVideoStatus(input: { id: number; status: "internal_draft" | "needs_revision" | "archived" }): Promise<InternalInteractiveVideo | null> {
  const db = await getDb();
  if (!db) return null;
  await db.update(internalInteractiveVideos).set({ status: input.status, updatedAt: new Date() }).where(eq(internalInteractiveVideos.id, input.id));
  const [saved] = await db.select().from(internalInteractiveVideos).where(eq(internalInteractiveVideos.id, input.id)).limit(1);
  return saved ?? null;
}

export async function upsertContentOperation(input: Pick<ContentOperation, "timezone" | "scheduleDescription" | "imagesPerPackage" | "videoRequiredEveryWindow" | "automaticPublicationAuthorized" | "enabled">) {
  const db = await getDb();
  if (!db) return null;
  await db.insert(contentOperations).values({ operationKey: "kingstech-multichannel-2026", ...input }).onDuplicateKeyUpdate({ set: { ...input, updatedAt: new Date() } });
  const [saved] = await db.select().from(contentOperations).where(eq(contentOperations.operationKey, "kingstech-multichannel-2026")).limit(1);
  return saved ?? null;
}

export type ContentWindowSlot = "morning" | "midday" | "evening" | "night";
const scheduledContentChannels = ["instagram", "facebook", "tiktok", "kwai"] as const;

function getSaoPauloDateParts(runAt: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(runAt);
  const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "00";
  return { dateKey: `${value("year")}-${value("month")}-${value("day")}`, hour: Number(value("hour")) };
}

export function getScheduledContentWindow(runAt = new Date()): { slot: ContentWindowSlot; packageKey: string; scheduledFor: Date } {
  const { dateKey, hour } = getSaoPauloDateParts(runAt);
  const slot: ContentWindowSlot = hour === 6 ? "morning" : hour === 12 ? "midday" : hour === 18 ? "evening" : "night";
  return { slot, packageKey: `kingstech-${dateKey}-${slot}`, scheduledFor: runAt };
}

/**
 * Creates an idempotent editorial placeholder for each scheduled window. It
 * never fabricates media or sends a post: a package remains draft until the
 * connected publishing workflow supplies the required real assets.
 */
export async function registerScheduledContentWindow(input: { taskUid: string; runAt?: Date; manual?: boolean }) {
  const db = await getDb();
  if (!db) return { registered: false, skipped: "database-unavailable" as const };

  const [operation] = await db.select().from(contentOperations).where(input.manual
    ? eq(contentOperations.operationKey, "kingstech-multichannel-2026")
    : eq(contentOperations.scheduleCronTaskUid, input.taskUid)).limit(1);
  if (!operation?.enabled) return { registered: false, skipped: "operation-disabled" as const };

  const runAt = input.runAt ?? new Date();
  const window = getScheduledContentWindow(runAt);
  const mediaRequirement = "três imagens e um vídeo curto complementar";
  await db.insert(contentPackages).values({
    packageKey: window.packageKey,
    slot: window.slot,
    scheduledFor: window.scheduledFor,
    title: `Janela ${window.slot} — KingsTech / KT-Shield 2026`,
    caption: `Registro automático da janela editorial. Aguardando ${mediaRequirement} reais e validados antes de qualquer publicação.`,
    status: "draft",
    createdBy: `scheduled:${input.taskUid}`,
  }).onDuplicateKeyUpdate({ set: { updatedAt: sql`${contentPackages.updatedAt}` } });

  const [contentPackage] = await db.select().from(contentPackages)
    .where(eq(contentPackages.packageKey, window.packageKey)).limit(1);
  if (!contentPackage) throw new Error("scheduled content package was not persisted");

  const channelDetails: Record<(typeof scheduledContentChannels)[number], string> = {
    instagram: `Aguardando ${mediaRequirement} reais e validação pelo fluxo conectado do Instagram.`,
    facebook: "Sessão ou integração de publicação automática do Facebook não está confirmada.",
    tiktok: "Publicação orgânica do TikTok não está conectada ou validada.",
    kwai: "Integração de publicação do Kwai não está conectada ou validada.",
  };
  for (const channel of scheduledContentChannels) {
    await db.insert(contentChannelDeliveries).values({
      packageId: contentPackage.id,
      channel,
      status: "blocked",
      detail: channelDetails[channel],
      attemptedAt: runAt,
    }).onDuplicateKeyUpdate({ set: { updatedAt: sql`${contentChannelDeliveries.updatedAt}` } });
  }
  await db.update(contentOperations).set({ lastRunAt: runAt, updatedAt: runAt })
    .where(eq(contentOperations.id, operation.id));
  return { registered: true, packageId: contentPackage.id, packageKey: window.packageKey, slot: window.slot, channels: [...scheduledContentChannels] };
}

export async function completeScheduledContentWindow(input: {
  taskUid: string;
  packageKey: string;
  title: string;
  caption: string;
  assets: Array<{ assetType: "image" | "video"; position: number; storageUrl: string; altText: string }>;
  packageStatus: ContentPackageStatus;
  deliveries: Array<{ channel: "instagram" | "facebook" | "tiktok" | "kwai" | "other"; status: "pending" | "published" | "skipped" | "blocked" | "failed"; externalUrl?: string; detail?: string }>;
}) {
  const db = await getDb();
  if (!db) return { updated: false, skipped: "database-unavailable" as const };
  const [operation] = await db.select().from(contentOperations)
    .where(eq(contentOperations.scheduleCronTaskUid, input.taskUid)).limit(1);
  if (!operation?.enabled) return { updated: false, skipped: "operation-disabled" as const };
  const [contentPackage] = await db.select().from(contentPackages)
    .where(eq(contentPackages.packageKey, input.packageKey)).limit(1);
  if (!contentPackage) return { updated: false, skipped: "package-not-found" as const };

  const now = new Date();
  await db.update(contentPackages).set({
    title: input.title,
    caption: input.caption,
    status: "ready_for_review",
    approvedBy: null,
    approvedAt: null,
    approvalTokenHash: null,
    approvalExpiresAt: null,
    rejectedBy: null,
    rejectedAt: null,
    rejectionReason: null,
    publishedAt: null,
    updatedAt: now,
  }).where(eq(contentPackages.id, contentPackage.id));
  for (const asset of input.assets) {
    await db.insert(contentPackageAssets).values({ packageId: contentPackage.id, ...asset, status: "ready" })
      .onDuplicateKeyUpdate({ set: { storageUrl: asset.storageUrl, altText: asset.altText, status: "ready", updatedAt: now } });
  }
  for (const delivery of input.deliveries) {
    const [existingDelivery] = await db.select().from(contentChannelDeliveries).where(and(
      eq(contentChannelDeliveries.packageId, contentPackage.id),
      eq(contentChannelDeliveries.channel, delivery.channel),
    )).limit(1);
    const values = {
      status: delivery.status,
      externalUrl: delivery.externalUrl ?? null,
      detail: delivery.detail ?? null,
      attemptedAt: now,
      publishedAt: delivery.status === "published" ? now : null,
      updatedAt: now,
    } as const;
    if (existingDelivery) await db.update(contentChannelDeliveries).set(values).where(eq(contentChannelDeliveries.id, existingDelivery.id));
    else await db.insert(contentChannelDeliveries).values({ packageId: contentPackage.id, channel: delivery.channel, ...values });
  }
  await db.insert(contentPackageApprovalEvents).values({
    packageId: contentPackage.id,
    action: "submitted",
    actorOpenId: `scheduled:${input.taskUid}`,
    detail: "Pacote recebido da rotina e bloqueado na fila de aprovação do proprietário.",
  });
  return { updated: true, packageId: contentPackage.id, packageKey: contentPackage.packageKey, deliveryCount: input.deliveries.length };
}

export async function getValidOwnerStepUpSession(ownerOpenId: string, rawToken: string | undefined, now = new Date()) {
  if (!rawToken) return null;
  const db = await getDb();
  if (!db) return null;
  const tokenHash = createHash("sha256").update(rawToken).digest("hex");
  const [session] = await db.select().from(ownerStepUpSessions).where(and(
    eq(ownerStepUpSessions.ownerOpenId, ownerOpenId),
    eq(ownerStepUpSessions.tokenHash, tokenHash),
    gt(ownerStepUpSessions.expiresAt, now),
  )).limit(1);
  return session ?? null;
}

/** Emits plaintext recovery codes only in the immediate owner response; the database receives hashes only. */
export async function generateOwnerOfflineRecoveryCodes(input: { ownerOpenId: string; stepUpToken?: string; count?: number; now?: Date }) {
  const now = input.now ?? new Date();
  const db = await getDb();
  if (!db) return { generated: false as const, reason: "database-unavailable" as const, codes: [] as string[] };
  const recovery = await getOwnerRecoveryStatus(input.ownerOpenId);
  const stepUpSession = await getValidOwnerStepUpSession(input.ownerOpenId, input.stepUpToken, now);
  const guard = getSensitiveActionGuard({ factors: recovery.factors, lockState: recovery.lockState, hasValidStepUpSession: Boolean(stepUpSession) });
  if (!guard.allowed) {
    await db.insert(ownerSecurityEvents).values({
      ownerOpenId: input.ownerOpenId,
      action: "sensitive_action_blocked",
      detail: `Geração de códigos offline bloqueada: ${guard.reason}.`,
    });
    return { generated: false as const, reason: guard.reason, codes: [] as string[] };
  }
  const codes = generateOfflineRecoveryCodes(input.count ?? 10);
  await db.update(ownerOfflineRecoveryCodes).set({ revokedAt: now }).where(and(
    eq(ownerOfflineRecoveryCodes.ownerOpenId, input.ownerOpenId),
    isNull(ownerOfflineRecoveryCodes.revokedAt),
    isNull(ownerOfflineRecoveryCodes.usedAt),
  ));
  await db.insert(ownerOfflineRecoveryCodes).values(codes.map((code) => ({
    ownerOpenId: input.ownerOpenId,
    codeHash: createHash("sha256").update(code).digest("hex"),
    issuedAt: now,
  })));
  await db.insert(ownerSecurityEvents).values({
    ownerOpenId: input.ownerOpenId,
    action: "offline_codes_generated",
    factorType: "offline_codes",
    detail: `${codes.length} códigos offline foram emitidos após sessão reforçada.`,
  });
  return { generated: true as const, reason: null, codes };
}

export async function approveContentPackageByOwner(input: { id: number; ownerOpenId: string; stepUpToken?: string; now?: Date }) {
  const now = input.now ?? new Date();
  const db = await getDb();
  if (!db) return { approved: false, reason: "database-unavailable" as const };
  const recovery = await getOwnerRecoveryStatus(input.ownerOpenId);
  const stepUpSession = await getValidOwnerStepUpSession(input.ownerOpenId, input.stepUpToken, now);
  const guard = getSensitiveActionGuard({ factors: recovery.factors, lockState: recovery.lockState, hasValidStepUpSession: Boolean(stepUpSession) });
  if (!guard.allowed) {
    await db.insert(ownerSecurityEvents).values({
      ownerOpenId: input.ownerOpenId,
      action: "sensitive_action_blocked",
      detail: `Aprovação editorial bloqueada: ${guard.reason}.`,
    });
    return { approved: false, reason: guard.reason };
  }
  const [contentPackage] = await db.select().from(contentPackages).where(eq(contentPackages.id, input.id)).limit(1);
  if (!contentPackage || !canTransitionContentPackage(contentPackage.status, "approved")) return { approved: false, reason: "invalid-state" as const };

  const approvalExpiresAt = new Date(now.getTime() + 10 * 60 * 1000);
  const approvalTokenHash = createHash("sha256").update(randomUUID()).digest("hex");
  await db.update(contentPackages).set({
    status: "approved",
    approvedBy: input.ownerOpenId,
    approvedAt: now,
    approvalTokenHash,
    approvalExpiresAt,
    rejectedBy: null,
    rejectedAt: null,
    rejectionReason: null,
    updatedAt: now,
  }).where(eq(contentPackages.id, input.id));
  await db.insert(contentPackageApprovalEvents).values({ packageId: input.id, action: "approved", actorOpenId: input.ownerOpenId, detail: "Aprovação temporária registrada; nenhuma publicação foi disparada." });
  return { approved: true, approvalExpiresAt };
}

export async function rejectContentPackageByOwner(input: { id: number; ownerOpenId: string; reason?: string; now?: Date }) {
  const db = await getDb();
  if (!db) return { rejected: false, reason: "database-unavailable" as const };
  const [contentPackage] = await db.select().from(contentPackages).where(eq(contentPackages.id, input.id)).limit(1);
  if (!contentPackage || !canTransitionContentPackage(contentPackage.status, "rejected")) return { rejected: false, reason: "invalid-state" as const };
  const now = input.now ?? new Date();
  const detail = input.reason?.trim() || "Recusado pelo proprietário para revisão editorial.";
  await db.update(contentPackages).set({
    status: "rejected",
    approvedBy: null,
    approvedAt: null,
    approvalTokenHash: null,
    approvalExpiresAt: null,
    rejectedBy: input.ownerOpenId,
    rejectedAt: now,
    rejectionReason: detail,
    updatedAt: now,
  }).where(eq(contentPackages.id, input.id));
  await db.insert(contentPackageApprovalEvents).values({ packageId: input.id, action: "rejected", actorOpenId: input.ownerOpenId, detail });
  return { rejected: true };
}

export async function beginApprovedContentPackagePublication(id: number, now = new Date()) {
  const db = await getDb();
  if (!db) return { started: false, reason: "database-unavailable" as const };
  const [contentPackage] = await db.select().from(contentPackages).where(eq(contentPackages.id, id)).limit(1);
  if (!contentPackage || !hasValidEditorialApproval({ ...contentPackage, now })) return { started: false, reason: "approval-required" as const };
  if (!canTransitionContentPackage(contentPackage.status, "publishing")) return { started: false, reason: "invalid-state" as const };
  await db.update(contentPackages).set({ status: "publishing", updatedAt: now }).where(eq(contentPackages.id, id));
  return { started: true };
}

export async function getOwnerRecoveryStatus(ownerOpenId: string): Promise<{
  factors: OwnerSecurityFactor[];
  recovery: OwnerRecoveryRequest | null;
  lockState: OwnerRecoveryLock;
  readiness: ReturnType<typeof getOwnerRecoveryReadiness>;
}> {
  const db = await getDb();
  if (!db) {
    const lockState: OwnerRecoveryLock = "recovery_pending";
    return { factors: [], recovery: null, lockState, readiness: getOwnerRecoveryReadiness([], lockState) };
  }
  const [factors, requests] = await Promise.all([
    db.select().from(ownerSecurityFactors).where(eq(ownerSecurityFactors.ownerOpenId, ownerOpenId)).orderBy(ownerSecurityFactors.factorType),
    db.select().from(ownerRecoveryRequests).where(eq(ownerRecoveryRequests.ownerOpenId, ownerOpenId)).orderBy(desc(ownerRecoveryRequests.requestedAt)).limit(1),
  ]);
  const recovery = requests[0] ?? null;
  const lockState = (recovery?.state ?? "none") as OwnerRecoveryLock;
  return { factors, recovery, lockState, readiness: getOwnerRecoveryReadiness(factors, lockState) };
}

export async function getLaunchCampaignStatus(campaignKey = "launch-100-2026", overrides?: { db?: unknown }) {
  const db = (overrides?.db ?? await getDb()) as Awaited<ReturnType<typeof getDb>>;
  if (!db) return { campaignKey, confirmedCount: 0, source: "database-unavailable" as const };

  const rows = await db
    .select({ id: launchEnrollments.id })
    .from(launchEnrollments)
    .where(and(eq(launchEnrollments.campaignKey, campaignKey), eq(launchEnrollments.paymentStatus, "approved")));

  return { campaignKey, confirmedCount: Math.min(rows.length, 100), source: "database" as const };
}

export async function listPublishedShowcaseListings() {
  const db = await getDb();
  if (!db) return [];

  const now = new Date();
  return db
    .select({
      id: showcaseListings.id,
      sellerDisplayName: showcaseListings.sellerDisplayName,
      productTitle: showcaseListings.productTitle,
      productDescription: showcaseListings.productDescription,
      category: showcaseListings.category,
      imageUrl: showcaseListings.imageUrl,
      officialUrl: showcaseListings.officialUrl,
      startsAt: showcaseListings.startsAt,
      expiresAt: showcaseListings.expiresAt,
    })
    .from(showcaseListings)
    .where(
      and(
        eq(showcaseListings.status, "published"),
        isNotNull(showcaseListings.consentVersion),
        isNotNull(showcaseListings.consentedAt),
        isNotNull(showcaseListings.approvedAt),
        or(isNull(showcaseListings.startsAt), lte(showcaseListings.startsAt, now)),
        or(isNull(showcaseListings.expiresAt), gt(showcaseListings.expiresAt, now)),
      ),
    )
    .orderBy(showcaseListings.createdAt);
}

export async function createRestrictedRiskRecord(input: {
  recordKey: string;
  riskBand: "low" | "medium" | "high" | "unknown";
  confidencePercent: number;
  restrictedPayload: Record<string, unknown>;
  createdBy: string;
}) {
  if (!Number.isInteger(input.confidencePercent) || input.confidencePercent < 0 || input.confidencePercent > 100) {
    throw new Error("A confiança do registro restrito deve estar entre 0 e 100.");
  }
  const db = await getDb();
  if (!db) return null;
  await db.insert(restrictedRiskRecords).values({
    recordKey: input.recordKey,
    riskBand: input.riskBand,
    confidencePercent: input.confidencePercent,
    restrictedPayload: JSON.stringify(input.restrictedPayload),
    createdBy: input.createdBy,
  });
  const [record] = await db.select({ id: restrictedRiskRecords.id, recordKey: restrictedRiskRecords.recordKey })
    .from(restrictedRiskRecords).where(eq(restrictedRiskRecords.recordKey, input.recordKey)).limit(1);
  return record ?? null;
}

export async function approveRestrictedRiskForEducation(input: { id: number; ownerOpenId: string; stepUpToken?: string; now?: Date }) {
  const now = input.now ?? new Date();
  const db = await getDb();
  if (!db) return { approved: false as const, reason: "database-unavailable" as const };
  const recovery = await getOwnerRecoveryStatus(input.ownerOpenId);
  const stepUpSession = await getValidOwnerStepUpSession(input.ownerOpenId, input.stepUpToken, now);
  const guard = getSensitiveActionGuard({ factors: recovery.factors, lockState: recovery.lockState, hasValidStepUpSession: Boolean(stepUpSession) });
  if (!guard.allowed) return { approved: false as const, reason: guard.reason };
  await db.update(restrictedRiskRecords).set({ classification: "curated", educationalApproved: true, approvedAt: now })
    .where(eq(restrictedRiskRecords.id, input.id));
  return { approved: true as const };
}

export async function createSanitizedEditorialScenarioBrief(input: {
  briefKey: string;
  restrictedRecordId: number;
  brief: Record<string, unknown>;
  createdBy: string;
}) {
  const db = await getDb();
  if (!db) return null;
  const [riskRecord] = await db.select({ id: restrictedRiskRecords.id })
    .from(restrictedRiskRecords)
    .where(and(eq(restrictedRiskRecords.id, input.restrictedRecordId), eq(restrictedRiskRecords.educationalApproved, true), eq(restrictedRiskRecords.classification, "curated")))
    .limit(1);
  if (!riskRecord) throw new Error("O registro de risco não está autorizado para uso educacional.");
  const brief = sanitizeEditorialBrief(input.brief);
  await db.insert(editorialScenarioBriefs).values({
    briefKey: input.briefKey,
    restrictedRecordId: riskRecord.id,
    ...brief,
    languageLimits: JSON.stringify(brief.languageLimits),
    prohibitedElements: JSON.stringify(brief.prohibitedElements),
    createdBy: input.createdBy,
  });
  return brief;
}

export async function approveEditorialScenarioBrief(input: { id: number; ownerOpenId: string; stepUpToken?: string; now?: Date }) {
  const now = input.now ?? new Date();
  const db = await getDb();
  if (!db) return { approved: false as const, reason: "database-unavailable" as const };
  const recovery = await getOwnerRecoveryStatus(input.ownerOpenId);
  const stepUpSession = await getValidOwnerStepUpSession(input.ownerOpenId, input.stepUpToken, now);
  const guard = getSensitiveActionGuard({ factors: recovery.factors, lockState: recovery.lockState, hasValidStepUpSession: Boolean(stepUpSession) });
  if (!guard.allowed) return { approved: false as const, reason: guard.reason };
  await db.update(editorialScenarioBriefs).set({ status: "approved_for_execution", reviewedBy: input.ownerOpenId, reviewedAt: now })
    .where(eq(editorialScenarioBriefs.id, input.id));
  return { approved: true as const };
}

export async function createEditorialExecutionJob(input: { jobKey: string; briefId: number; createdBy: string; now?: Date }) {
  const now = input.now ?? new Date();
  const db = await getDb();
  if (!db) return { created: false as const, reason: "database-unavailable" as const };
  const [brief] = await db.select({
    id: editorialScenarioBriefs.id,
    theme: editorialScenarioBriefs.theme,
    objective: editorialScenarioBriefs.objective,
    fictionalScenario: editorialScenarioBriefs.fictionalScenario,
    institutionalTone: editorialScenarioBriefs.institutionalTone,
    languageLimits: editorialScenarioBriefs.languageLimits,
    prohibitedElements: editorialScenarioBriefs.prohibitedElements,
  }).from(editorialScenarioBriefs).where(and(
    eq(editorialScenarioBriefs.id, input.briefId),
    eq(editorialScenarioBriefs.status, "approved_for_execution"),
    or(isNull(editorialScenarioBriefs.expiresAt), gt(editorialScenarioBriefs.expiresAt, now)),
  )).limit(1);
  if (!brief) return { created: false as const, reason: "brief-not-approved" as const };
  const sanitizedBrief: SanitizedEditorialBrief = {
    theme: brief.theme,
    objective: brief.objective,
    fictionalScenario: brief.fictionalScenario,
    institutionalTone: brief.institutionalTone,
    languageLimits: JSON.parse(brief.languageLimits) as string[],
    prohibitedElements: JSON.parse(brief.prohibitedElements) as string[],
  };
  await db.insert(editorialExecutionJobs).values({
    jobKey: input.jobKey,
    briefId: brief.id,
    status: "prepared",
    internalDraftSummary: JSON.stringify(sanitizedBrief),
    createdBy: input.createdBy,
  });
  return { created: true as const, brief: sanitizedBrief };
}
