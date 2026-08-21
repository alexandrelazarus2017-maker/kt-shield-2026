import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { parse as parseCookie } from "cookie";
import { createHeartbeatJob } from "./_core/heartbeat";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, ownerProcedure, protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { approveContentPackageByOwner, approveEditorialScenarioBrief, approveRestrictedRiskForEducation, approveShowcaseListing, attachMercadoPagoPreapprovalToIntent, createContentDraft, createContentDraftJob, createContentPackage, createEditorialExecutionJob, createInternalInteractiveVideo, createRestrictedRiskRecord, createSanitizedEditorialScenarioBrief, createSubscriptionCheckoutIntent, curateThreatArtifact, generateOwnerOfflineRecoveryCodes, getAdminSubscriptionSummary, getLaunchCampaignStatus, getOwnerRecoveryStatus, getStressTestForTenant, getStressTestVerificationForTenant, getSubscriptionCheckoutIntent, getThreatIntelligenceOperation, listContentDraftsForAdmin, listContentHubForAdmin, listInternalInteractiveVideos, listPublishedShowcaseListings, listShowcaseListingsForAdmin, listShowcaseMetricsForAdmin, listThreatArtifactsForAdmin, pauseShowcaseListing, persistPilotRun, publishShowcaseListing, recordShowcaseMetric, registerScheduledContentWindow, rejectContentPackageByOwner, removeShowcaseListing, requestShowcaseListing, startStressTestForTenant, updateContentDraftStatus, updateInternalInteractiveVideoStatus, upsertContentOperation, upsertThreatArtifact, upsertThreatIntelligenceOperation } from "./db";
import { z } from "zod";
import { getMercadoPagoStatus } from "./mercadoPagoStatus";
import { getMercadoLivreStatus } from "./mercadoLivreIntegration";
import { canActivateProduction, getLaunchBlockers, getLaunchConfig } from "./launchConfig";
import { createPendingMercadoPagoPreapproval } from "./mercadoPagoSubscription";
import { ENV } from "./_core/env";
import { collectAllowedThreatSources, getAllowedThreatSources, runPilotAnalysis } from "./aiPilot";
import { listMetaInboxMessagesForAdmin, updateMetaInboxMessageStatus } from "./db";
import { getContentPackageValidationError } from "../shared/contentHubPolicy";
import { getInternalInteractiveVideoValidationError } from "../shared/interactiveVideoPolicy";
import { getOwnerEmailDeliveryReadiness, loginPrivateOwner, OWNER_PRIVATE_COOKIE, prepareAssistedEmailChallenge, revokePrivateOwnerSession, setPrivateOwnerPassword, verifyAssistedEmailChallenge } from "./ownerPrivateAuth";
import { beginOwnerWebauthnRegistration, completeOwnerWebauthnRegistration, revokeOwnerPhysicalFactor } from "./ownerWebauthn";
import { PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY } from "./threatIntelligenceSchedule";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  launchCampaign: router({
    status: publicProcedure.query(() => getLaunchCampaignStatus()),
    adminSummary: adminProcedure.query(() => getAdminSubscriptionSummary()),
  }),
  stressTest: router({
    status: protectedProcedure.query(({ ctx }) => getStressTestForTenant(ctx.user.openId)),
    report: protectedProcedure.query(({ ctx }) => getStressTestVerificationForTenant(ctx.user.openId)),
    start: protectedProcedure.mutation(({ ctx }) => startStressTestForTenant(ctx.user.openId)),
  }),
  enrollment: router({
    createIntent: protectedProcedure.input(z.object({
      plan: z.enum(["Standard", "Professional", "Advanced"]),
      contractAccepted: z.literal(true),
    })).mutation(async ({ ctx, input }) => {
      const intent = await createSubscriptionCheckoutIntent({ tenantKey: ctx.user.openId, plan: input.plan });
      if (!intent) throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Não foi possível preparar a adesão. Tente novamente." });
      return {
        externalReference: intent.externalReference,
        plan: intent.plan,
        firstMonthPriceCents: intent.firstMonthPriceCents,
        recurringPriceCents: intent.recurringPriceCents,
        expiresAt: intent.expiresAt,
        checkoutInitiated: false,
      };
    }),
    getIntent: protectedProcedure.input(z.object({ externalReference: z.string().trim().min(24).max(128) }))
      .query(({ ctx, input }) => getSubscriptionCheckoutIntent(ctx.user.openId, input.externalReference)),
    createProviderCheckout: protectedProcedure.input(z.object({ externalReference: z.string().trim().min(24).max(128) }))
      .mutation(async ({ ctx, input }) => {
        const launch = getLaunchConfig();
        if (!canActivateProduction(launch)) {
          throw new TRPCError({ code: "PRECONDITION_FAILED", message: "O checkout automático permanece bloqueado até a validação do núcleo de inteligência, do retorno verificável do teste de estresse e dos gates promocionais, jurídicos e de eventos." });
        }
        const intent = await getSubscriptionCheckoutIntent(ctx.user.openId, input.externalReference);
        if (!intent || intent.expiresAt <= new Date()) throw new TRPCError({ code: "NOT_FOUND", message: "A intenção expirou. Crie uma nova adesão." });
        if (intent.providerCheckoutUrl) return { checkoutUrl: intent.providerCheckoutUrl, reused: true };
        const forwardedProtocol = ctx.req.header("x-forwarded-proto");
        const protocol = forwardedProtocol === "https" ? "https" : "https";
        const host = ctx.req.get("host");
        if (!host) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Não foi possível criar o retorno seguro do checkout." });
        const payerEmail = ctx.user.email?.trim();
        if (!payerEmail) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "É necessário um e-mail autenticado para preparar o checkout." });
        const preapproval = await createPendingMercadoPagoPreapproval({
          accessToken: ENV.mercadoPagoAccessToken,
          plan: intent.plan,
          externalReference: intent.externalReference,
          firstCyclePriceCents: intent.firstMonthPriceCents,
          backUrl: `${protocol}://${host}/assinatura`,
          payerEmail,
        });
        if (!preapproval.init_point) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "O provedor não retornou uma URL de checkout válida." });
        const attached = await attachMercadoPagoPreapprovalToIntent({
          tenantKey: ctx.user.openId,
          externalReference: intent.externalReference,
          preapprovalId: preapproval.id,
          checkoutUrl: preapproval.init_point,
        });
        if (!attached?.providerCheckoutUrl) throw new TRPCError({ code: "CONFLICT", message: "Não foi possível vincular o checkout à adesão." });
        return { checkoutUrl: attached.providerCheckoutUrl, reused: attached.providerPreapprovalId !== preapproval.id };
      }),
  }),
  aiPilot: router({
    analyze: adminProcedure.input(z.object({
      eventId: z.string().trim().min(1).max(128),
      merchantKey: z.string().trim().min(1).max(128),
      amountBand: z.enum(["none", "low", "medium", "high"]),
      currency: z.string().trim().min(1).max(8),
      paymentMethod: z.enum(["pix", "boleto", "card", "wallet", "unknown"]),
      providerState: z.enum(["approved", "pending", "rejected", "refunded", "chargeback", "unknown"]),
      velocityBand: z.enum(["none", "low", "medium", "high"]),
      technicalSignals: z.array(z.string().trim().max(80)).max(24),
      deliveryMismatch: z.boolean(),
    })).mutation(async ({ input }) => {
      const result = await runPilotAnalysis(input);
      await persistPilotRun({ eventId: input.eventId, minimizedInput: input, deterministic: result.deterministic, llm: result.llm, comparison: result.comparison });
      return result;
    }),
    allowedSources: adminProcedure.query(() => getAllowedThreatSources()),
    collectSources: adminProcedure.mutation(async () => {
      const artifacts = await collectAllowedThreatSources();
      for (const artifact of artifacts) await upsertThreatArtifact(artifact);
      return { collected: artifacts.length, mode: "manual_non_financial_collection" as const };
    }),
  }),
  threats: router({
    adminList: adminProcedure.query(() => listThreatArtifactsForAdmin()),
    curate: adminProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["curated", "archived"]) })).mutation(({ input }) => curateThreatArtifact(input.id, input.status)),
  }),
  metaInbox: router({
    adminList: adminProcedure.query(() => listMetaInboxMessagesForAdmin()),
    setStatus: adminProcedure.input(z.object({
      id: z.number().int().positive(),
      status: z.enum(["new", "in_review", "answered", "archived", "ignored"]),
    })).mutation(({ ctx, input }) => updateMetaInboxMessageStatus({ ...input, handledBy: ctx.user.openId })),
  }),
  contentDrafts: router({
    prepareSchedule: adminProcedure.input(z.object({ cron: z.string().regex(/^0 [0-9*/,-]+ [0-9*/,-]+ [0-9*/,-]+ [0-9*/,-]+ [0-9*/,-]+$/), name: z.string().trim().min(3).max(120) })).mutation(async ({ ctx, input }) => {
      const sessionToken = parseCookie(ctx.req.headers.cookie ?? "")[COOKIE_NAME] ?? "";
      if (!sessionToken) throw new TRPCError({ code: "UNAUTHORIZED", message: "Missing owner session" });
      const job = await createHeartbeatJob({ name: input.name, cron: input.cron, path: "/api/scheduled/content-window", description: "Register KT-Shield multichannel editorial windows without publishing" }, sessionToken);
      const saved = await createContentDraftJob({ ownerOpenId: ctx.user.openId, name: input.name, scheduleCronTaskUid: job.taskUid });
      return { taskUid: saved?.scheduleCronTaskUid ?? job.taskUid, nextExecutionAt: job.nextExecutionAt ?? null, requiresDeployBeforeActivation: true, publishAutomatically: false };
    }),
    adminList: adminProcedure.query(() => listContentDraftsForAdmin()),
    create: adminProcedure.input(z.object({ draftId: z.string().trim().min(1).max(120), channel: z.enum(["instagram", "facebook", "linkedin", "whatsapp", "site"]), format: z.enum(["video", "image", "carousel", "article", "checklist"]), title: z.string().trim().min(1).max(255), body: z.string().trim().min(1), cta: z.string().trim().min(1).max(255), sourceUrls: z.array(z.string().url()).max(8) })).mutation(({ input }) => createContentDraft({ ...input, sourceUrls: JSON.stringify(Array.from(new Set(input.sourceUrls))) })),
    setReviewStatus: adminProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["draft", "ready_for_review", "approved"]) })).mutation(({ input }) => updateContentDraftStatus(input.id, input.status)),
  }),
  contentHub: router({
    adminSnapshot: ownerProcedure.query(() => listContentHubForAdmin()),
    configure: ownerProcedure.input(z.object({
      timezone: z.literal("America/Sao_Paulo"),
      scheduleDescription: z.string().trim().min(12).max(255),
      imagesPerPackage: z.literal(3),
      videoRequiredEveryWindow: z.literal(true),
      automaticPublicationAuthorized: z.boolean(),
      enabled: z.boolean(),
    })).mutation(({ input }) => upsertContentOperation(input)),
    createPackage: ownerProcedure.input(z.object({
      packageKey: z.string().trim().min(5).max(128),
      slot: z.enum(["morning", "midday", "evening", "night"]),
      scheduledFor: z.coerce.date(),
      title: z.string().trim().min(3).max(255),
      caption: z.string().trim().min(12).max(2200),
      assets: z.array(z.object({
        assetType: z.enum(["image", "video"]),
        position: z.number().int().min(1).max(3),
        storageUrl: z.string().url(),
        altText: z.string().trim().min(8).max(1000),
        hasNarration: z.boolean().default(false),
        isInteractiveEducational: z.boolean().default(false),
      })).min(3).max(4),
      channels: z.array(z.object({ channel: z.enum(["instagram", "facebook", "tiktok", "kwai", "other"]) })).min(1).max(5),
    })).mutation(async ({ ctx, input }) => {
      const validationError = getContentPackageValidationError({
        slot: input.slot,
        assets: input.assets,
        channels: input.channels.map((delivery) => delivery.channel),
      });
      if (validationError) throw new TRPCError({ code: "BAD_REQUEST", message: validationError });
      return createContentPackage({ ...input, createdBy: ctx.user.openId });
    }),
    approvePackage: ownerProcedure.input(z.object({ id: z.number().int().positive(), stepUpToken: z.string().trim().min(32).max(512).optional() }))
      .mutation(({ ctx, input }) => approveContentPackageByOwner({ ...input, ownerOpenId: ctx.user.openId })),
    rejectPackage: ownerProcedure.input(z.object({ id: z.number().int().positive(), reason: z.string().trim().max(500).optional() }))
      .mutation(({ ctx, input }) => rejectContentPackageByOwner({ ...input, ownerOpenId: ctx.user.openId })),
    setDeliveryStatus: ownerProcedure.input(z.object({
      id: z.number().int().positive(),
      status: z.enum(["pending", "skipped", "blocked", "failed"]),
      detail: z.string().trim().max(1000).optional(),
    })).mutation(() => {
      throw new TRPCError({ code: "PRECONDITION_FAILED", message: "A edição manual de entregas está bloqueada enquanto a aprovação editorial é implantada." });
    }),
    registerCurrentWindow: ownerProcedure.mutation(({ ctx }) => registerScheduledContentWindow({ taskUid: `admin-${ctx.user.openId}`, manual: true })),
  }),
  interactiveVideos: router({
    list: ownerProcedure.query(() => listInternalInteractiveVideos()),
    register: ownerProcedure.input(z.object({
      videoKey: z.string().trim().min(5).max(128),
      title: z.string().trim().min(3).max(255),
      description: z.string().trim().min(12).max(2000),
      storageUrl: z.string().trim().min(16).max(2000),
      durationSeconds: z.number().int().min(1).max(180).optional(),
      hasNarration: z.literal(true),
      isInteractiveEducational: z.literal(true),
    })).mutation(async ({ ctx, input }) => {
      const validationError = getInternalInteractiveVideoValidationError(input);
      if (validationError) throw new TRPCError({ code: "BAD_REQUEST", message: validationError });
      return createInternalInteractiveVideo({ ...input, createdBy: ctx.user.openId });
    }),
    setStatus: ownerProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["internal_draft", "needs_revision", "archived"]) }))
      .mutation(({ input }) => updateInternalInteractiveVideoStatus(input)),
  }),
  ownerConsole: router({
    launchReadiness: ownerProcedure.query(() => {
      const launch = getLaunchConfig();
      return {
        productionReady: canActivateProduction(launch),
        blockers: getLaunchBlockers(launch),
      };
    }),
    threatIntelligenceStatus: ownerProcedure.query(() => getThreatIntelligenceOperation(PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY)),
    configureThreatIntelligence: ownerProcedure.input(z.object({
      scheduleCronTaskUid: z.string().trim().min(8).max(65).nullable(),
      enabled: z.boolean(),
    })).mutation(({ input }) => upsertThreatIntelligenceOperation({
      operationKey: PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY,
      scheduleCronTaskUid: input.scheduleCronTaskUid,
      enabled: input.enabled,
    })),
    recoveryStatus: ownerProcedure.query(({ ctx }) => getOwnerRecoveryStatus(ctx.user.openId)),
    generateOfflineCodes: ownerProcedure.input(z.object({ stepUpToken: z.string().trim().min(32).max(512), count: z.number().int().min(1).max(20).optional() }))
      .mutation(({ ctx, input }) => generateOwnerOfflineRecoveryCodes({ ...input, ownerOpenId: ctx.user.openId })),
    beginWebauthnRegistration: ownerProcedure.input(z.object({ factorType: z.enum(["linked_device", "hardware_key"]), stepUpToken: z.string().trim().min(32).max(512) }))
      .mutation(({ ctx, input }) => beginOwnerWebauthnRegistration({ ...input, ownerOpenId: ctx.user.openId, origin: ENV.publicSiteOrigin })),
    completeWebauthnRegistration: ownerProcedure.input(z.object({ factorType: z.enum(["linked_device", "hardware_key"]), stepUpToken: z.string().trim().min(32).max(512), challengeId: z.string().uuid(), response: z.any() }))
      .mutation(({ ctx, input }) => completeOwnerWebauthnRegistration({ ...input, ownerOpenId: ctx.user.openId, origin: ENV.publicSiteOrigin })),
    revokePhysicalFactor: ownerProcedure.input(z.object({ factorType: z.enum(["linked_device", "hardware_key"]), stepUpToken: z.string().trim().min(32).max(512) }))
      .mutation(({ ctx, input }) => revokeOwnerPhysicalFactor({ ...input, ownerOpenId: ctx.user.openId })),
  }),
  ownerPrivate: router({
    deliveryReadiness: publicProcedure.query(() => getOwnerEmailDeliveryReadiness()),
    prepareAssistedChallenge: publicProcedure.input(z.object({ factorType: z.enum(["personal_email", "kingstech_email"]) }))
      .mutation(({ input }) => prepareAssistedEmailChallenge({ ownerOpenId: ENV.ownerOpenId, factorType: input.factorType })),
    verifyAssistedChallenge: publicProcedure.input(z.object({ challengeId: z.string().uuid(), code: z.string().regex(/^\d{6}$/) }))
      .mutation(({ input }) => verifyAssistedEmailChallenge({ ...input, ownerOpenId: ENV.ownerOpenId })),
    setPassword: publicProcedure.input(z.object({ challengeId: z.string().uuid(), password: z.string().min(12).max(256) }))
      .mutation(async ({ ctx, input }) => {
        const result = await setPrivateOwnerPassword({ ...input, ownerOpenId: ENV.ownerOpenId });
        if (!result.updated) return result;
        const login = await loginPrivateOwner({ ownerOpenId: ENV.ownerOpenId, password: input.password });
        if (!login.authenticated) return { updated: false as const, reason: login.reason };
        ctx.res.cookie(OWNER_PRIVATE_COOKIE, login.session.token, { ...getSessionCookieOptions(ctx.req), maxAge: login.session.expiresAt.getTime() - Date.now() });
        return { updated: true as const };
      }),
    login: publicProcedure.input(z.object({ password: z.string().min(12).max(256) }))
      .mutation(async ({ ctx, input }) => {
        const result = await loginPrivateOwner({ ownerOpenId: ENV.ownerOpenId, password: input.password });
        if (!result.authenticated) return result;
        ctx.res.cookie(OWNER_PRIVATE_COOKIE, result.session.token, { ...getSessionCookieOptions(ctx.req), maxAge: result.session.expiresAt.getTime() - Date.now() });
        return { authenticated: true as const };
      }),
    logout: publicProcedure.mutation(async ({ ctx }) => {
      const token = parseCookie(ctx.req.headers.cookie ?? "")[OWNER_PRIVATE_COOKIE];
      await revokePrivateOwnerSession(token);
      ctx.res.clearCookie(OWNER_PRIVATE_COOKIE, getSessionCookieOptions(ctx.req));
      return { loggedOut: true as const };
    }),
  }),
  editorialGovernance: router({
    createRestrictedRisk: ownerProcedure.input(z.object({
      recordKey: z.string().trim().min(5).max(128),
      riskBand: z.enum(["low", "medium", "high", "unknown"]),
      confidencePercent: z.number().int().min(0).max(100),
      restrictedPayload: z.record(z.string(), z.unknown()),
    })).mutation(({ ctx, input }) => createRestrictedRiskRecord({ ...input, createdBy: ctx.user.openId })),
    approveRiskForEducation: ownerProcedure.input(z.object({ id: z.number().int().positive(), stepUpToken: z.string().trim().min(32).max(512) }))
      .mutation(({ ctx, input }) => approveRestrictedRiskForEducation({ ...input, ownerOpenId: ctx.user.openId })),
    createSanitizedBrief: ownerProcedure.input(z.object({
      briefKey: z.string().trim().min(5).max(128),
      restrictedRecordId: z.number().int().positive(),
      brief: z.object({
        theme: z.string().trim().min(8).max(180),
        objective: z.string().trim().min(12).max(500),
        fictionalScenario: z.string().trim().min(20).max(4000),
        institutionalTone: z.string().trim().min(3).max(120),
        languageLimits: z.array(z.string().trim().min(3).max(180)).min(1).max(16),
        prohibitedElements: z.array(z.string().trim().min(3).max(180)).min(1).max(16),
      }).strict(),
    })).mutation(({ ctx, input }) => createSanitizedEditorialScenarioBrief({ ...input, createdBy: ctx.user.openId })),
    approveBriefForExecution: ownerProcedure.input(z.object({ id: z.number().int().positive(), stepUpToken: z.string().trim().min(32).max(512) }))
      .mutation(({ ctx, input }) => approveEditorialScenarioBrief({ ...input, ownerOpenId: ctx.user.openId })),
    createIsolatedExecution: ownerProcedure.input(z.object({ jobKey: z.string().trim().min(5).max(128), briefId: z.number().int().positive() }))
      .mutation(({ ctx, input }) => createEditorialExecutionJob({ ...input, createdBy: ctx.user.openId })),
  }),
  integrations: router({
    status: adminProcedure.query(() => {
      const launch = getLaunchConfig();
      const productionReady = canActivateProduction(launch);
      return {
        mercadoPago: getMercadoPagoStatus({
        accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN,
        publicKey: process.env.MERCADO_PAGO_PUBLIC_KEY,
        webhookSecret: process.env.MERCADO_PAGO_WEBHOOK_SECRET,
        directSignupUrl: launch.plans.Standard.checkoutUrl,
        processingEnabled: launch.mercadoPago.enabled && productionReady,
        }),
        mercadoPagoCheckoutConfigured: Object.values(launch.plans).every(plan => Boolean(plan.checkoutUrl)),
        mercadoPagoWebhookConfigured: Boolean(process.env.MERCADO_PAGO_WEBHOOK_SECRET),
        mercadoLivre: getMercadoLivreStatus({
        clientId: process.env.MERCADO_LIVRE_CLIENT_ID,
        clientSecret: process.env.MERCADO_LIVRE_CLIENT_SECRET,
        redirectUri: process.env.MERCADO_LIVRE_REDIRECT_URI,
        apiBaseUrl: process.env.MERCADO_LIVRE_API_BASE_URL,
        enabled: launch.mercadoLivre.enabled && productionReady,
        }),
        mercadoLivreConfigured: launch.mercadoLivre.configured,
        metaWebhookConfigured: launch.meta.configured,
        metaCaptureEnabled: ENV.metaPersistEvents && ENV.metaControlPlaneApproved,
        metaProcessingEnabled: launch.meta.enabled && productionReady,
        secretsExposed: false,
        launch: { productionReady, blockers: getLaunchBlockers(launch), planUrlsConfigured: Object.values(launch.plans).every(plan => Boolean(plan.checkoutUrl)) },
      };
    }),
  }),
  showcase: router({
    listPublished: publicProcedure.query(() => listPublishedShowcaseListings()),
    adminList: adminProcedure.query(() => listShowcaseListingsForAdmin()),
    adminMetrics: adminProcedure.query(() => listShowcaseMetricsForAdmin()),
    trackView: publicProcedure.input(z.object({ id: z.number().int().positive() })).mutation(({ input }) => recordShowcaseMetric(input.id, "view")),
    trackClick: publicProcedure.input(z.object({ id: z.number().int().positive() })).mutation(({ input }) => recordShowcaseMetric(input.id, "click")),
    requestPublication: protectedProcedure.input(z.object({
      sellerDisplayName: z.string().trim().min(2).max(191),
      productTitle: z.string().trim().min(2).max(255),
      productDescription: z.string().trim().min(10).max(2000),
      category: z.string().trim().max(120).optional(),
      imageUrl: z.string().url().refine(url => url.startsWith("https://"), "imageUrl must use HTTPS").optional(),
      officialUrl: z.string().url().refine(url => url.startsWith("https://"), "officialUrl must use HTTPS"),
      consentVersion: z.string().trim().min(1).max(64),
      startsAt: z.date().optional(),
      expiresAt: z.date().optional(),
    })).mutation(({ ctx, input }) => requestShowcaseListing({
      tenantKey: ctx.user.openId,
      sellerDisplayName: input.sellerDisplayName,
      productTitle: input.productTitle,
      productDescription: input.productDescription,
      category: input.category,
      imageUrl: input.imageUrl,
      officialUrl: input.officialUrl,
      consentVersion: input.consentVersion,
      consentedAt: new Date(),
      startsAt: input.startsAt,
      expiresAt: input.expiresAt,
    })),
    approve: adminProcedure.input(z.object({ id: z.number().int().positive(), imageUrl: z.string().url().optional() })).mutation(({ input }) => approveShowcaseListing(input.id, input.imageUrl)),
    publish: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(({ input }) => publishShowcaseListing(input.id)),
    pause: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(({ input }) => pauseShowcaseListing(input.id)),
    remove: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(({ input }) => removeShowcaseListing(input.id)),
  }),

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
