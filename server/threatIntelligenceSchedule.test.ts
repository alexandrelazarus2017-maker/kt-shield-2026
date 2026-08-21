import { describe, expect, it, vi } from "vitest";
import { PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY, executeThreatIntelligenceOperation } from "./threatIntelligenceSchedule";

const operation = (enabled: boolean) => ({
  id: 1,
  operationKey: PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY,
  scheduleCronTaskUid: "task-safe-intel-2026",
  enabled,
  lastRunAt: null,
  lastCollectedCount: 0,
  lastAnalyzedCount: 0,
  lastFailedCount: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
});

describe("threat intelligence scheduled operation", () => {
  it("blocks an unregistered cron task without executing collection", async () => {
    const runCycle = vi.fn();
    const result = await executeThreatIntelligenceOperation("unknown-task", {
      getOperationByTaskUid: async () => null,
      runCycle,
      persistRun: async () => null,
    });

    expect(result).toEqual({ ok: false, status: 409, error: "operation-not-registered" });
    expect(runCycle).not.toHaveBeenCalled();
  });

  it("keeps a registered but disabled operation in a harmless skipped state", async () => {
    const runCycle = vi.fn();
    const result = await executeThreatIntelligenceOperation("task-safe-intel-2026", {
      getOperationByTaskUid: async () => operation(false),
      runCycle,
      persistRun: async () => operation(false),
    });

    expect(result).toEqual({ ok: true, status: 200, skipped: "operation-disabled", operationKey: PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY });
    expect(runCycle).not.toHaveBeenCalled();
  });

  it("runs and records only public non-financial counts after explicit enablement", async () => {
    const persistRun = vi.fn(async () => operation(true));
    const result = await executeThreatIntelligenceOperation("task-safe-intel-2026", {
      getOperationByTaskUid: async () => operation(true),
      runCycle: async () => ({ collected: 3, persisted: 3, analyzed: 2, failed: 1, mode: "public_non_financial_intelligence" }),
      persistRun,
    });

    expect(result).toEqual({
      ok: true,
      status: 200,
      operationKey: PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY,
      result: { collected: 3, analyzed: 2, failed: 1, mode: "public_non_financial_intelligence" },
      recorded: true,
    });
    expect(persistRun).toHaveBeenCalledWith(PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY, { collected: 3, persisted: 3, analyzed: 2, failed: 1, mode: "public_non_financial_intelligence" });
  });
});
