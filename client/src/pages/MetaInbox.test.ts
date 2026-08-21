import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const pageSource = readFileSync(new URL("./MetaInbox.tsx", import.meta.url), "utf8");
const appSource = readFileSync(new URL("../App.tsx", import.meta.url), "utf8");

describe("Meta inbox control plane", () => {
  it("uses protected administrative procedures and makes no automatic send request", () => {
    expect(pageSource).toContain("trpc.metaInbox.adminList.useQuery()");
    expect(pageSource).toContain("trpc.metaInbox.setStatus.useMutation");
    expect(pageSource).toContain("Caixa de entrada Meta");
    expect(pageSource).toContain("não envia mensagens automaticamente");
    expect(pageSource).not.toContain("sendMessage");
    expect(pageSource).not.toContain("window.location.href");
  });

  it("registers the administrative route separately from public pages", () => {
    expect(appSource).toContain('path="/control-plane/meta-inbox"');
    expect(appSource).toContain("component={MetaInbox}");
  });
});
