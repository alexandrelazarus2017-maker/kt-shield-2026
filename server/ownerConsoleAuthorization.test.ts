import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const trpcSource = readFileSync(new URL("./_core/trpc.ts", import.meta.url), "utf8");
const routerSource = readFileSync(new URL("./routers.ts", import.meta.url), "utf8");

describe("console exclusivo do proprietário", () => {
  it("compara a identidade da sessão com a identidade proprietária pré-provisionada", () => {
    expect(trpcSource).toContain("const isManusOwner = ctx.user?.openId === ENV.ownerOpenId");
    expect(trpcSource).toContain("const isPrivateOwner = ctx.privateOwnerOpenId === ENV.ownerOpenId");
    expect(trpcSource).toContain("Esta ação é exclusiva do proprietário do projeto.");
  });

  it("protege a central e suas decisões de aprovação com ownerProcedure", () => {
    expect(routerSource).toContain("adminSnapshot: ownerProcedure");
    expect(routerSource).toContain("approvePackage: ownerProcedure");
    expect(routerSource).toContain("rejectPackage: ownerProcedure");
    expect(routerSource).toContain("stepUpToken: z.string().trim().min(32).max(512).optional()");
    expect(routerSource).toContain("approveContentPackageByOwner({ ...input, ownerOpenId: ctx.user.openId })");
    expect(routerSource).toContain("generateOfflineCodes: ownerProcedure");
    expect(routerSource).toContain("stepUpToken: z.string().trim().min(32).max(512)");
    expect(routerSource).toContain("generateOwnerOfflineRecoveryCodes({ ...input, ownerOpenId: ctx.user.openId })");
    expect(routerSource).toContain("launchReadiness: ownerProcedure.query");
    expect(routerSource).toContain("threatIntelligenceStatus: ownerProcedure.query");
    expect(routerSource).not.toContain("setPackageStatus:");
  });
});
