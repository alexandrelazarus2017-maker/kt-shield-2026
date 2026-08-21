import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

type QueryState = { data?: unknown; error?: unknown; isLoading?: boolean };

const runtime = vi.hoisted(() => ({
  listings: {} as QueryState,
  metrics: {} as QueryState,
}));

vi.mock("@/components/DashboardLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
vi.mock("wouter", () => ({ Link: ({ children }: { children: unknown }) => children }));

vi.mock("@/lib/trpc", () => {
  const mutationState = () => ({ mutate: vi.fn(), isPending: false });
  return { trpc: {
    useUtils: () => ({ showcase: { adminList: { invalidate: vi.fn() } } }),
    showcase: {
      adminList: { useQuery: () => runtime.listings },
      adminMetrics: { useQuery: () => runtime.metrics },
      approve: { useMutation: mutationState },
      publish: { useMutation: mutationState },
      pause: { useMutation: mutationState },
      remove: { useMutation: mutationState },
    },
  } };
});

import ShowcaseControlPlane from "./ShowcaseControlPlane";

describe("ShowcaseControlPlane / acesso protegido", () => {
  beforeEach(() => {
    runtime.metrics = { data: [] };
    runtime.listings = { data: [] };
  });

  it("preserva o estado vazio sem dados simulados e sem expor sinais de risco", () => {
    const html = renderToStaticMarkup(<ShowcaseControlPlane />);

    expect(html).toContain("Nenhum anúncio foi solicitado ainda.");
    expect(html).toContain("catálogo público permanece sem dados simulados");
    expect(html).toContain("Scores e evidências antifraude não são exibidos");
    expect(html).not.toContain("riskScore");
  });

  it("preserva a mensagem de acesso administrativo quando a consulta protegida falha", () => {
    runtime.listings = { error: new Error("forbidden") };

    const html = renderToStaticMarkup(<ShowcaseControlPlane />);

    expect(html).toContain("A fila administrativa exige uma sessão de administrador autorizada.");
    expect(html).not.toContain("Nenhum anúncio foi solicitado ainda.");
  });
});
