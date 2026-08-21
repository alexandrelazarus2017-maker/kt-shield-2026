import { describe, expect, it } from "vitest";
import { buildStressTestVerificationReport, buildStressTestWindow, canUseStressTest, resolveStressTestStatus, STRESS_TEST_DURATION_MS, validateAuthorizedStressTestEvidence } from "./stressTest";

describe("two-hour stress test window", () => {
  it("creates an Advantage evaluation window of exactly two hours", () => {
    const startsAt = new Date("2026-08-14T12:00:00.000Z");
    const session = buildStressTestWindow(startsAt);
    expect(STRESS_TEST_DURATION_MS).toBe(7_200_000);
    expect(session.startsAt).toEqual(startsAt);
    expect(session.expiresAt.getTime() - session.startsAt.getTime()).toBe(STRESS_TEST_DURATION_MS);
    expect(canUseStressTest(session, new Date("2026-08-14T13:59:59.999Z"))).toBe(true);
  });

  it("expires the evaluation at the two-hour boundary without client-side timing", () => {
    const session = buildStressTestWindow(new Date("2026-08-14T12:00:00.000Z"));
    expect(resolveStressTestStatus(session, new Date("2026-08-14T14:00:00.000Z"))).toBe("expired");
    expect(canUseStressTest(session, new Date("2026-08-14T14:00:00.000Z"))).toBe(false);
  });

  it("never reactivates an expired or cancelled session", () => {
    const startsAt = new Date("2026-08-14T12:00:00.000Z");
    expect(resolveStressTestStatus({ startsAt, expiresAt: new Date("2026-08-14T16:00:00.000Z"), status: "expired" }, startsAt)).toBe("expired");
    expect(canUseStressTest({ startsAt, expiresAt: new Date("2026-08-14T16:00:00.000Z"), status: "cancelled" }, startsAt)).toBe(false);
  });

  it("returns a pending report while active and a cautious, available report after expiry", () => {
    const startsAt = new Date("2026-08-20T00:00:00.000Z");
    const session = buildStressTestWindow(startsAt);
    const pending = buildStressTestVerificationReport(session, [], new Date("2026-08-20T00:15:00.000Z"));
    const available = buildStressTestVerificationReport(session, [], new Date("2026-08-20T02:00:00.000Z"));

    expect(pending.state).toBe("pending");
    expect(pending.evidenceProcessed[0]).toContain("nenhuma evidência de cliente");
    expect(available).toMatchObject({ state: "available", outcome: "inconclusive" });
    expect(available.findings[0]).toContain("sem observação suficiente");
    expect(available.recommendations[0]).toContain("integração autorizada");
  });

  it("reports authorized, minimized operational evidence without asserting fraud or customer inspection", () => {
    const session = buildStressTestWindow(new Date("2026-08-20T00:00:00.000Z"));
    const report = buildStressTestVerificationReport(session, [{
      source: "authorized_test_fixture",
      kind: "integration_health",
      status: "observed",
      observedAt: new Date("2026-08-20T01:00:00.000Z"),
    }], new Date("2026-08-20T02:00:00.000Z"));

    expect(report).toMatchObject({ state: "available", outcome: "observed_with_limits" });
    expect(report.evidenceProcessed[0]).toContain("authorized_test_fixture");
    expect(report.findings[0]).toContain("sem payloads de cliente");
    expect(report.uncertainties.join(" ")).toContain("não provam fraude");
  });

  it("rejects malformed or unauthorized evidence contracts", () => {
    expect(validateAuthorizedStressTestEvidence({
      source: "unauthorized_source" as "authorized_test_fixture",
      kind: "integration_health",
      status: "observed",
      observedAt: new Date("2026-08-20T01:00:00.000Z"),
    })).toMatchObject({ valid: false, reason: "source_not_authorized" });
    expect(validateAuthorizedStressTestEvidence({
      source: "authorized_test_fixture",
      kind: "security_event",
      status: "observed",
      observedAt: new Date("invalid"),
    })).toMatchObject({ valid: false, reason: "observed_at_invalid" });
  });
});
