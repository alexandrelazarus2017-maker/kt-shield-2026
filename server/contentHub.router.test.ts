import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

const { approveContentPackageByOwner, createContentPackage, listContentHubForAdmin, rejectContentPackageByOwner, upsertContentOperation } = vi.hoisted(() => ({
  approveContentPackageByOwner: vi.fn(),
  createContentPackage: vi.fn(),
  listContentHubForAdmin: vi.fn(),
  rejectContentPackageByOwner: vi.fn(),
  upsertContentOperation: vi.fn(),
}));

vi.mock("./db", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./db")>()),
  approveContentPackageByOwner,
  createContentPackage,
  listContentHubForAdmin,
  rejectContentPackageByOwner,
  upsertContentOperation,
}));

import { ENV } from "./_core/env";
import { appRouter } from "./routers";

function createContext(options: { privateOwner?: boolean; userOpenId?: string | null } = {}): TrpcContext {
  const userOpenId = options.userOpenId === undefined ? ENV.ownerOpenId : options.userOpenId;
  return {
    user: userOpenId ? {
      id: 1,
      openId: userOpenId,
      email: "owner@example.com",
      name: "Proprietário",
      loginMethod: "manus",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    } : null,
    privateOwnerOpenId: options.privateOwner ? ENV.ownerOpenId : undefined,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

const completePackage = () => ({
  packageKey: "router-check-2026-08-20-night",
  slot: "night" as const,
  scheduledFor: new Date("2026-08-20T03:00:00.000Z"),
  title: "Atenção aos pequenos sinais na compra online",
  caption: "Conteúdo institucional fictício, sem preço, URL ou promessa de resultado.",
  assets: [
    { assetType: "image" as const, position: 1, storageUrl: "https://files.manuscdn.com/one.png", altText: "Escudo tecnológico abstrato em uma operação de compras online organizada.", hasNarration: false, isInteractiveEducational: false },
    { assetType: "image" as const, position: 2, storageUrl: "https://files.manuscdn.com/two.png", altText: "Pessoa revisando informações de uma compra digital com atenção e calma.", hasNarration: false, isInteractiveEducational: false },
    { assetType: "image" as const, position: 3, storageUrl: "https://files.manuscdn.com/three.png", altText: "Painel abstrato representa uma jornada de e-commerce com decisões conscientes.", hasNarration: false, isInteractiveEducational: false },
    { assetType: "video" as const, position: 1, storageUrl: "https://files.manuscdn.com/video.mp4", altText: "Vídeo institucional curto apresenta uma jornada de e-commerce consciente.", hasNarration: true, isInteractiveEducational: true },
  ],
  channels: [{ channel: "instagram" as const }, { channel: "facebook" as const }],
});

describe("contentHub authenticated flow", () => {
  let hubSnapshot: Awaited<ReturnType<typeof listContentHubForAdmin>>;

  beforeEach(() => {
    vi.clearAllMocks();
    hubSnapshot = {
      operation: { enabled: true, automaticPublicationAuthorized: false },
      packages: [{ id: 19, packageKey: "router-check-2026-08-20-night", status: "ready_for_review" }],
      assets: [{ packageId: 19, assetType: "image", position: 1, status: "ready" }],
      deliveries: [{ id: 27, packageId: 19, channel: "instagram", status: "pending" }],
      approvalEvents: [{ packageId: 19, action: "submitted" }],
    };
    listContentHubForAdmin.mockImplementation(async () => hubSnapshot);
    createContentPackage.mockResolvedValue({ id: 19, packageKey: "router-check-2026-08-20-night", status: "ready_for_review" });
    approveContentPackageByOwner.mockImplementation(async ({ id, ownerOpenId }) => {
      hubSnapshot = {
        ...hubSnapshot,
        packages: hubSnapshot.packages.map((item) => item.id === id ? { ...item, status: "approved", approvedBy: ownerOpenId } : item),
        approvalEvents: [{ packageId: id, action: "approved", actorOpenId: ownerOpenId }, ...hubSnapshot.approvalEvents],
      };
      return { id, status: "approved", approvedBy: ownerOpenId };
    });
    rejectContentPackageByOwner.mockImplementation(async ({ id, ownerOpenId, reason }) => {
      hubSnapshot = {
        ...hubSnapshot,
        packages: hubSnapshot.packages.map((item) => item.id === id ? { ...item, status: "rejected", rejectedBy: ownerOpenId, rejectionReason: reason } : item),
        approvalEvents: [{ packageId: id, action: "rejected", actorOpenId: ownerOpenId, detail: reason }, ...hubSnapshot.approvalEvents],
      };
      return { id, status: "rejected", rejectedBy: ownerOpenId, rejectionReason: reason };
    });
    upsertContentOperation.mockResolvedValue({ enabled: true, automaticPublicationAuthorized: false });
  });

  it("rejects the central for a caller without the owner identity", async () => {
    await expect(appRouter.createCaller(createContext({ userOpenId: null })).contentHub.adminSnapshot())
      .rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("allows the private-owner identity to inspect, configure and create a complete package for review", async () => {
    const caller = appRouter.createCaller(createContext({ privateOwner: true, userOpenId: null }));

    await expect(caller.contentHub.adminSnapshot()).resolves.toMatchObject({
      packages: [expect.objectContaining({ status: "ready_for_review" })],
      deliveries: [expect.objectContaining({ channel: "instagram", status: "pending" })],
    });
    await expect(caller.contentHub.configure({
      timezone: "America/Sao_Paulo",
      scheduleDescription: "00:00, 06:00, 12:00 e 18:00 com revisão humana",
      imagesPerPackage: 3,
      videoRequiredEveryWindow: true,
      automaticPublicationAuthorized: false,
      enabled: true,
    })).resolves.toMatchObject({ enabled: true, automaticPublicationAuthorized: false });
    await expect(caller.contentHub.createPackage(completePackage())).resolves.toMatchObject({
      id: 19,
      status: "ready_for_review",
    });

    expect(createContentPackage).toHaveBeenCalledWith(expect.objectContaining({
      packageKey: "router-check-2026-08-20-night",
      createdBy: ENV.ownerOpenId,
      assets: expect.arrayContaining([expect.objectContaining({ assetType: "video", position: 1 })]),
      channels: [{ channel: "instagram" }, { channel: "facebook" }],
    }));
    expect(upsertContentOperation).toHaveBeenCalledWith(expect.objectContaining({
      enabled: true,
      automaticPublicationAuthorized: false,
    }));
  });

  it("persists approval or rejection state in the next owner snapshot without unlocking publication", async () => {
    const caller = appRouter.createCaller(createContext({ privateOwner: true, userOpenId: null }));
    const stepUpToken = "a".repeat(32);

    await expect(caller.contentHub.approvePackage({ id: 19, stepUpToken })).resolves.toMatchObject({ status: "approved" });
    await expect(caller.contentHub.adminSnapshot()).resolves.toMatchObject({
      packages: [expect.objectContaining({ id: 19, status: "approved", approvedBy: ENV.ownerOpenId })],
      deliveries: [expect.objectContaining({ channel: "instagram", status: "pending" })],
    });
    expect(approveContentPackageByOwner).toHaveBeenCalledWith({ id: 19, stepUpToken, ownerOpenId: ENV.ownerOpenId });

    await expect(caller.contentHub.rejectPackage({ id: 19, reason: "Ajustar a narrativa antes da decisão." })).resolves.toMatchObject({ status: "rejected" });
    await expect(caller.contentHub.adminSnapshot()).resolves.toEqual(expect.objectContaining({
      packages: [expect.objectContaining({ id: 19, status: "rejected", rejectedBy: ENV.ownerOpenId })],
      approvalEvents: expect.arrayContaining([expect.objectContaining({ action: "rejected" })]),
    }));
    expect(rejectContentPackageByOwner).toHaveBeenCalledWith(expect.objectContaining({
      id: 19,
      ownerOpenId: ENV.ownerOpenId,
    }));
  });

  it("reflects a newly created complete package and its later review states in sequential owner snapshots", async () => {
    const caller = appRouter.createCaller(createContext({ privateOwner: true, userOpenId: null }));
    const input = { ...completePackage(), packageKey: "router-persisted-2026-08-20-midday", slot: "midday" as const };
    hubSnapshot = { operation: { enabled: true, automaticPublicationAuthorized: false }, packages: [], assets: [], deliveries: [], approvalEvents: [] };
    createContentPackage.mockImplementationOnce(async (created) => {
      const id = 41;
      hubSnapshot = {
        ...hubSnapshot,
        packages: [{ id, packageKey: created.packageKey, status: "ready_for_review", approvalRequired: true }],
        assets: created.assets.map((asset) => ({ packageId: id, ...asset, status: "ready" })),
        deliveries: created.channels.map((delivery, index) => ({ id: index + 90, packageId: id, channel: delivery.channel, status: "pending" })),
        approvalEvents: [{ packageId: id, action: "submitted", actorOpenId: ENV.ownerOpenId }],
      };
      return { id, packageKey: created.packageKey, status: "ready_for_review" };
    });

    await expect(caller.contentHub.createPackage(input)).resolves.toMatchObject({ id: 41, status: "ready_for_review" });
    await expect(caller.contentHub.adminSnapshot()).resolves.toMatchObject({
      packages: [expect.objectContaining({ id: 41, packageKey: input.packageKey, status: "ready_for_review" })],
      assets: expect.arrayContaining([
        expect.objectContaining({ packageId: 41, assetType: "image", position: 1, status: "ready" }),
        expect.objectContaining({ packageId: 41, assetType: "video", position: 1, status: "ready" }),
      ]),
      deliveries: expect.arrayContaining([
        expect.objectContaining({ packageId: 41, channel: "instagram", status: "pending" }),
        expect.objectContaining({ packageId: 41, channel: "facebook", status: "pending" }),
      ]),
    });

    await expect(caller.contentHub.approvePackage({ id: 41, stepUpToken: "b".repeat(32) })).resolves.toMatchObject({ status: "approved" });
    await expect(caller.contentHub.adminSnapshot()).resolves.toMatchObject({
      packages: [expect.objectContaining({ id: 41, status: "approved", approvedBy: ENV.ownerOpenId })],
      deliveries: expect.arrayContaining([expect.objectContaining({ packageId: 41, status: "pending" })]),
    });

    await expect(caller.contentHub.rejectPackage({ id: 41, reason: "Revisão humana solicitou ajustes." })).resolves.toMatchObject({ status: "rejected" });
    await expect(caller.contentHub.adminSnapshot()).resolves.toMatchObject({
      packages: [expect.objectContaining({ id: 41, status: "rejected", rejectionReason: "Revisão humana solicitou ajustes." })],
      approvalEvents: expect.arrayContaining([expect.objectContaining({ packageId: 41, action: "rejected" })]),
    });
  });

  it("keeps manual delivery mutation blocked while the approved publication path is not deployed", async () => {
    const caller = appRouter.createCaller(createContext({ privateOwner: true, userOpenId: null }));
    await expect(caller.contentHub.setDeliveryStatus({ id: 27, status: "pending" }))
      .rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
  });
});
