import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createConnection, type Connection, type RowDataPacket } from "mysql2/promise";
import { CURRENT_CONTRACT_VERSION } from "../shared/billing";

const testDatabaseUrl = process.env.TEST_DATABASE_URL;
const originalDatabaseUrl = process.env.DATABASE_URL;
const canRunIsolatedDatabaseTest = Boolean(testDatabaseUrl && testDatabaseUrl !== originalDatabaseUrl);
const paymentPrefix = `kt-shield-isolated-${Date.now()}-`;

/**
 * This suite is intentionally opt-in. It never falls back to DATABASE_URL,
 * ensuring that production or shared data is not seeded, read or deleted.
 * Run only with a dedicated database after applying the project migrations:
 * TEST_DATABASE_URL='mysql://...' pnpm vitest run server/launchEnrollment.database.integration.test.ts
 */
describe.skipIf(!canRunIsolatedDatabaseTest)("launch enrollment database integration (isolated)", () => {
  let connection: Connection;

  beforeAll(async () => {
    process.env.DATABASE_URL = testDatabaseUrl;
    connection = await createConnection(testDatabaseUrl!);
    await connection.execute("DELETE FROM launch_enrollments WHERE externalPaymentId LIKE ?", [`${paymentPrefix}%`]);
  });

  afterAll(async () => {
    if (connection) {
      await connection.execute("DELETE FROM launch_enrollments WHERE externalPaymentId LIKE ?", [`${paymentPrefix}%`]);
      await connection.end();
    }
    process.env.DATABASE_URL = originalDatabaseUrl;
  });

  it("persists one pending enrollment and promotes it idempotently after approval", async () => {
    const { approveLaunchEnrollment, createPendingLaunchEnrollment } = await import("./db");
    const paymentId = `${paymentPrefix}payment-1`;
    const acceptedAt = new Date("2026-08-14T00:00:00.000Z");

    const pending = await createPendingLaunchEnrollment({
      externalPaymentId: paymentId,
      plan: "Standard",
      contractVersion: CURRENT_CONTRACT_VERSION,
      contractAcceptedAt: acceptedAt,
    });
    expect(pending?.paymentStatus).toBe("pending");

    expect(await approveLaunchEnrollment(paymentId, acceptedAt)).toBe(true);
    expect(await approveLaunchEnrollment(paymentId, acceptedAt)).toBe(false);

    const [rows] = await connection.execute<RowDataPacket[]>(
      "SELECT paymentStatus, contractVersion, enrolledAt FROM launch_enrollments WHERE externalPaymentId = ?",
      [paymentId],
    );
    expect(rows).toHaveLength(1);
    expect(rows[0].paymentStatus).toBe("approved");
    expect(rows[0].contractVersion).toBe(CURRENT_CONTRACT_VERSION);
    expect(rows[0].enrolledAt).toBeTruthy();
  });
});
