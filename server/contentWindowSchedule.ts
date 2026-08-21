import type { Request, Response } from "express";
import { z } from "zod";
import { sdk } from "./_core/sdk";
import { completeScheduledContentWindow, registerScheduledContentWindow } from "./db";
import { getContentPackageValidationError } from "../shared/contentHubPolicy";

const scheduledReportSchema = z.object({
  packageKey: z.string().trim().min(5).max(128),
  title: z.string().trim().min(3).max(255),
  caption: z.string().trim().min(12).max(2200),
  assets: z.array(z.object({ assetType: z.enum(["image", "video"]), position: z.number().int().min(1).max(3), storageUrl: z.string().trim().min(1).max(2048), altText: z.string().trim().min(8).max(1000), hasNarration: z.boolean().default(false), isInteractiveEducational: z.boolean().default(false) })).min(3).max(4),
  packageStatus: z.enum(["draft", "queued", "ready", "ready_for_review", "approved", "rejected", "expired", "publishing", "published", "partial", "blocked", "failed"]),
  deliveries: z.array(z.object({ channel: z.enum(["instagram", "facebook", "tiktok", "kwai", "other"]), status: z.enum(["pending", "published", "skipped", "blocked", "failed"]), externalUrl: z.string().url().optional(), detail: z.string().trim().max(1000).optional() })).min(1).max(5),
});

function isVerifiedEditorialAssetUrl(storageUrl: string) {
  if (storageUrl.startsWith("/manus-storage/")) return true;
  try {
    const url = new URL(storageUrl);
    return url.protocol === "https:" && (url.hostname === "files.manuscdn.com" || url.hostname.endsWith(".manuscdn.com"));
  } catch {
    return false;
  }
}

export async function handleContentWindowSchedule(req: Request, res: Response) {
  const timestamp = new Date().toISOString();
  try {
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only" });
    const result = await registerScheduledContentWindow({ taskUid: user.taskUid, runAt: new Date(timestamp) });
    return res.status(200).json({ ok: true, ...result, published: false });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return res.status(500).json({ error: message, context: { url: req.originalUrl, timestamp } });
  }
}

export async function handleContentWindowReport(req: Request, res: Response) {
  const timestamp = new Date().toISOString();
  try {
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only" });
    const parsed = scheduledReportSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "invalid-report", detail: parsed.error.issues[0]?.message });
    if (parsed.data.assets.some((asset) => !isVerifiedEditorialAssetUrl(asset.storageUrl))) {
      return res.status(400).json({ error: "invalid-asset-storage", detail: "O relatório exige arquivos reais armazenados no armazenamento interno aprovado." });
    }
    const policyError = getContentPackageValidationError({
      slot: parsed.data.packageKey.endsWith("-morning") ? "morning" : parsed.data.packageKey.endsWith("-midday") ? "midday" : parsed.data.packageKey.endsWith("-evening") ? "evening" : "night",
      assets: parsed.data.assets,
      channels: parsed.data.deliveries.map((delivery) => delivery.channel),
    });
    if (policyError) return res.status(400).json({ error: "invalid-media-policy", detail: policyError });
    if (parsed.data.deliveries.some((delivery) => delivery.status === "published" && !delivery.externalUrl)) {
      return res.status(400).json({ error: "published-delivery-requires-permalink" });
    }
    if (["publishing", "published", "partial"].includes(parsed.data.packageStatus) || parsed.data.deliveries.some((delivery) => delivery.status === "published")) {
      return res.status(409).json({ error: "owner-approval-required", detail: "A rotina só pode encaminhar o pacote completo para revisão; ela não publica conteúdo." });
    }
    const result = await completeScheduledContentWindow({ taskUid: user.taskUid, ...parsed.data });
    return res.status(200).json({ ok: true, ...result, timestamp });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return res.status(500).json({ error: message, context: { url: req.originalUrl, timestamp } });
  }
}
