import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { startLogin } from "@/const";
import { CheckCircle2, Clock3, FileCheck2, Loader2, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

function formatDate(value: Date | string) {
  return new Date(value).toLocaleString("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function StressTest() {
  const { isAuthenticated, loading } = useAuth();
  const utils = trpc.useUtils();
  const statusQuery = trpc.stressTest.status.useQuery(undefined, { enabled: isAuthenticated });
  const reportQuery = trpc.stressTest.report.useQuery(undefined, { enabled: isAuthenticated });
  const startMutation = trpc.stressTest.start.useMutation({
    onSuccess: () => {
      utils.stressTest.status.invalidate();
      utils.stressTest.report.invalidate();
    },
  });
  const session = statusQuery.data;
  const report = reportQuery.data;
  const canStart = isAuthenticated && !session && !startMutation.isPending;
  const isActive = session?.status === "active";

  const handleStart = () => {
    if (!isAuthenticated) {
      startLogin();
      return;
    }
    startMutation.mutate();
  };

  return (
    <main className="min-h-screen bg-[#0b0d10] px-5 py-10 text-[#d6dede] sm:px-8 lg:px-12">
      <section className="mx-auto max-w-3xl border border-white/10 bg-[#10151a] p-7 shadow-2xl shadow-black/20 sm:p-10">
        <Link href="/" className="text-sm font-bold text-[#f4b942] hover:text-[#ffd06a]">← Voltar para KingsTech</Link>
        <div className="mt-8 flex items-start gap-4">
          <div className="rounded-full border border-[#5cd7df]/40 bg-[#5cd7df]/10 p-3 text-[#5cd7df]"><ShieldCheck size={26} /></div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[.18em] text-[#5cd7df]">Avaliação controlada</p>
            <h1 className="display mt-2 text-3xl font-bold text-white sm:text-4xl">Teste de Stress · 2 horas</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#aebabc]">A experiência disponibiliza uma avaliação controlada em sessão temporária vinculada à sua conta autenticada. Não inicia cobrança, não ativa assinatura e expira no servidor após duas horas.</p>
          </div>
        </div>

        <div className="mt-8 border border-white/10 bg-black/20 p-5 text-sm leading-7">
          {loading || (isAuthenticated && statusQuery.isLoading) ? (
            <div className="flex items-center gap-2 text-[#aebabc]"><Loader2 className="animate-spin" size={16} /> Verificando sessão segura…</div>
          ) : !isAuthenticated ? (
            <p className="text-[#aebabc]">Entre com sua conta para criar uma avaliação isolada. Cada conta possui uma única janela gratuita de duas horas.</p>
          ) : isActive ? (
            <div>
              <p className="flex items-center gap-2 font-bold text-[#5cd7df]"><Clock3 size={16} /> Sessão de avaliação ativa</p>
              <p className="mt-2 text-[#aebabc]">Iniciada em {formatDate(session.startsAt)}. O acesso expira em <strong className="text-white">{formatDate(session.expiresAt)}</strong>.</p>
            </div>
          ) : session ? (
            <p className="text-[#aebabc]">A janela de Teste de Stress desta conta foi encerrada. Nenhuma cobrança foi criada.</p>
          ) : (
            <p className="text-[#aebabc]">Sua conta está apta a iniciar uma única avaliação controlada de duas horas.</p>
          )}
        </div>

        {isAuthenticated && session && (
          <section aria-labelledby="verification-report" className="mt-5 border border-[#5cd7df]/20 bg-[#0b1215] p-5 text-sm leading-7">
            <div className="flex items-start gap-3">
              <FileCheck2 className="mt-1 shrink-0 text-[#5cd7df]" size={18} />
              <div>
                <h2 id="verification-report" className="font-bold text-white">Retorno verificável da avaliação</h2>
                {reportQuery.isLoading ? (
                  <p className="mt-1 text-[#aebabc]">Preparando o estado verificável da sua sessão…</p>
                ) : report?.state === "available" ? (
                  <div className="mt-2 space-y-3 text-[#aebabc]">
                    <p className="flex items-center gap-2 font-semibold text-[#5cd7df]"><CheckCircle2 size={15} /> Relatório disponível em {report.generatedAt ? formatDate(report.generatedAt) : "horário registrado"}.</p>
                    <p>{report.findings[0]}</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div><p className="font-semibold text-white">Escopo observado</p><p>{report.scopeObserved[0]}</p></div>
                      <div><p className="font-semibold text-white">Evidências processadas</p><p>{report.evidenceProcessed[0]}</p></div>
                      <div><p className="font-semibold text-white">Incertezas</p><p>{report.uncertainties[0]}</p></div>
                      <div><p className="font-semibold text-white">Próximo passo cauteloso</p><p>{report.recommendations[0]}</p></div>
                    </div>
                  </div>
                ) : report ? (
                  <div className="mt-2 text-[#aebabc]">
                    <p className="font-semibold text-[#f4b942]">Em acompanhamento controlado</p>
                    <p>{report.findings[0]}</p>
                    <p className="mt-2 text-xs text-[#718084]">O relatório não afirma que contas, transações ou sistemas foram analisados enquanto nenhuma fonte autorizada estiver conectada.</p>
                  </div>
                ) : (
                  <p className="mt-1 text-[#aebabc]">O relatório será disponibilizado no próprio fluxo da sessão e permanecerá limitado às evidências autorizadas.</p>
                )}
              </div>
            </div>
          </section>
        )}

        {startMutation.error && <p className="mt-4 text-sm text-red-300">Não foi possível iniciar a sessão. Tente novamente ou entre em contato pelo canal oficial.</p>}
        <Button className="mt-6 bg-[#f4b942] text-[#17120a] hover:bg-[#ffd06a]" disabled={!canStart} onClick={handleStart}>
          {startMutation.isPending ? "Iniciando sessão…" : isActive ? "Sessão ativa" : isAuthenticated && session ? "Teste já utilizado" : "Entrar e iniciar Teste de Stress"}
        </Button>
        <p className="mt-4 text-xs leading-6 text-[#718084]">O uso da avaliação não substitui a validação de identidade em integrações externas. Esta rota não habilita contratação, cobrança, pagamento ou integração externa.</p>
      </section>
    </main>
  );
}
