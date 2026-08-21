import { describe, expect, it } from "vitest";
import { activatesService, canTransitionPayment, suspendsService } from "./payment";

describe("payment state machine", () => {
  it("activates only after approval", () => {
    expect(activatesService("pending")).toBe(false);
    expect(activatesService("approved")).toBe(true);
    expect(activatesService("refunded")).toBe(false);
  });

  it("allows provider lifecycle transitions without reopening terminal states", () => {
    expect(canTransitionPayment("pending", "approved")).toBe(true);
    expect(canTransitionPayment("approved", "refunded")).toBe(true);
    expect(canTransitionPayment("pending", "refunded")).toBe(false);
    expect(canTransitionPayment("refunded", "approved")).toBe(false);
  });

  it("suspends service for rejected, refunded and cancelled states", () => {
    expect(suspendsService("rejected")).toBe(true);
    expect(suspendsService("refunded")).toBe(true);
    expect(suspendsService("cancelled")).toBe(true);
    expect(suspendsService("approved")).toBe(false);
  });
});
