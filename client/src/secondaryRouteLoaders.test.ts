import { describe, expect, it } from "vitest";
import { secondaryRouteLoaders } from "./secondaryRouteLoaders";

describe("secondaryRouteLoaders", () => {
  it("resolve todas as páginas secundárias após a divisão de bundle", async () => {
    const loadedModules = await Promise.all(
      Object.entries(secondaryRouteLoaders).map(async ([routeName, loadRoute]) => ({
        routeName,
        module: await loadRoute(),
      })),
    );

    expect(loadedModules).toHaveLength(7);
    for (const { routeName, module } of loadedModules) {
      expect(module.default, `${routeName} deve exportar uma página padrão`).toBeTypeOf("function");
    }
  });
});
