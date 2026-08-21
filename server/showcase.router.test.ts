import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

const { approveShowcaseListing, createMercadoLivreOAuthState, consumeMercadoLivreOAuthState, getAdminSubscriptionSummary, getStressTestForTenant, getStressTestVerificationForTenant, listPublishedShowcaseListings, listShowcaseMetricsForAdmin, publishShowcaseListing, recordShowcaseMetric, removeShowcaseListing, requestShowcaseListing, reserveMercadoLivreNotification, startStressTestForTenant } = vi.hoisted(() => ({
  approveShowcaseListing: vi.fn(),
  createMercadoLivreOAuthState: vi.fn(),
  consumeMercadoLivreOAuthState: vi.fn(),
  getAdminSubscriptionSummary: vi.fn(),
  getStressTestForTenant: vi.fn(),
  getStressTestVerificationForTenant: vi.fn(),
  listPublishedShowcaseListings: vi.fn(),
  listShowcaseMetricsForAdmin: vi.fn(),
  publishShowcaseListing: vi.fn(),
  recordShowcaseMetric: vi.fn(),
  removeShowcaseListing: vi.fn(),
  requestShowcaseListing: vi.fn(),
  reserveMercadoLivreNotification: vi.fn(),
  startStressTestForTenant: vi.fn(),
}));

vi.mock("./db", () => ({
  approveShowcaseListing,
  createMercadoLivreOAuthState,
  consumeMercadoLivreOAuthState,
  getAdminSubscriptionSummary,
  getStressTestForTenant,
  getStressTestVerificationForTenant,
  listPublishedShowcaseListings,
  listShowcaseMetricsForAdmin,
  publishShowcaseListing,
  recordShowcaseMetric,
  removeShowcaseListing,
  requestShowcaseListing,
  reserveMercadoLivreNotification,
  startStressTestForTenant,
}));

