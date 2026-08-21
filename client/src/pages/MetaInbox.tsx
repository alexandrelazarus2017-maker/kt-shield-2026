import { trpc } from "@/lib/trpc";
import { Archive, ArrowLeft, CheckCircle2, CircleDotDashed, Inbox, MessageCircleMore, RefreshCw, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

const statusLabels = {
  new: "Nova",
  in_review: "Em análise",
  answered: "Respondida",
  archived: "Arquivada",
  ignored: "Ignorada",
} as const;

const channelLabels = {
  messenger: "Messenger",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  unknown: "Meta",
} as const;

function dateTimeLabel(value: Date | string | null | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

export default function MetaInbox() {
  const utils = trpc.useUtils();
  const messages = trpc.metaInbox.adminList.useQuery();
  const integration = trpc.integrations.status.useQuery();
  const setStatus = trpc.metaInbox.setStatus.useMutation({
    onSuccess: () => {
      void utils.metaInbox.adminList.invalidate();
    },
  });
  const total = messages.data?.length ?? 0;
  const pending = messages.data?.filter((message) => message.status === "new").length ?? 0;
  const inReview = messages.data?.filter((message) => message.status === "in_review").length ?? 0;
  const captureReady = integration.data?.metaCaptureEnabled === true;

  return (
    <div className="min-h-screen bg-[#0b0d10] text-white">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-8">
        <header className="flex flex-wrap items-start justify-between gap-5 border-b border-white/10 pb-7">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[.18em] text-[#5cd7df]">KingsTech KT-Shield 2026 / Atendimento</p>
            <h1 className="display mt-3 text-3xl font-bold sm:text-4xl">Caixa de entrada Meta</h1>
            <p className="mt-3 text-sm leading-6 text-[#aebabc]">Perguntas e respostas recebidas por canais Meta entram nesta fila após verificação de assinatura. Esta área não envia mensagens automaticamente e não habilita cobranças.</p>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-3 text-sm font-bold text-white transition hover:border-[#f4b942]/60"><ArrowLeft size={16} /> Voltar ao site</Link>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          <div className="glass-card p-5"><Inbox className="text-[#5cd7df]" size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Recebidas</p><p className="mt-2 text-2xl font-bold">{total}</p></div>
          <div className="glass-card p-5"><CircleDotDashed className="text-[#f4b942]" size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Novas</p><p className="mt-2 text-2xl font-bold">{pending}</p></div>
          <div className="glass-card p-5"><MessageCircleMore className="text-[#5cd7df]" size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Em análise</p><p className="mt-2 text-2xl font-bold">{inReview}</p></div>
          <div className="glass-card p-5"><ShieldCheck className={captureReady ? "text-[#5cd7df]" : "text-[#829096]"} size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Captura Meta</p><p className="mt-2 text-sm font-bold">{captureReady ? "Pronta para validar" : "Aguardando aprovação"}</p></div>
        </section>

        <section className="glass-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
            <div>
              <h2 className="font-semibold">Fila de atendimento assistido</h2>
              <p className="mt-1 text-xs text-[#829096]">Os identificadores de contato são protegidos. Trate as respostas pelo canal oficial antes de marcar a conversa como concluída.</p>
            </div>
            <button onClick={() => void messages.refetch()} className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-3 py-2 text-xs font-bold text-white transition hover:border-[#5cd7df]/60" disabled={messages.isFetching}><RefreshCw size={14} className={messages.isFetching ? "animate-spin" : ""} /> Atualizar</button>
          </div>

          {messages.isLoading && <div className="p-8 text-sm text-[#aebabc]">Carregando mensagens verificadas...</div>}
          {messages.error && <div className="p-8 text-sm text-red-200">A caixa de entrada exige uma sessão de administrador autorizada.</div>}
          {!messages.isLoading && !messages.error && messages.data?.length === 0 && <div className="p-10 text-center"><Inbox className="mx-auto text-[#5cd7df]" size={28} /><p className="mt-4 text-sm font-semibold">Nenhuma mensagem validada ainda.</p><p className="mt-2 text-sm text-[#829096]">Depois de configurar a assinatura no painel Meta, envie um evento de teste para confirmar o recebimento.</p></div>}

          <div className="divide-y divide-white/10">
            {messages.data?.map((message) => (
              <article key={message.id} className="grid gap-5 px-5 py-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full border border-[#5cd7df]/30 bg-[#5cd7df]/10 px-2 py-1 font-mono uppercase tracking-wide text-[#5cd7df]">{channelLabels[message.channel]}</span>
                    <span className="rounded-full border border-white/10 px-2 py-1 font-mono uppercase tracking-wide text-[#cbd5d7]">{statusLabels[message.status]}</span>
                    <span className="text-[#829096]">{dateTimeLabel(message.receivedAt)}</span>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-white">{message.content}</p>
                  <p className="mt-3 text-xs text-[#718084]">Tipo: {message.messageType} · Direção: {message.direction === "inbound" ? "recebida" : "enviada"} · ID protegido: {message.providerMessageId.slice(-8)}</p>
                </div>
                <div className="flex flex-wrap gap-2 lg:max-w-[280px] lg:justify-end">
                  {message.status === "new" && <button onClick={() => setStatus.mutate({ id: message.id, status: "in_review" })} disabled={setStatus.isPending} className="inline-flex items-center gap-2 rounded-sm bg-[#f4b942] px-3 py-2 text-xs font-bold text-[#15110a]"><MessageCircleMore size={14} /> Assumir</button>}
                  {!['answered', 'archived'].includes(message.status) && <button onClick={() => setStatus.mutate({ id: message.id, status: "answered" })} disabled={setStatus.isPending} className="inline-flex items-center gap-2 rounded-sm border border-[#5cd7df]/40 px-3 py-2 text-xs font-bold text-[#5cd7df]"><CheckCircle2 size={14} /> Marcar respondida</button>}
                  {!['archived', 'ignored'].includes(message.status) && <button onClick={() => setStatus.mutate({ id: message.id, status: "archived" })} disabled={setStatus.isPending} className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-3 py-2 text-xs font-bold text-[#cbd5d7]"><Archive size={14} /> Arquivar</button>}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
