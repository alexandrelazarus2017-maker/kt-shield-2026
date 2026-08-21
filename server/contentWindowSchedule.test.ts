import { beforeEach, describe, expect, it, vi } from "vitest";

const { authenticateRequest, registerScheduledContentWindow, completeScheduledContentWindow } = vi.hoisted(() => ({
  authenticateRequest: vi.fn(),
  registerScheduledContentWindow: vi.fn(),
  completeScheduledContentWindow: vi.fn(),
}));

vi.mock("./_core/sdk", () => ({ sdk: { authenticateRequest } }));
vi.mock("./db", () => ({ registerScheduledContentWindow, completeScheduledContentWindow }));

import { handleContentWindowReport, handleContentWindowSchedule } from "./contentWindowSchedule";

const verifiedAssets = () => [
  ...[1, 2, 3].map((position) => ({ assetType: "image" as const, position, storageUrl: `https://files.manuscdn.com/editorial/${position}.png`, altText: `Descrição acessível da imagem institucional número ${position}.`, hasNarration: false, isInteractiveEducational: false })),
  { assetType: "video" as const, position: 1, storageUrl: "https://files.manuscdn.com/editorial/video.mp4", altText: "Vídeo institucional curto com locução e interação educativa de segurança.", hasNarration: true, isInteractiveEducational: true },
];

const sampleReport = (overrides: Record<string, unknown> = {}) => ({
  packageKey: "kingstech-2026-08-19-night",
  title: "Visibilidade e resposta",
  caption: "Registro institucional do pacote noturno, sem chamadas comerciais.",
  assets: verifiedAssets(),
  packageStatus: "ready",
  deliveries: [{ channel: "instagram", status: "pending", detail: "Aguardando aprovação do proprietário." }],
  ...overrides,
});

describe("content window scheduled callback", () => {
  beforeEach(() => vi.clearAllMocks());

  it("rejects callers that are not a scheduled task", async () => {
    authenticateRequest.mockResolvedValue({ isCron: false });
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    await handleContentWindowSchedule({} as never, res as never);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(registerScheduledContentWindow).not.toHaveBeenCalled();
  });

  it("records the window without publishing externally", async () => {
    authenticateRequest.mockResolvedValue({ isCron: true, taskUid: "task_1" });
    registerScheduledContentWindow.mockResolvedValue({ registered: true, packageKey: "kingstech-2026-08-19-night", slot: "night", channels: ["instagram", "facebook", "tiktok", "kwai"] });
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    await handleContentWindowSchedule({ originalUrl: "/api/scheduled/content-window" } as never, res as never);
    expect(registerScheduledContentWindow).toHaveBeenCalledWith(expect.objectContaining({ taskUid: "task_1", runAt: expect.any(Date) }));
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ ok: true, registered: true, published: false }));
  });

  it("rejects reports that are not sent by the scheduled task", async () => {
    authenticateRequest.mockResolvedValue({ isCron: false });
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    await handleContentWindowReport({ body: sampleReport() } as never, res as never);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(completeScheduledContentWindow).not.toHaveBeenCalled();
  });

  it("accepts a complete report that only sends the package for review", async () => {
    authenticateRequest.mockResolvedValue({ isCron: true, taskUid: "task_1" });
    completeScheduledContentWindow.mockResolvedValue({ updated: true, packageKey: "kingstech-2026-08-19-night" });
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    await handleContentWindowReport({ body: sampleReport() } as never, res as never);
    expect(completeScheduledContentWindow).toHaveBeenCalledWith(expect.objectContaining({ taskUid: "task_1", packageKey: "kingstech-2026-08-19-night" }));
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ ok: true, updated: true }));
  });

  it("refuses a report that marks a delivery published without a permalink", async () => {
    authenticateRequest.mockResolvedValue({ isCron: true, taskUid: "task_1" });
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    await handleContentWindowReport({ body: sampleReport({ packageStatus: "partial", deliveries: [{ channel: "instagram", status: "published" }] }) } as never, res as never);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(completeScheduledContentWindow).not.toHaveBeenCalled();
  });

  it("refuses a report that attempts to publish even with a permalink", async () => {
    authenticateRequest.mockResolvedValue({ isCron: true, taskUid: "task_1" });
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    await handleContentWindowReport({ body: sampleReport({ packageStatus: "published", deliveries: [{ channel: "instagram", status: "published", externalUrl: "https://instagram.com/p/example" }] }) } as never, res as never);
    expect(res.status).toHaveBeenCalledWith(409);
    expect(completeScheduledContentWindow).not.toHaveBeenCalled();
  });

  it("refuses demonstration URLs as if they were real editorial assets", async () => {
    authenticateRequest.mockResolvedValue({ isCron: true, taskUid: "task_1" });
    const demoAssets = verifiedAssets().map((asset) => ({ ...asset, storageUrl: asset.storageUrl.replace("https://files.manuscdn.com", "https://example.com") }));
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    await handleContentWindowReport({ body: sampleReport({ assets: demoAssets, packageStatus: "ready_for_review" }) } as never, res as never);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(completeScheduledContentWindow).not.toHaveBeenCalled();
  });
});
