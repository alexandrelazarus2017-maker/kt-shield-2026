import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const pageSource = readFileSync(resolve(process.cwd(), "client/src/pages/ClientPortal.tsx"), "utf8");

describe("ClientPortal contract", () => {
  it("limits the experience to the authenticated account's stress-test state and report", () => {
    expect(pageSource).toContain("trpc.stressTest.status.useQuery");
    expect(pageSource).toContain("trpc.stressTest.report.useQuery");
    expect(pageSource).toContain("enabled: isAuthenticated");
  });

  it("keeps administrative surfaces and payment controls out of the customer area", () => {
    expect(pageSource).not.toContain("contentHub");
    expect(pageSource).not.toContain("ownerConsole");
    expect(pageSource).not.toContain("checkout");
    expect(pageSource).toContain("não decide por você");
  });

  it("communicates an inconclusive state when no authorized source is connected", () => {
    expect(pageSource).toContain("nenhuma fonte autorizada estiver conectada");
    expect(pageSource).toContain("Retorno verificável");
  });
});
