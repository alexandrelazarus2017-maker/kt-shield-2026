import DashboardLayout from "@/components/DashboardLayout";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, BarChart3, CheckCircle2, EyeOff, PauseCircle, ShieldCheck, XCircle } from "lucide-react";
import { Link } from "wouter";

function dateLabel(value: Date | string | null | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("pt-BR");
}

export default function ShowcaseControlPlane() {
  const utils = trpc.useUtils();
  const listings = trpc.showcase.adminList.useQuery();
  const metrics = trpc.showcase.adminMetrics.useQuery();
  const totalViews = metrics.data?.reduce((sum, metric) => sum + metric.viewCount, 0) ?? 0;
  const totalClicks = metrics.data?.reduce((sum, metric) => sum + metric.clickCount, 0) ?? 0;
  const approve = trpc.showcase.approve.useMutation({ onSuccess: () => utils.showcase.adminList.invalidate() });
  const publish = trpc.showcase.publish.useMutation({ onSuccess: () => utils.showcase.adminList.invalidate() });
  const pause = trpc.showcase.pause.useMutation({ onSuccess: () => utils.showcase.adminList.invalidate() });
  const remove = trpc.showcase.remove.useMutation({ onSuccess: () => utils.showcase.adminList.invalidate() });

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-[#0b0d10] text-white">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.18em] text-[#5cd7df]">KingsTech KT-Shield 2026</p>
              <h1 className="display mt-3 text-3xl font-bold sm:text-4xl">Secure Showcase Control Plane</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#aebabc]">Área administrativa para revisar consentimentos, aprovar imagens, publicar, pausar ou remover anúncios autorizados. Scores e evidências antifraude não são exibidos nesta vitrine.</p>
            </div>
            <Link href="/" className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-3 text-sm font-bold text-white transition hover:border-[#f4b942]/60"><ArrowLeft size={16} /> Voltar ao site</Link>
          </div>

          <div className="grid gap-4 md:grid-cols-5">
            <div className="glass-card p-5"><ShieldCheck className="text-[#5cd7df]" size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Estado da proteção</p><p className="mt-2 text-lg font-bold">Privada e separada</p></div>
            <div className="glass-card p-5"><CheckCircle2 className="text-[#f4b942]" size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Consentimento</p><p className="mt-2 text-lg font-bold">Obrigatório antes de publicar</p></div>
            <div className="glass-card p-5"><EyeOff className="text-[#5cd7df]" size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Exposição pública</p><p className="mt-2 text-lg font-bold">Somente itens aprovados</p></div>
            <div className="glass-card p-5"><BarChart3 className="text-[#f4b942]" size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Visualizações</p><p className="mt-2 text-lg font-bold">{totalViews}</p></div>
            <div className="glass-card p-5"><BarChart3 className="text-[#5cd7df]" size={22} /><p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">Cliques oficiais</p><p className="mt-2 text-lg font-bold">{totalClicks}</p></div>
          </div>

          {listings.isLoading && <div className="glass-card p-8 text-sm text-[#aebabc]">Carregando fila de revisão...</div>}
          {listings.error && <div className="glass-card border-red-400/30 p-8 text-sm text-red-200">A fila administrativa exige uma sessão de administrador autorizada.</div>}
          {!listings.isLoading && !listings.error && listings.data?.length === 0 && <div className="glass-card p-8 text-sm text-[#aebabc]">Nenhum anúncio foi solicitado ainda. O catálogo público permanece sem dados simulados.</div>}

          <div className="grid gap-4">
            {listings.data?.map((listing) => (
              <article key={listing.id} className="glass-card grid gap-6 p-6 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="flex gap-5">
                  <div className="hidden h-20 w-20 shrink-0 overflow-hidden bg-white/[.04] sm:block">{listing.imageUrl ? <img src={listing.imageUrl} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-[10px] text-[#829096]">SEM IMAGEM</div>}</div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3"><span className="font-mono text-[10px] uppercase tracking-[.14em] text-[#f4b942]">{listing.status}</span><span className="text-xs text-[#829096]">Solicitado em {dateLabel(listing.createdAt)}</span></div>
                    <h2 className="display mt-2 text-xl font-bold">{listing.productTitle}</h2>
                    <p className="mt-1 text-sm text-[#aebabc]">{listing.sellerDisplayName} · {listing.category ?? "Sem categoria"}</p>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[#9eabad]">{listing.productDescription}</p>
                    <p className="mt-3 text-xs text-[#718084]">Consentimento: {listing.consentVersion ?? "não registrado"} · Aprovação: {dateLabel(listing.approvedAt)} · Expira: {dateLabel(listing.expiresAt)}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 lg:max-w-[250px] lg:justify-end">
                  {listing.status === "pending" && <button onClick={() => approve.mutate({ id: listing.id, imageUrl: listing.imageUrl ?? undefined })} className="inline-flex items-center gap-2 rounded-sm bg-[#f4b942] px-3 py-2 text-xs font-bold text-[#15110a]"><CheckCircle2 size={14} /> Aprovar</button>}
                  {listing.status === "approved" && <button onClick={() => publish.mutate({ id: listing.id })} className="inline-flex items-center gap-2 rounded-sm bg-[#5cd7df] px-3 py-2 text-xs font-bold text-[#071113]"><ShieldCheck size={14} /> Publicar</button>}
                  {listing.status === "published" && <button onClick={() => pause.mutate({ id: listing.id })} className="inline-flex items-center gap-2 rounded-sm border border-[#f4b942]/40 px-3 py-2 text-xs font-bold text-[#f4b942]"><PauseCircle size={14} /> Pausar</button>}
                  {!['rejected', 'paused'].includes(listing.status) && <button onClick={() => remove.mutate({ id: listing.id })} className="inline-flex items-center gap-2 rounded-sm border border-red-300/30 px-3 py-2 text-xs font-bold text-red-200"><XCircle size={14} /> Remover</button>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
