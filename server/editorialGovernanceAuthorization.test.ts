import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const routerSource = readFileSync(new URL("./routers.ts", import.meta.url), "utf8");
const dbSource = readFileSync(new URL("./db.ts", import.meta.url), "utf8");

describe("segregação editorial de risco", () => {
  it("protege as operações de risco, brief e execução com ownerProcedure", () => {
    expect(routerSource).toContain("editorialGovernance: router");
    expect(routerSource).toContain("createRestrictedRisk: ownerProcedure");
    expect(routerSource).toContain("approveRiskForEducation: ownerProcedure");
    expect(routerSource).toContain("createSanitizedBrief: ownerProcedure");
    expect(routerSource).toContain("approveBriefForExecution: ownerProcedure");
    expect(routerSource).toContain("createIsolatedExecution: ownerProcedure");
  });

  it("obriga brief estrito e não seleciona payload restrito para a execução isolada", () => {
    expect(routerSource).toContain("}).strict()");
    const executionFunction = dbSource.slice(dbSource.indexOf("export async function createEditorialExecutionJob"));
    expect(executionFunction).toContain("theme: editorialScenarioBriefs.theme");
    expect(executionFunction).not.toContain("restrictedPayload");
    expect(executionFunction).toContain("status: \"prepared\"");
  });
});
