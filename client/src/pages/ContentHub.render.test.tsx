import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

type QueryState = {
  data: unknown;
  error: unknown;
  isLoading: boolean;
  isFetching: boolean;
  refetch: () => Promise<void>;
};

const runtime = vi.hoisted(() => ({
  hub: null as unknown as QueryState,
  recovery: null as unknown as QueryState,
  intelligence: null as unknown as QueryState,
  readiness: null as unknown as QueryState,
  videos: null as unknown as QueryState,
}));

const queryState = (overrides: Partial<QueryState> = {}): QueryState => ({
  data: null,
  error: null,
  isLoading: false,
  isFetching: false,
  refetch: async () => undefined,
  ...overrides,
});

vi.mock("@/lib/trpc", () => {
  const mutationState = () => ({ mutate: vi.fn(), isPending: false, error: null });
  return { trpc: {
    useUtils: () => ({ contentHub: { adminSnapshot: { invalidate: vi.fn() } } }),
    contentHub: {
      adminSnapshot: { useQuery: () => runtime.hub },
      configure: { useMutation: mutationState },
      createPackage: { useMutation: mutationState },
      approvePackage: { useMutation: mutationState },
      rejectPackage: { useMutation: mutationState },
    },
    interactiveVideos: {
      list: { useQuery: () => runtime.videos },
      register: { useMutation: mutationState },
      setStatus: { useMutation: mutationState },
    },
    ownerConsole: {
      recoveryStatus: { useQuery: () => runtime.recovery },
      threatIntelligenceStatus: { useQuery: () => runtime.intelligence },
      launchReadiness: { useQuery: () => runtime.readiness },
    },
  } };
});

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("wouter", () => ({ Link: ({ children }: { children: unknown }) => children }));

import ContentHub from "./ContentHub";

describe("renderização do console do proprietário", () => {
  beforeEach(() => {
    runtime.hub = queryState({
      data: { packages: [], assets: [], deliveries: [], operation: null },
    });
    runtime.recovery = queryState({
      data: { readiness: { active: 0, total: 5, recoveryLocked: false, canBeginSensitiveAction: false }, factors: [] },
    });
    runtime.intelligence = queryState({
      data: { enabled: true, scheduleCronTaskUid: "task-test", lastRunAt: null, lastCollectedCount: 0, lastAnalyzedCount: 0, lastFailedCount: 0 },
    });
    runtime.readiness = queryState({ data: { productionReady: false, blockers: ["validacao_pendente"] } });
    runtime.videos = queryState({ data: [] });
  });

  it("exibe o estado de carregamento sem revelar conteúdo da central", () => {
    runtime.hub = queryState({ isLoading: true });

    const html = renderToStaticMarkup(<ContentHub />);

    expect(html).toContain("Verificando acesso ao console");
    expect(html).toContain("identidade proprietária");
    expect(html).not.toContain("Nenhum pacote registrado ainda.");
  });

  it("exibe acesso negado sem carregar dados operacionais", () => {
    runtime.hub = queryState({ error: new Error("forbidden") });

    const html = renderToStaticMarkup(<ContentHub />);

    expect(html).toContain("Acesso exclusivo do proprietário");
    expect(html).toContain("Nenhum dado da central foi carregado nesta sessão.");
    expect(html).toContain("Acesso privado");
    expect(html).not.toContain("Mercado Pago");
  });

  it("exibe o estado de sucesso com gates bloqueados e sem controles de pagamento", () => {
    const html = renderToStaticMarkup(<ContentHub />);

    expect(html).toContain("Central de conteúdos");
    expect(html).toContain("Lançamento comercial bloqueado");
    expect(html).toContain("Inteligência pública isolada");
    expect(html).toContain("Nenhum pacote registrado ainda.");
    expect(html).toContain("Aprovar não publica: a decisão é temporária e auditável.");
    expect(html).toContain("Ações de publicação permanecem bloqueadas enquanto a rotina estiver suspensa.");
    expect(html).toContain("Vídeos interativos internos");
    expect(html).toContain("Nenhum vídeo interativo registrado ainda.");
    expect(html).toContain("não inicia checkout");
    expect(html).not.toContain("Mercado Pago");
  });
});
