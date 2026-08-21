import { boolean, index, int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const metaWebhookEvents = mysqlTable("meta_webhook_events", {
  id: int("id").autoincrement().primaryKey(),
  eventKey: varchar("eventKey", { length: 191 }).notNull().unique(),
  objectName: varchar("objectName", { length: 120 }).notNull(),
  payloadHash: varchar("payloadHash", { length: 64 }).notNull(),
  status: mysqlEnum("status", ["received", "processed", "rejected"]).default("received").notNull(),
  receivedAt: timestamp("receivedAt").defaultNow().notNull(),
});

export type MetaWebhookEvent = typeof metaWebhookEvents.$inferSelect;
export type InsertMetaWebhookEvent = typeof metaWebhookEvents.$inferInsert;

/**
 * Human-operated inbox for verified Meta messages. Sender and conversation keys
 * are SHA-256 hashes; raw webhook payloads and provider credentials are never stored.
 */
export const metaInboxMessages = mysqlTable("meta_inbox_messages", {
  id: int("id").autoincrement().primaryKey(),
  eventKey: varchar("eventKey", { length: 191 }).notNull().unique(),
  providerMessageId: varchar("providerMessageId", { length: 191 }).notNull(),
  channel: mysqlEnum("channel", ["messenger", "instagram", "whatsapp", "unknown"]).default("unknown").notNull(),
  direction: mysqlEnum("direction", ["inbound", "outbound"]).default("inbound").notNull(),
  conversationKey: varchar("conversationKey", { length: 64 }).notNull(),
  senderKey: varchar("senderKey", { length: 64 }).notNull(),
  content: text("content").notNull(),
  messageType: varchar("messageType", { length: 64 }).notNull(),
  status: mysqlEnum("status", ["new", "in_review", "answered", "archived", "ignored"]).default("new").notNull(),
  receivedAt: timestamp("receivedAt").notNull(),
  handledAt: timestamp("handledAt"),
  handledBy: varchar("handledBy", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  inboxStatusReceivedIndex: index("meta_inbox_status_received_idx").on(table.status, table.receivedAt),
  inboxConversationReceivedIndex: index("meta_inbox_conversation_received_idx").on(table.conversationKey, table.receivedAt),
}));

export type MetaInboxMessage = typeof metaInboxMessages.$inferSelect;
export type InsertMetaInboxMessage = typeof metaInboxMessages.$inferInsert;

/** One-time OAuth state records; only a hash is stored, never the raw state. */
export const mercadoLivreOAuthStates = mysqlTable("mercado_livre_oauth_states", {
  id: int("id").autoincrement().primaryKey(),
  stateHash: varchar("stateHash", { length: 64 }).notNull().unique(),
  redirectUri: text("redirectUri").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  consumedAt: timestamp("consumedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MercadoLivreOAuthState = typeof mercadoLivreOAuthStates.$inferSelect;
export type InsertMercadoLivreOAuthState = typeof mercadoLivreOAuthStates.$inferInsert;

/** Observation-only receipt log; no order, buyer or token data is persisted. */
export const mercadoLivreNotifications = mysqlTable("mercado_livre_notifications", {
  id: int("id").autoincrement().primaryKey(),
  dedupeKey: varchar("dedupeKey", { length: 64 }).notNull().unique(),
  topic: varchar("topic", { length: 160 }).notNull(),
  resource: varchar("resource", { length: 512 }),
  sellerId: varchar("sellerId", { length: 64 }),
  applicationId: varchar("applicationId", { length: 64 }),
  receivedAt: timestamp("receivedAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MercadoLivreNotificationRecord = typeof mercadoLivreNotifications.$inferSelect;
export type InsertMercadoLivreNotificationRecord = typeof mercadoLivreNotifications.$inferInsert;

/** Public-facing listings approved separately from private anti-fraud signals. */
export const showcaseListings = mysqlTable("showcase_listings", {
  id: int("id").autoincrement().primaryKey(),
  tenantKey: varchar("tenantKey", { length: 191 }).notNull(),
  sellerDisplayName: varchar("sellerDisplayName", { length: 191 }).notNull(),
  productTitle: varchar("productTitle", { length: 255 }).notNull(),
  productDescription: text("productDescription").notNull(),
  category: varchar("category", { length: 120 }),
  imageUrl: text("imageUrl"),
  officialUrl: text("officialUrl").notNull(),
  status: mysqlEnum("status", ["draft", "pending", "approved", "published", "paused", "expired", "rejected"]).default("draft").notNull(),
  consentVersion: varchar("consentVersion", { length: 64 }),
  consentedAt: timestamp("consentedAt"),
  approvedAt: timestamp("approvedAt"),
  startsAt: timestamp("startsAt"),
  expiresAt: timestamp("expiresAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ShowcaseListing = typeof showcaseListings.$inferSelect;
export type InsertShowcaseListing = typeof showcaseListings.$inferInsert;

/** Aggregated, non-identifying metrics for public showcase listings. */
export const showcaseListingMetrics = mysqlTable("showcase_listing_metrics", {
  id: int("id").autoincrement().primaryKey(),
  listingId: int("listingId").notNull(),
  dayKey: varchar("dayKey", { length: 10 }).notNull(),
  viewCount: int("viewCount").default(0).notNull(),
  clickCount: int("clickCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  listingDayUnique: uniqueIndex("showcase_listing_metrics_listing_day_unique").on(table.listingId, table.dayKey),
}));

export type ShowcaseListingMetric = typeof showcaseListingMetrics.$inferSelect;
export type InsertShowcaseListingMetric = typeof showcaseListingMetrics.$inferInsert;

/** Minimal payment state used for launch-vacancy counting; no buyer PII is stored here. */
export const launchEnrollments = mysqlTable("launch_enrollments", {
  id: int("id").autoincrement().primaryKey(),
  campaignKey: varchar("campaignKey", { length: 64 }).notNull(),
  provider: varchar("provider", { length: 64 }).notNull(),
  externalPaymentId: varchar("externalPaymentId", { length: 191 }).notNull().unique(),
  plan: mysqlEnum("plan", ["Standard", "Professional", "Advanced"]).notNull(),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "approved", "rejected", "refunded", "cancelled"]).default("pending").notNull(),
  firstMonthPriceCents: int("firstMonthPriceCents").notNull(),
  recurringPriceCents: int("recurringPriceCents").notNull(),
  /** Effective enrollment date: set only when the provider confirms the first payment. */
  enrolledAt: timestamp("enrolledAt"),
  contractVersion: varchar("contractVersion", { length: 32 }),
  contractAcceptedAt: timestamp("contractAcceptedAt"),
  approvedAt: timestamp("approvedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LaunchEnrollment = typeof launchEnrollments.$inferSelect;
export type InsertLaunchEnrollment = typeof launchEnrollments.$inferInsert;

/**
 * A tenant-bound subscription intent created before any provider checkout.
 * It stores an opaque external reference, never buyer credentials or card data.
 */
export const subscriptionCheckoutIntents = mysqlTable("subscription_checkout_intents", {
  id: int("id").autoincrement().primaryKey(),
  tenantKey: varchar("tenantKey", { length: 64 }).notNull(),
  externalReference: varchar("externalReference", { length: 128 }).notNull().unique(),
  plan: mysqlEnum("plan", ["Standard", "Professional", "Advanced"]).notNull(),
  firstMonthPriceCents: int("firstMonthPriceCents").notNull(),
  recurringPriceCents: int("recurringPriceCents").notNull(),
  contractVersion: varchar("contractVersion", { length: 32 }).notNull(),
  contractAcceptedAt: timestamp("contractAcceptedAt").notNull(),
  status: mysqlEnum("status", ["pending", "submitted", "linked", "expired", "cancelled"]).default("pending").notNull(),
  providerPreapprovalId: varchar("providerPreapprovalId", { length: 191 }).unique(),
  /** Hosted provider URL; contains no token, payment method or buyer credential. */
  providerCheckoutUrl: text("providerCheckoutUrl"),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  intentTenantStatusIndex: index("subscription_intents_tenant_status_idx").on(table.tenantKey, table.status),
}));

export type SubscriptionCheckoutIntent = typeof subscriptionCheckoutIntents.$inferSelect;
export type InsertSubscriptionCheckoutIntent = typeof subscriptionCheckoutIntents.$inferInsert;

/**
 * Immutable claim order for the 2026 launch offer. A row is inserted only after
 * an official approved payment has been correlated to a checkout intent.
 */
export const launchPromotionClaims = mysqlTable("launch_promotion_claims", {
  id: int("id").autoincrement().primaryKey(),
  campaignKey: varchar("campaignKey", { length: 64 }).notNull(),
  externalPaymentId: varchar("externalPaymentId", { length: 191 }).notNull().unique(),
  externalReference: varchar("externalReference", { length: 128 }).notNull().unique(),
  claimedAt: timestamp("claimedAt").defaultNow().notNull(),
});

export type LaunchPromotionClaim = typeof launchPromotionClaims.$inferSelect;
export type InsertLaunchPromotionClaim = typeof launchPromotionClaims.$inferInsert;

/**
 * A single, tenant-bound, time-limited product evaluation. The authenticated
 * tenant key is the only identifier retained at this stage; marketplace seller
 * linkage remains a separate integration gate.
 */
export const stressTestSessions = mysqlTable("stress_test_sessions", {
  id: int("id").autoincrement().primaryKey(),
  tenantKey: varchar("tenantKey", { length: 64 }).notNull(),
  experiencePlan: mysqlEnum("experiencePlan", ["Advanced"]).default("Advanced").notNull(),
  status: mysqlEnum("status", ["active", "expired", "cancelled"]).default("active").notNull(),
  startsAt: timestamp("startsAt").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  tenantUnique: uniqueIndex("stress_test_sessions_tenant_unique").on(table.tenantKey),
}));

export type StressTestSession = typeof stressTestSessions.$inferSelect;
export type InsertStressTestSession = typeof stressTestSessions.$inferInsert;

/**
 * Immutable, tenant-isolated account of what the two-hour evaluation actually
 * observed. It must describe insufficiency instead of inventing customer data.
 */
export const stressTestReports = mysqlTable("stress_test_reports", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull().unique(),
  tenantKey: varchar("tenantKey", { length: 64 }).notNull(),
  state: mysqlEnum("state", ["pending", "available"]).default("pending").notNull(),
  outcome: mysqlEnum("outcome", ["inconclusive", "observed_with_limits"]).default("inconclusive").notNull(),
  scopeObservedJson: text("scopeObservedJson"),
  evidenceProcessedJson: text("evidenceProcessedJson"),
  findingsJson: text("findingsJson"),
  uncertaintiesJson: text("uncertaintiesJson"),
  recommendationsJson: text("recommendationsJson"),
  generatedAt: timestamp("generatedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  stressTestReportTenantIndex: index("stress_test_reports_tenant_idx").on(table.tenantKey, table.state),
}));

export type StressTestReport = typeof stressTestReports.$inferSelect;
export type InsertStressTestReport = typeof stressTestReports.$inferInsert;

/**
 * Opaque, tenant-isolated receipts for explicitly authorized test evidence.
 * No raw source payload, customer identifier, transaction detail, credential
 * or message content is retained in this table.
 */
export const stressTestEvidenceReceipts = mysqlTable("stress_test_evidence_receipts", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  tenantKey: varchar("tenantKey", { length: 64 }).notNull(),
  source: mysqlEnum("source", ["authorized_test_fixture", "authorized_connector"]).notNull(),
  kind: mysqlEnum("kind", ["integration_health", "request_pattern", "security_event"]).notNull(),
  status: mysqlEnum("status", ["observed", "degraded", "blocked_by_policy"]).notNull(),
  observedAt: timestamp("observedAt").notNull(),
  fingerprint: varchar("fingerprint", { length: 191 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  stressTestEvidenceSessionIndex: index("stress_test_evidence_session_idx").on(table.sessionId, table.tenantKey, table.observedAt),
}));

export type StressTestEvidenceReceipt = typeof stressTestEvidenceReceipts.$inferSelect;
export type InsertStressTestEvidenceReceipt = typeof stressTestEvidenceReceipts.$inferInsert;

/** Minimal, deduplicated Mercado Pago delivery receipt; raw event payloads are not retained. */
export const mercadoPagoEventReceipts = mysqlTable("mercado_pago_event_receipts", {
  id: int("id").autoincrement().primaryKey(),
  dedupeKey: varchar("dedupeKey", { length: 191 }).notNull(),
  externalPaymentId: varchar("externalPaymentId", { length: 191 }).notNull(),
  topic: varchar("topic", { length: 128 }).notNull(),
  eventStatus: varchar("eventStatus", { length: 32 }).notNull(),
  receivedAt: timestamp("receivedAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  dedupeKeyUnique: uniqueIndex("mercado_pago_event_receipts_dedupe_unique").on(table.dedupeKey),
}));

export type MercadoPagoEventReceipt = typeof mercadoPagoEventReceipts.$inferSelect;

/** Public threat intelligence artifacts retained for review; no raw payloads or credentials. */
export const threatArtifacts = mysqlTable("threat_artifacts", {
  id: int("id").autoincrement().primaryKey(),
  source: varchar("source", { length: 80 }).notNull(),
  sourceUrl: text("sourceUrl").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  summary: text("summary").notNull(),
  publishedAt: timestamp("publishedAt"),
  category: mysqlEnum("category", ["phishing", "pix", "boleto", "card", "account", "malware", "social_engineering", "chargeback", "other"]).default("other").notNull(),
  fingerprint: varchar("fingerprint", { length: 191 }).notNull().unique(),
  status: mysqlEnum("status", ["candidate", "curated", "archived"]).default("candidate").notNull(),
  collectedAt: timestamp("collectedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ThreatArtifactRecord = typeof threatArtifacts.$inferSelect;
export type InsertThreatArtifactRecord = typeof threatArtifacts.$inferInsert;

/** Auditable non-financial pilot run; JSON contains minimized signals and verdicts only. */
export const aiPilotRuns = mysqlTable("ai_pilot_runs", {
  id: int("id").autoincrement().primaryKey(),
  eventId: varchar("eventId", { length: 128 }).notNull(),
  inputHash: varchar("inputHash", { length: 64 }).notNull(),
  deterministicJson: text("deterministicJson").notNull(),
  llmJson: text("llmJson").notNull(),
  comparisonJson: text("comparisonJson").notNull(),
  mode: mysqlEnum("mode", ["non_financial_pilot"]).default("non_financial_pilot").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  eventIndex: index("ai_pilot_runs_event_idx").on(table.eventId),
}));

export type AiPilotRun = typeof aiPilotRuns.$inferSelect;
export type InsertAiPilotRun = typeof aiPilotRuns.$inferInsert;

/**
 * One owner-governed, cron-bound public threat-intelligence cycle. It is
 * intentionally independent from content operations and starts disabled.
 */
export const threatIntelligenceOperations = mysqlTable("threat_intelligence_operations", {
  id: int("id").autoincrement().primaryKey(),
  operationKey: varchar("operationKey", { length: 128 }).notNull().unique(),
  scheduleCronTaskUid: varchar("scheduleCronTaskUid", { length: 65 }).unique(),
  enabled: boolean("enabled").default(false).notNull(),
  lastRunAt: timestamp("lastRunAt"),
  lastCollectedCount: int("lastCollectedCount").default(0).notNull(),
  lastAnalyzedCount: int("lastAnalyzedCount").default(0).notNull(),
  lastFailedCount: int("lastFailedCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  threatIntelligenceScheduleIndex: index("threat_intelligence_schedule_task_idx").on(table.scheduleCronTaskUid),
}));

export type ThreatIntelligenceOperation = typeof threatIntelligenceOperations.$inferSelect;
export type InsertThreatIntelligenceOperation = typeof threatIntelligenceOperations.$inferInsert;

export const contentDraftJobs = mysqlTable("content_draft_jobs", {
  id: int("id").autoincrement().primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  name: varchar("name", { length: 120 }).notNull().unique(),
  scheduleCronTaskUid: varchar("scheduleCronTaskUid", { length: 65 }).unique(),
  enabled: boolean("enabled").default(true).notNull(),
  lastRunAt: timestamp("lastRunAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ContentDraftJob = typeof contentDraftJobs.$inferSelect;
export type InsertContentDraftJob = typeof contentDraftJobs.$inferInsert;

export const contentDrafts = mysqlTable("content_drafts", {
  id: int("id").autoincrement().primaryKey(),
  draftId: varchar("draftId", { length: 120 }).notNull().unique(),
  channel: mysqlEnum("channel", ["instagram", "facebook", "linkedin", "whatsapp", "site"]).notNull(),
  format: mysqlEnum("format", ["video", "image", "carousel", "article", "checklist"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  body: text("body").notNull(),
  cta: varchar("cta", { length: 255 }).notNull(),
  status: mysqlEnum("status", ["draft", "ready_for_review", "approved", "published"]).default("draft").notNull(),
  sourceUrls: text("sourceUrls").notNull(),
  requiresHumanApproval: boolean("requiresHumanApproval").default(true).notNull(),
  canPublishAutomatically: boolean("canPublishAutomatically").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ContentDraftRecord = typeof contentDrafts.$inferSelect;
export type InsertContentDraftRecord = typeof contentDrafts.$inferInsert;

/**
 * A scheduled marketing unit. Media files live in object storage; this table
 * retains only the editorial content, timing and auditable lifecycle state.
 */
export const contentPackages = mysqlTable("content_packages", {
  id: int("id").autoincrement().primaryKey(),
  packageKey: varchar("packageKey", { length: 128 }).notNull().unique(),
  slot: mysqlEnum("slot", ["morning", "midday", "evening", "night"]).notNull(),
  scheduledFor: timestamp("scheduledFor").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  caption: text("caption").notNull(),
  status: mysqlEnum("status", ["draft", "queued", "ready", "ready_for_review", "approved", "rejected", "expired", "publishing", "published", "partial", "blocked", "failed"]).default("draft").notNull(),
  approvalRequired: boolean("approvalRequired").default(true).notNull(),
  approvedBy: varchar("approvedBy", { length: 128 }),
  approvedAt: timestamp("approvedAt"),
  approvalTokenHash: varchar("approvalTokenHash", { length: 64 }),
  approvalExpiresAt: timestamp("approvalExpiresAt"),
  rejectedBy: varchar("rejectedBy", { length: 128 }),
  rejectedAt: timestamp("rejectedAt"),
  rejectionReason: varchar("rejectionReason", { length: 500 }),
  createdBy: varchar("createdBy", { length: 128 }).notNull(),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  contentPackageScheduleIndex: index("content_package_schedule_idx").on(table.scheduledFor, table.status),
}));

export type ContentPackage = typeof contentPackages.$inferSelect;
export type InsertContentPackage = typeof contentPackages.$inferInsert;

/** Append-only approval trail for the owner-controlled editorial queue. */
export const contentPackageApprovalEvents = mysqlTable("content_package_approval_events", {
  id: int("id").autoincrement().primaryKey(),
  packageId: int("packageId").notNull(),
  action: mysqlEnum("action", ["submitted", "approved", "rejected", "expired", "invalidated"]).notNull(),
  actorOpenId: varchar("actorOpenId", { length: 128 }),
  detail: varchar("detail", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  packageCreatedIndex: index("content_package_approval_package_created_idx").on(table.packageId, table.createdAt),
}));

export type ContentPackageApprovalEvent = typeof contentPackageApprovalEvents.$inferSelect;

/** References only: bytes are stored in object storage and never in the database. */
export const contentPackageAssets = mysqlTable("content_package_assets", {
  id: int("id").autoincrement().primaryKey(),
  packageId: int("packageId").notNull(),
  assetType: mysqlEnum("assetType", ["image", "video"]).notNull(),
  position: int("position").notNull(),
  storageUrl: text("storageUrl").notNull(),
  altText: text("altText").notNull(),
  hasNarration: boolean("hasNarration").default(false).notNull(),
  isInteractiveEducational: boolean("isInteractiveEducational").default(false).notNull(),
  status: mysqlEnum("status", ["pending", "ready", "rejected"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  contentPackageAssetUnique: uniqueIndex("content_package_asset_unique").on(table.packageId, table.assetType, table.position),
}));

export type ContentPackageAsset = typeof contentPackageAssets.$inferSelect;
export type InsertContentPackageAsset = typeof contentPackageAssets.$inferInsert;

/** Owner-only internal video library. It is intentionally separate from packages and channels. */
export const internalInteractiveVideos = mysqlTable("internal_interactive_videos", {
  id: int("id").autoincrement().primaryKey(),
  videoKey: varchar("videoKey", { length: 128 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  storageUrl: text("storageUrl").notNull(),
  durationSeconds: int("durationSeconds"),
  hasNarration: boolean("hasNarration").default(false).notNull(),
  isInteractiveEducational: boolean("isInteractiveEducational").default(false).notNull(),
  status: mysqlEnum("status", ["internal_draft", "needs_revision", "archived"]).default("internal_draft").notNull(),
  createdBy: varchar("createdBy", { length: 128 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  internalVideoStatusIndex: index("internal_interactive_video_status_idx").on(table.status, table.updatedAt),
}));

export type InternalInteractiveVideo = typeof internalInteractiveVideos.$inferSelect;
export type InsertInternalInteractiveVideo = typeof internalInteractiveVideos.$inferInsert;

/** One immutable operational record per package and destination channel. */
export const contentChannelDeliveries = mysqlTable("content_channel_deliveries", {
  id: int("id").autoincrement().primaryKey(),
  packageId: int("packageId").notNull(),
  channel: mysqlEnum("channel", ["instagram", "facebook", "tiktok", "kwai", "other"]).notNull(),
  status: mysqlEnum("status", ["pending", "published", "skipped", "blocked", "failed"]).default("pending").notNull(),
  externalUrl: text("externalUrl"),
  detail: text("detail"),
  attemptedAt: timestamp("attemptedAt"),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  contentDeliveryUnique: uniqueIndex("content_delivery_package_channel_unique").on(table.packageId, table.channel),
  contentDeliveryStatusIndex: index("content_delivery_status_idx").on(table.channel, table.status),
}));

export type ContentChannelDelivery = typeof contentChannelDeliveries.$inferSelect;
export type InsertContentChannelDelivery = typeof contentChannelDeliveries.$inferInsert;

/** The single operational policy backing the KingsTech content hub. */
export const contentOperations = mysqlTable("content_operations", {
  id: int("id").autoincrement().primaryKey(),
  operationKey: varchar("operationKey", { length: 128 }).notNull().unique(),
  scheduleCronTaskUid: varchar("scheduleCronTaskUid", { length: 65 }).unique(),
  timezone: varchar("timezone", { length: 64 }).notNull(),
  scheduleDescription: varchar("scheduleDescription", { length: 255 }).notNull(),
  imagesPerPackage: int("imagesPerPackage").default(3).notNull(),
  videoRequiredEveryWindow: boolean("videoRequiredEveryWindow").default(true).notNull(),
  automaticPublicationAuthorized: boolean("automaticPublicationAuthorized").default(false).notNull(),
  enabled: boolean("enabled").default(false).notNull(),
  lastRunAt: timestamp("lastRunAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  contentOperationScheduleTaskIndex: index("content_operation_schedule_task_idx").on(table.scheduleCronTaskUid),
}));

export type ContentOperation = typeof contentOperations.$inferSelect;
export type InsertContentOperation = typeof contentOperations.$inferInsert;

/** Public references and lifecycle only; no password, private key or recovery code is stored here. */
export const ownerSecurityFactors = mysqlTable("owner_security_factors", {
  id: int("id").autoincrement().primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  factorType: mysqlEnum("factorType", ["linked_device", "hardware_key", "offline_codes", "personal_email", "kingstech_email"]).notNull(),
  state: mysqlEnum("state", ["not_configured", "pending", "active", "revoked", "expired"]).default("not_configured").notNull(),
  label: varchar("label", { length: 120 }),
  referenceHash: varchar("referenceHash", { length: 64 }),
  credentialId: varchar("credentialId", { length: 1024 }),
  publicKey: text("publicKey"),
  signatureCounter: int("signatureCounter").default(0).notNull(),
  verifiedAt: timestamp("verifiedAt"),
  revokedAt: timestamp("revokedAt"),
  lastUsedAt: timestamp("lastUsedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  ownerFactorTypeUnique: uniqueIndex("owner_security_factor_owner_type_unique").on(table.ownerOpenId, table.factorType),
  ownerFactorStateIndex: index("owner_security_factor_owner_state_idx").on(table.ownerOpenId, table.state),
}));

export type OwnerSecurityFactor = typeof ownerSecurityFactors.$inferSelect;

/** A recovery state lock prevents sensitive actions while a replacement device is being verified. */
export const ownerRecoveryRequests = mysqlTable("owner_recovery_requests", {
  id: int("id").autoincrement().primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  state: mysqlEnum("state", ["none", "recovery_pending", "recovery_verifying", "recovery_completed", "recovery_expired"]).default("none").notNull(),
  requestedAt: timestamp("requestedAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt"),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  ownerRecoveryStateIndex: index("owner_recovery_owner_state_idx").on(table.ownerOpenId, table.state),
}));

export type OwnerRecoveryRequest = typeof ownerRecoveryRequests.$inferSelect;

/** Short-lived proof of a verified owner factor, scoped to one sensitive purpose. */
export const ownerStepUpSessions = mysqlTable("owner_step_up_sessions", {
  id: int("id").autoincrement().primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  tokenHash: varchar("tokenHash", { length: 64 }).notNull().unique(),
  verifiedAt: timestamp("verifiedAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  ownerStepUpExpiryIndex: index("owner_step_up_owner_expiry_idx").on(table.ownerOpenId, table.expiresAt),
}));

export type OwnerStepUpSession = typeof ownerStepUpSessions.$inferSelect;

/** Recovery codes are stored exclusively as hashes and can be consumed only once. */
export const ownerOfflineRecoveryCodes = mysqlTable("owner_offline_recovery_codes", {
  id: int("id").autoincrement().primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  codeHash: varchar("codeHash", { length: 64 }).notNull().unique(),
  issuedAt: timestamp("issuedAt").defaultNow().notNull(),
  usedAt: timestamp("usedAt"),
  revokedAt: timestamp("revokedAt"),
}, (table) => ({
  ownerOfflineCodeActiveIndex: index("owner_offline_code_owner_active_idx").on(table.ownerOpenId, table.revokedAt, table.usedAt),
}));

export type OwnerOfflineRecoveryCode = typeof ownerOfflineRecoveryCodes.$inferSelect;

/** Append-only, non-secret security trail for step-up and recovery-sensitive actions. */
export const ownerSecurityEvents = mysqlTable("owner_security_events", {
  id: int("id").autoincrement().primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  action: mysqlEnum("action", ["step_up_issued", "step_up_consumed", "offline_codes_generated", "offline_code_used", "factor_binding_started", "factor_bound", "factor_revoked", "factor_binding_blocked", "sensitive_action_blocked"]).notNull(),
  factorType: mysqlEnum("factorType", ["linked_device", "hardware_key", "offline_codes", "personal_email", "kingstech_email"]),
  detail: varchar("detail", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  ownerSecurityEventIndex: index("owner_security_event_owner_created_idx").on(table.ownerOpenId, table.createdAt),
}));

export type OwnerSecurityEvent = typeof ownerSecurityEvents.$inferSelect;

/** Restricted analysis domain. Its payload is never returned to editorial execution routes. */
export const restrictedRiskRecords = mysqlTable("restricted_risk_records", {
  id: int("id").autoincrement().primaryKey(),
  recordKey: varchar("recordKey", { length: 128 }).notNull().unique(),
  classification: mysqlEnum("classification", ["candidate", "curated", "archived"]).default("candidate").notNull(),
  riskBand: mysqlEnum("riskBand", ["low", "medium", "high", "unknown"]).notNull(),
  confidencePercent: int("confidencePercent").notNull(),
  restrictedPayload: text("restrictedPayload").notNull(),
  educationalApproved: boolean("educationalApproved").default(false).notNull(),
  approvedAt: timestamp("approvedAt"),
  createdBy: varchar("createdBy", { length: 128 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  restrictedRiskEducationIndex: index("restricted_risk_education_idx").on(table.educationalApproved, table.classification),
  restrictedRiskCreatorIndex: index("restricted_risk_creator_idx").on(table.createdBy, table.createdAt),
}));

export type RestrictedRiskRecord = typeof restrictedRiskRecords.$inferSelect;
export type InsertRestrictedRiskRecord = typeof restrictedRiskRecords.$inferInsert;

/** Sanitized editorial material: theme and language limits only, never analytical payload or technical signals. */
export const editorialScenarioBriefs = mysqlTable("editorial_scenario_briefs", {
  id: int("id").autoincrement().primaryKey(),
  briefKey: varchar("briefKey", { length: 128 }).notNull().unique(),
  restrictedRecordId: int("restrictedRecordId").notNull(),
  theme: varchar("theme", { length: 180 }).notNull(),
  objective: varchar("objective", { length: 500 }).notNull(),
  fictionalScenario: text("fictionalScenario").notNull(),
  institutionalTone: varchar("institutionalTone", { length: 120 }).notNull(),
  languageLimits: text("languageLimits").notNull(),
  prohibitedElements: text("prohibitedElements").notNull(),
  status: mysqlEnum("status", ["draft", "approved_for_execution", "rejected", "expired"]).default("draft").notNull(),
  createdBy: varchar("createdBy", { length: 128 }).notNull(),
  reviewedBy: varchar("reviewedBy", { length: 128 }),
  reviewedAt: timestamp("reviewedAt"),
  expiresAt: timestamp("expiresAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  editorialBriefRiskIndex: index("editorial_brief_risk_idx").on(table.restrictedRecordId, table.status),
  editorialBriefExecutionIndex: index("editorial_brief_execution_idx").on(table.status, table.expiresAt),
}));

export type EditorialScenarioBrief = typeof editorialScenarioBriefs.$inferSelect;
export type InsertEditorialScenarioBrief = typeof editorialScenarioBriefs.$inferInsert;

/** Fourth isolated execution receives only an approved sanitized brief and produces an internal draft. */
export const editorialExecutionJobs = mysqlTable("editorial_execution_jobs", {
  id: int("id").autoincrement().primaryKey(),
  jobKey: varchar("jobKey", { length: 128 }).notNull().unique(),
  briefId: int("briefId").notNull(),
  status: mysqlEnum("status", ["draft", "prepared", "ready_for_owner_review", "blocked", "completed"]).default("draft").notNull(),
  draftPackageKey: varchar("draftPackageKey", { length: 128 }),
  internalDraftSummary: text("internalDraftSummary"),
  blockedReason: varchar("blockedReason", { length: 500 }),
  createdBy: varchar("createdBy", { length: 128 }).notNull(),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  editorialExecutionBriefIndex: index("editorial_execution_brief_idx").on(table.briefId, table.status),
  editorialExecutionStatusIndex: index("editorial_execution_status_idx").on(table.status, table.createdAt),
}));

export type EditorialExecutionJob = typeof editorialExecutionJobs.$inferSelect;
export type InsertEditorialExecutionJob = typeof editorialExecutionJobs.$inferInsert;

/** Password hash only; the private owner password is never stored or returned. */
export const ownerPrivateCredentials = mysqlTable("owner_private_credentials", {
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).primaryKey(),
  passwordHash: varchar("passwordHash", { length: 512 }).notNull(),
  passwordUpdatedAt: timestamp("passwordUpdatedAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type OwnerPrivateCredential = typeof ownerPrivateCredentials.$inferSelect;

/** Opaque, revocable private-owner session. Only its SHA-256 token hash is persisted. */
export const ownerPrivateSessions = mysqlTable("owner_private_sessions", {
  id: varchar("id", { length: 64 }).primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  tokenHash: varchar("tokenHash", { length: 64 }).notNull().unique(),
  expiresAt: timestamp("expiresAt").notNull(),
  revokedAt: timestamp("revokedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  ownerPrivateSessionExpiryIndex: index("owner_private_session_owner_expiry_idx").on(table.ownerOpenId, table.expiresAt),
}));

export type OwnerPrivateSession = typeof ownerPrivateSessions.$inferSelect;

/** Assisted email challenge records only a hash and lifecycle; delivery is an explicit later action. */
export const ownerAssistedEmailChallenges = mysqlTable("owner_assisted_email_challenges", {
  id: varchar("id", { length: 64 }).primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  factorType: mysqlEnum("factorType", ["personal_email", "kingstech_email"]).notNull(),
  codeHash: varchar("codeHash", { length: 64 }).notNull(),
  state: mysqlEnum("state", ["prepared", "sent", "verified", "expired", "cancelled", "locked"]).default("prepared").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  sentAt: timestamp("sentAt"),
  verifiedAt: timestamp("verifiedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  attemptCount: int("attemptCount").default(0).notNull(),
}, (table) => ({
  ownerAssistedChallengeOwnerStateIndex: index("owner_assisted_challenge_owner_state_idx").on(table.ownerOpenId, table.state, table.expiresAt),
}));

export type OwnerAssistedEmailChallenge = typeof ownerAssistedEmailChallenges.$inferSelect;

/** Short-lived WebAuthn registration or step-up challenge; no credential secret is stored here. */
export const ownerWebauthnChallenges = mysqlTable("owner_webauthn_challenges", {
  id: varchar("id", { length: 64 }).primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 128 }).notNull(),
  purpose: mysqlEnum("purpose", ["register_linked_device", "register_hardware_key", "step_up"]).notNull(),
  challenge: varchar("challenge", { length: 1024 }).notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  consumedAt: timestamp("consumedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  ownerWebauthnChallengeOwnerExpiryIndex: index("owner_webauthn_challenge_owner_expiry_idx").on(table.ownerOpenId, table.expiresAt),
}));

export type OwnerWebauthnChallenge = typeof ownerWebauthnChallenges.$inferSelect;
