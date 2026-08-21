import { describe, expect, it } from "vitest";
import { shouldRunReversiblePreapprovalTest } from "./mercado-pago-live-test-gate";

describe("reversible Mercado Pago live-test gate", () => {
  it("stays disabled without an explicit opt-in", () => {
    expect(shouldRunReversiblePreapprovalTest({
      accessToken: "TEST-token",
      payerEmail: "test_user_1@testuser.com",
    })).toBe(false);
  });

  it("requires both sandbox credentials and explicit opt-in", () => {
    expect(shouldRunReversiblePreapprovalTest({
      accessToken: "TEST-token",
      payerEmail: "test_user_1@testuser.com",
      explicitOptIn: "true",
    })).toBe(true);
    expect(shouldRunReversiblePreapprovalTest({
      accessToken: "TEST-token",
      explicitOptIn: "true",
    })).toBe(false);
  });
});