import { appRouter } from "./routers";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  return {
    user: {
      id: 2,
      openId: "regular-user",
      email: "user@example.com",
      name: "User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function createAdminContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "admin-user",
      email: "admin@example.com",
      name: "Admin",
      loginMethod: "manus",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("showcase.listPublished", () => {
  beforeEach(() => {
    getAdminSubscriptionSummary.mockReset();
    getAdminSubscriptionSummary.mockResolvedValue({ campaignKey: "launch-100-2026", source: "database", byPlan: { Standard: 0, Professional: 0, Advanced: 0 }, byMonth: [] });
    listPublishedShowcaseListings.mockReset();
    listShowcaseMetricsForAdmin.mockReset();
    listShowcaseMetricsForAdmin.mockResolvedValue([]);
    recordShowcaseMetric.mockReset();
    recordShowcaseMetric.mockResolvedValue(true);
    approveShowcaseListing.mockReset();
    approveShowcaseListing.mockResolvedValue(false);
    publishShowcaseListing.mockReset();
    publishShowcaseListing.mockResolvedValue(false);
    removeShowcaseListing.mockReset();
    removeShowcaseListing.mockResolvedValue(false);
    requestShowcaseListing.mockReset();
    requestShowcaseListing.mockResolvedValue({ insertId: 1 });
    getStressTestForTenant.mockReset();
    getStressTestForTenant.mockResolvedValue(null);
    getStressTestVerificationForTenant.mockReset();
    getStressTestVerificationForTenant.mockResolvedValue(null);
    startStressTestForTenant.mockReset();
    startStressTestForTenant.mockResolvedValue({ id: 1, tenantKey: "regular-user", experiencePlan: "Advanced", status: "active", startsAt: new Date("2026-08-14T12:00:00.000Z"), expiresAt: new Date("2026-08-14T14:00:00.000Z"), createdAt: new Date(), updatedAt: new Date() });
  });

  it("requires authentication and keeps stress-test sessions isolated by tenant", async () => {
    await expect(appRouter.createCaller(createPublicContext()).stressTest.start()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    const session = await appRouter.createCaller(createUserContext()).stressTest.start();
    expect(session).toMatchObject({ tenantKey: "regular-user", experiencePlan: "Advanced", status: "active" });
    expect(startStressTestForTenant).toHaveBeenCalledWith("regular-user");
    await appRouter.createCaller(createUserContext()).stressTest.status();
    expect(getStressTestForTenant).toHaveBeenCalledWith("regular-user");
  });

  it("keeps the verification report isolated to the authenticated tenant", async () => {
    getStressTestVerificationForTenant.mockResolvedValue({
      state: "available",
      outcome: "inconclusive",
      scopeObserved: ["Sessão concluída."],
      evidenceProcessed: ["Nenhuma evidência de cliente."],
      findings: ["Sem observação suficiente."],
      uncertainties: ["Integração não conectada."],
      recommendations: ["Validar integração autorizada."],
      generatedAt: new Date(),
    });
    await expect(appRouter.createCaller(createPublicContext()).stressTest.report()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(appRouter.createCaller(createUserContext()).stressTest.report()).resolves.toMatchObject({ state: "available" });
    expect(getStressTestVerificationForTenant).toHaveBeenCalledWith("regular-user");
  });

  it("rejects publishing for a public caller", async () => {
    await expect(appRouter.createCaller(createPublicContext()).showcase.publish({ id: 11 })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("accepts the protected mutation for an admin caller", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    await expect(caller.showcase.publish({ id: 11 })).resolves.toBe(false);
  });

  it("keeps approval, publication and removal behind the admin procedure", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    await expect(caller.showcase.approve({ id: 11, imageUrl: "https://example.com/approved.png" })).resolves.toBe(false);
    await expect(caller.showcase.publish({ id: 11 })).resolves.toBe(false);
    await expect(caller.showcase.remove({ id: 11 })).resolves.toBe(false);
  });

  it("requires an authenticated seller to request publication", async () => {
    await expect(appRouter.createCaller(createPublicContext()).showcase.requestPublication({
      sellerDisplayName: "Loja participante",
      productTitle: "Bola de futebol",
      productDescription: "Descrição aprovada para o catálogo.",
      officialUrl: "https://example.com/anuncio",
      consentVersion: "showcase-v1",
    })).rejects.toMatchObject({ code: "UNAUTHORIZED" });

    await expect(appRouter.createCaller(createAdminContext()).showcase.requestPublication({
      sellerDisplayName: "Loja participante",
      productTitle: "Bola de futebol",
      productDescription: "Descrição aprovada para o catálogo.",
      officialUrl: "https://example.com/anuncio",
      consentVersion: "showcase-v1",
    })).resolves.toEqual({ insertId: 1 });
    expect(requestShowcaseListing).toHaveBeenCalledWith(expect.objectContaining({
      tenantKey: "admin-user",
      consentVersion: "showcase-v1",
      consentedAt: expect.any(Date),
    }));
  });

  it("tracks only public metric actions through the public router contract", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(caller.showcase.trackView({ id: 11 })).resolves.toBe(true);
    await expect(caller.showcase.trackClick({ id: 11 })).resolves.toBe(true);
    expect(recordShowcaseMetric).toHaveBeenNthCalledWith(1, 11, "view");
    expect(recordShowcaseMetric).toHaveBeenNthCalledWith(2, 11, "click");
  });

  it("keeps integration status private and secret-free", async () => {
    await expect(appRouter.createCaller(createPublicContext()).integrations.status()).rejects.toMatchObject({ code: "FORBIDDEN" });
    const result = await appRouter.createCaller(createAdminContext()).integrations.status();
    expect(result.secretsExposed).toBe(false);
    expect(Object.keys(result)).not.toEqual(expect.arrayContaining(["token", "secret", "clientSecret"]));
  });

  it("keeps customer summary behind the admin procedure", async () => {
    getAdminSubscriptionSummary.mockResolvedValue({
      campaignKey: "launch-100-2026",
      source: "database",
      byPlan: { Standard: 70, Professional: 200, Advanced: 1000 },
      byMonth: [{ month: "2026-08", confirmedCount: 1270 }],
    });
    await expect(appRouter.createCaller(createPublicContext()).launchCampaign.adminSummary()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(appRouter.createCaller(createUserContext()).launchCampaign.adminSummary()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(appRouter.createCaller(createAdminContext()).launchCampaign.adminSummary()).resolves.toMatchObject({
      byPlan: { Standard: 70, Professional: 200, Advanced: 1000 },
    });
  });

  it("keeps aggregated metrics behind the admin procedure", async () => {
    listShowcaseMetricsForAdmin.mockResolvedValue([{ id: 1, listingId: 11, dayKey: "2026-08-13", viewCount: 2, clickCount: 1 }]);
    await expect(appRouter.createCaller(createPublicContext()).showcase.adminMetrics()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(appRouter.createCaller(createAdminContext()).showcase.adminMetrics()).resolves.toHaveLength(1);
  });

  it("returns only the public catalog contract", async () => {
    listPublishedShowcaseListings.mockResolvedValue([
      {
        id: 11,
        sellerDisplayName: "Loja participante",
        productTitle: "Bola de futebol",
        productDescription: "Descrição aprovada.",
        category: "Esportes",
        imageUrl: "https://example.com/bola.png",
        officialUrl: "https://example.com/anuncio",
        startsAt: null,
        expiresAt: null,
      },
    ]);

    const result = await appRouter.createCaller(createPublicContext()).showcase.listPublished();

    expect(result[0]).toMatchObject({ id: 11, productTitle: "Bola de futebol" });
    expect(Object.keys(result[0] ?? {})).not.toEqual(expect.arrayContaining([
      "tenantKey",
      "status",
      "consentVersion",
      "consentedAt",
      "approvedAt",
      "riskScore",
      "buyerAddress",
    ]));
  });
});
