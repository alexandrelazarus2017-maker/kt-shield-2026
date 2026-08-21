import type { Request, Response } from "express";
import type { PublicThreatCycleResult } from "./publicThreatIntelligenceCycle";
import type { ThreatIntelligenceOperation } from "../drizzle/schema";
import { sdk } from "./_core/sdk";

export const PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY = "public-threat-intelligence-2026";

type CycleDependencies = {
  getOperationByTaskUid: (taskUid: string) => Promise<ThreatIntelligenceOperation | null>;
  runCycle: () => Promise<PublicThreatCycleResult>;
  persistRun: (operationKey: string, result: Pick<PublicThreatCycleResult, "collected" | "analyzed" | "failed">) => Promise<ThreatIntelligenceOperation | null>;
};

async function getDefaultDependencies(): Promise<CycleDependencies> {
  const [{ getThreatIntelligenceOperationByTaskUid, updateThreatIntelligenceOperationRun }, { runHourlyPublicThreatIntelligenceCycle }] = await Promise.all([
    import("./db"),
    import("./publicThreatIntelligenceCycle"),
  ]);
  return {
    getOperationByTaskUid: getThreatIntelligenceOperationByTaskUid,
    runCycle: runHourlyPublicThreatIntelligenceCycle,
    persistRun: updateThreatIntelligenceOperationRun,
  };
}

/**
 * Runs only the collector and A/B analysis stages for an enabled, bound task.
 * It never promotes a result to risk records, briefs, packages, deliveries, or
 * any external channel.
 */
export async function executeThreatIntelligenceOperation(taskUid: string, dependencies?: CycleDependencies) {
  const resolvedDependencies = dependencies ?? await getDefaultDependencies();
  const operation = await resolvedDependencies.getOperationByTaskUid(taskUid);
  if (!operation) {
    return { ok: false as const, status: 409, error: "operation-not-registered" as const };
  }
  if (operation.operationKey !== PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY) {
    return { ok: false as const, status: 403, error: "operation-key-mismatch" as const };
  }
  if (!operation.enabled) {
    return { ok: true as const, status: 200, skipped: "operation-disabled" as const, operationKey: operation.operationKey };
  }

  const result = await resolvedDependencies.runCycle();
  const saved = await resolvedDependencies.persistRun(operation.operationKey, result);
  return {
    ok: true as const,
    status: 200,
    operationKey: operation.operationKey,
    result: {
      collected: result.collected,
      analyzed: result.analyzed,
      failed: result.failed,
      mode: result.mode,
    },
    recorded: Boolean(saved),
  };
}

export async function handleThreatIntelligenceCycle(req: Request, res: Response) {
  const timestamp = new Date().toISOString();
  try {
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only" });

    const result = await executeThreatIntelligenceOperation(user.taskUid);
    return res.status(result.status).json({ ...result, timestamp });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return res.status(500).json({ error: "threat-intelligence-cycle-failed", detail: message, timestamp });
  }
}
