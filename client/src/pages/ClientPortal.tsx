import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { startLogin } from "@/const";
import { ArrowLeft, Clock3, FileCheck2, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "wouter";

function formatDate(value: Date | string | null | undefined) {
  return value ? new Date(value).toLocaleString("pt-BR", { dateStyle: "medium", timeStyle: "short" }) : "—";
}

export default function ClientPortal() {
  const { isAuthenticated, loading } = useAuth();
  const status = trpc.stressTest.status.useQuery(undefined, { enabled: isAuthenticated });
  const report = trpc.stressTest.report.useQuery(undefined, { enabled: isAuthenticated });
  const session = status.data;
  const reportData = report.data;

  return <main className="min-h-screen bg-[#0b0d10] px-5 py-10 text-[#d6dede] sm:px-8 lg:px-12">
    <section className="mx-auto max-w-5xl">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#f4b942] hover:text-[#ffd06a]"><ArrowLeft size={16} /> Voltar para KingsTech</Link>
      <header className="mt-8 flex flex-wrap items-start justify-between gap-6 border-b border-white/10 pb-7">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[.18em] text-[#5cd7df]">KT-Shield 2026 / Espaço individual</p>
          <h1 className="display mt-3 text-3xl font-bold text-white sm:text-4xl">Sua avaliação</h1>
          <p className="mt-3 text-sm leading-7 text-[#aebabc]">Acompanhe apenas a sua sessão de Teste de Stress e o retorno verificável associado à sua conta. Esta área não contém controles do proprietário, dados de outros clientes, pagamentos ou integrações externas.</p>
        </div>
        <Link href="/teste-de-stress" className="inline-flex items-center gap-2 rounded-sm bg-[#f4b942] px-4 py-3 text-sm font-bold text-[#17120a] transition hover:bg-[#ffd06a]"><ShieldCheck size={16} /> Ir para o Teste de Stress</Link>
      </header>

      {loading ? <section role="status" className="mt-8 border border-white/10 bg-[#10151a] p-6 text-sm text-[#aebabc]">Verificando sua sessão segura…</section> : !isAuthenticated ? <section className="mt-8 border border-[#5cd7df]/25 bg-[#10151a] p-7 sm:p-9">
        <LockKeyhole className="text-[#5cd7df]" size={28} />
        <h2 className="mt-4 text-xl font-bold text-white">Entre para acessar sua área individual</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#aebabc]">A autenticação identifica somente a sua conta para que a avaliação e o relatório não possam ser vistos por terceiros.</p>
        <Button onClick={() => startLogin()} className="mt-6 bg-[#f4b942] text-[#17120a] hover:bg-[#ffd06a]">Entrar com segurança</Button>
      </section> : <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)]">
        <section className="border border-white/10 bg-[#10151a] p-6 sm:p-7">
          <div className="flex items-start gap-3"><Clock3 className="mt-1 shrink-0 text-[#5cd7df]" size={21} /><div><p className="font-mono text-xs uppercase tracking-[.14em] text-[#5cd7df]">Estado da avaliação</p><h2 className="mt-2 text-xl font-bold text-white">{status.isLoading ? "Carregando sua sessão…" : session?.status === "active" ? "Avaliação controlada em andamento" : session ? "Sua janela de avaliação foi concluída" : "Avaliação disponível"}</h2></div></div>
          {session?.status === "active" ? <p className="mt-5 text-sm leading-7 text-[#aebabc]">Sua janela começou em <strong className="text-white">{formatDate(session.startsAt)}</strong> e expira em <strong className="text-white">{formatDate(session.expiresAt)}</strong>. Nenhuma cobrança é criada por esta sessão.</p> : session ? <p className="mt-5 text-sm leading-7 text-[#aebabc]">A janela temporária desta conta foi encerrada. O histórico permanece limitado ao retorno verificável associado à sua conta.</p> : <p className="mt-5 text-sm leading-7 text-[#aebabc]">Você pode iniciar uma única avaliação temporária de duas horas na tela de Teste de Stress. A contratação continua separada e bloqueada.</p>}
        </section>

        <aside className="border border-[#f4b942]/25 bg-[#f4b942]/5 p-6"><Sparkles className="text-[#f4b942]" size={21} /><h2 className="mt-4 font-bold text-white">Limites claros</h2><p className="mt-3 text-sm leading-7 text-[#aebabc]">O KT-Shield não decide por você, não bloqueia transações e não identifica pessoas. Sem evidências autorizadas, o retorno é corretamente inconclusivo.</p></aside>

        <section aria-labelledby="client-report" className="border border-[#5cd7df]/20 bg-[#0b1215] p-6 sm:p-7 lg:col-span-2">
          <div className="flex items-start gap-3"><FileCheck2 className="mt-1 shrink-0 text-[#5cd7df]" size={21} /><div><p className="font-mono text-xs uppercase tracking-[.14em] text-[#5cd7df]">Retorno verificável</p><h2 id="client-report" className="mt-2 text-xl font-bold text-white">Seu relatório de avaliação</h2></div></div>
          {report.isLoading ? <p className="mt-5 text-sm text-[#aebabc]">Preparando o estado do seu relatório…</p> : reportData?.state === "available" ? <div className="mt-5 grid gap-4 text-sm leading-7 text-[#aebabc] sm:grid-cols-2"><Detail label="Escopo observado" value={reportData.scopeObserved[0]} /><Detail label="Evidências processadas" value={reportData.evidenceProcessed[0]} /><Detail label="Achado" value={reportData.findings[0]} /><Detail label="Incertezas" value={reportData.uncertainties[0]} /><Detail label="Próximo passo cauteloso" value={reportData.recommendations[0]} /><Detail label="Gerado em" value={formatDate(reportData.generatedAt)} /></div> : <div className="mt-5 text-sm leading-7 text-[#aebabc]"><p className="font-semibold text-[#f4b942]">{reportData?.findings[0] ?? "Seu relatório aparecerá aqui após o andamento da avaliação."}</p><p className="mt-2">O relatório permanece limitado ao escopo e às evidências que forem explicitamente autorizadas para sua conta. Ele não afirma análise de contas, transações ou sistemas quando nenhuma fonte autorizada estiver conectada.</p></div>}
        </section>
      </div>}
    </section>
  </main>;
}

function Detail({ label, value }: { label: string; value: string | undefined }) {
  return <div className="border border-white/10 bg-black/10 p-4"><p className="text-xs font-semibold uppercase tracking-[.12em] text-[#829096]">{label}</p><p className="mt-2 text-[#d6dede]">{value ?? "Não disponível"}</p></div>;
}
