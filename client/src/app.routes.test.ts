import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "./App";
import { secondaryRouteLoaders } from "./secondaryRouteLoaders";

describe("secondary route loading", () => {
  it("renders an accessible fallback while a secondary route is loading", () => {
    const markup = renderToString(createElement(AppRoutes, { location: "/privacidade" }));

    expect(markup).toContain('role="status"');
    expect(markup).toContain('aria-live="polite"');
    expect(markup).toContain("Carregando página");
  });

  it("resolves privacy, Meta inbox and content hub modules through deferred loaders", async () => {
    const [privacyModule, metaInboxModule, contentHubModule] = await Promise.all([
      secondaryRouteLoaders.privacy(),
      secondaryRouteLoaders.metaInbox(),
      secondaryRouteLoaders.contentHub(),
    ]);

    expect(privacyModule.default).toBeTypeOf("function");
    expect(metaInboxModule.default).toBeTypeOf("function");
    expect(contentHubModule.default).toBeTypeOf("function");
  });
});
