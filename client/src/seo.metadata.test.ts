import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("public SEO metadata", () => {
  const html = readFileSync(resolve(process.cwd(), "client/index.html"), "utf8");

  it("identifies the KingsTech brand and KT-Shield product", () => {
    expect(html).toContain("KingsTech Technology & Security");
    expect(html).toContain("KT-Shield 2026");
    expect(html).toContain("https://kingstech-cfufadje.manus.space/");
    expect(html).not.toContain("%VITE_PUBLIC_SITE_ORIGIN%");
    expect(html).not.toContain("%VITE_ANALYTICS_ENDPOINT%");
    expect(html).not.toContain("%VITE_ANALYTICS_WEBSITE_ID%");
  });

  it("describes technical positioning without unsupported Meta claims", () => {
    expect(html).toContain("WhatsApp Cloud API");
    expect(html).toContain("automação responsável");
    expect(html).not.toMatch(/parceria oficial com a Meta|certificado pela Meta|aprovado pela Meta/i);
    expect(html).not.toMatch(/score proprietário|pesos internos|regras proprietárias/i);
  });
});
