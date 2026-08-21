import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const manifest = JSON.parse(readFileSync(resolve(process.cwd(), "client/public/manifest.webmanifest"), "utf8"));
const entry = readFileSync(resolve(process.cwd(), "client/src/main.tsx"), "utf8");
const serviceWorker = readFileSync(resolve(process.cwd(), "client/public/sw.js"), "utf8");

describe("progressive mobile app configuration", () => {
  it("uses standalone display with segregated client and owner shortcuts", () => {
    expect(manifest.display).toBe("standalone");
    expect(manifest.shortcuts).toEqual(expect.arrayContaining([
      expect.objectContaining({ url: "/minha-avaliacao" }),
      expect.objectContaining({ url: "/control-plane/content-hub" }),
    ]));
  });

  it("registers a minimal worker without caching authenticated pages or API data", () => {
    expect(entry).toContain('navigator.serviceWorker.register("/sw.js")');
    expect(serviceWorker).not.toContain("fetch");
    expect(serviceWorker).not.toContain("cache");
  });
});
