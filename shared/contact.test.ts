import { describe, expect, it } from "vitest";
import { buildContactWhatsAppUrl } from "./contact";

describe("contact destination", () => {
  it("builds an official WhatsApp URL with encoded contact context", () => {
    const url = buildContactWhatsAppUrl("https://wa.me/5537998389993", "Alexandre Reis", "alex@example.com", "Quero o Teste de Stress");
    expect(url.startsWith("https://wa.me/5537998389993?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Alexandre Reis");
    expect(decodeURIComponent(url)).toContain("alex@example.com");
    expect(decodeURIComponent(url)).toContain("Quero o Teste de Stress");
  });
});
