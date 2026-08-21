import { trpc } from "@/lib/trpc";
import { Archive, ArrowLeft, CalendarClock, CheckCircle2, CircleDotDashed, Film, Image, KeyRound, Layers3, MessageSquareText, Plus, RadioTower, RefreshCw, ShieldCheck, ThumbsDown, ThumbsUp, Volume2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";
import { type ContentPackageStatus } from "../../../shared/contentApproval";
import { getContentOperationHealth } from "../../../shared/contentOperationHealth";

const slotLabels = { morning: "Manhã", midday: "Meio-dia", evening: "Noite", night: "Madrugada" } as const;
const packageStatusLabels: Record<ContentPackageStatus, string> = { draft: "Rascunho", queued: "Na fila", ready: "Pronto", ready_for_review: "Aguardando aprovação", approved: "Aprovado", rejected: "Recusado", expired: "Aprovação expirada", publishing: "Publicando", published: "Publicado", partial: "Parcial", blocked: "Bloqueado", failed: "Falhou" };
const deliveryStatusLabels = { pending: "Pendente", published: "Publicado", skipped: "Ignorado", blocked: "Bloqueado", failed: "Falhou" } as const;
const internalVideoStatusLabels = { internal_draft: "Rascunho interno", needs_revision: "Requer revisão", archived: "Arquivado" } as const;
type Channel = "instagram" | "facebook" | "tiktok" | "kwai" | "other";
type InternalVideoStatus = keyof typeof internalVideoStatusLabels;

function formatDate(value: Date | string | null | undefined) {
  return value ? new Date(value).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "—";
}

function updateArray(values: string[], index: number, value: string, setter: (next: string[]) => void) {
  setter(values.map((item, itemIndex) => itemIndex === index ? value : item));
}

export default function ContentHub() {
  const utils = trpc.useUtils();
  const hub = trpc.contentHub.adminSnapshot.useQuery();
  const recovery = trpc.ownerConsole.recoveryStatus.useQuery();
  const threatIntelligence = trpc.ownerConsole.threatIntelligenceStatus.useQuery();
  const launchReadiness = trpc.ownerConsole.launchReadiness.useQuery();
  const interactiveVideos = trpc.interactiveVideos.list.useQuery();
  const configure = trpc.contentHub.configure.useMutation({
    onSuccess: () => { toast.success("Política suspensa registrada."); void utils.contentHub.adminSnapshot.invalidate(); },
    onError: (error) => toast.error(error.message),
  });
  const createPackage = trpc.contentHub.createPackage.useMutation({
    onSuccess: () => { toast.success("Pacote encaminhado à aprovação do proprietário."); void utils.contentHub.adminSnapshot.invalidate(); },
    onError: (error) => toast.error(error.message),
  });
  const registerInteractiveVideo = trpc.interactiveVideos.register.useMutation({
    onSuccess: () => { toast.success("Vídeo registrado somente na biblioteca interna."); void interactiveVideos.refetch(); },
    onError: (error) => toast.error(error.message),
  });
  const setInteractiveVideoStatus = trpc.interactiveVideos.setStatus.useMutation({
    onSuccess: () => { toast.success("Estado interno do vídeo atualizado."); void interactiveVideos.refetch(); },
    onError: (error) => toast.error(error.message),
  });
  const [showComposer, setShowComposer] = useState(false);
  const [showVideoManager, setShowVideoManager] = useState(false);
  const [slot, setSlot] = useState<keyof typeof slotLabels>("morning");
  const [scheduledFor, setScheduledFor] = useState("");
  const [packageKey, setPackageKey] = useState("");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [imageUrls, setImageUrls] = useState(["", "", ""]);
  const [imageAlts, setImageAlts] = useState(["", "", ""]);
  const [videoUrl, setVideoUrl] = useState("");
  const [videoAlt, setVideoAlt] = useState("");
  const [videoHasNarration, setVideoHasNarration] = useState(false);
  const [videoIsInteractiveEducational, setVideoIsInteractiveEducational] = useState(false);
  const [libraryVideoKey, setLibraryVideoKey] = useState("");
  const [libraryVideoTitle, setLibraryVideoTitle] = useState("");
  const [libraryVideoDescription, setLibraryVideoDescription] = useState("");
  const [libraryVideoUrl, setLibraryVideoUrl] = useState("");
  const [libraryVideoDuration, setLibraryVideoDuration] = useState("");
  const [channels, setChannels] = useState<Record<Channel, boolean>>({ instagram: true, facebook: false, tiktok: false, kwai: false, other: false });

  const packages = hub.data?.packages ?? [];
  const assets = hub.data?.assets ?? [];
  const deliveries = hub.data?.deliveries ?? [];
  const assetsByPackage = useMemo(() => {
    const grouped = new Map<number, typeof assets>();
    for (const asset of assets) grouped.set(asset.packageId, [...(grouped.get(asset.packageId) ?? []), asset]);
    return grouped;
  }, [assets]);
  const deliveriesByPackage = useMemo(() => {
    const grouped = new Map<number, typeof deliveries>();
    for (const delivery of deliveries) grouped.set(delivery.packageId, [...(grouped.get(delivery.packageId) ?? []), delivery]);
    return grouped;
  }, [deliveries]);
  const approvalQueueCount = packages.filter((item) => item.status === "ready_for_review").length;
  const publishedDeliveries = deliveries.filter((item) => item.status === "published").length;
  const blockedDeliveries = deliveries.filter((item) => item.status === "blocked").length;
  const operationHealth = getContentOperationHealth({ operation: hub.data?.operation ?? null, packages });

  const header = <header className="flex flex-wrap items-start justify-between gap-5 border-b border-white/10 pb-7">
    <div className="max-w-3xl"><p className="font-mono text-xs uppercase tracking-[.18em] text-[#5cd7df]">KingsTech KT-Shield 2026 / Console do proprietário</p><h1 className="display mt-3 text-3xl font-bold sm:text-4xl">Central de conteúdos</h1><p className="mt-3 text-sm leading-6 text-[#aebabc]">Revise pacotes completos de três imagens e um vídeo curto. O console registra decisão e histórico; ele não altera domínio, pagamentos, integrações de recebimento ou publica conteúdo por conta própria.</p></div>
    <div className="flex flex-wrap gap-3"><button onClick={() => { void hub.refetch(); void recovery.refetch(); void threatIntelligence.refetch(); void launchReadiness.refetch(); void interactiveVideos.refetch(); }} disabled={hub.isFetching || threatIntelligence.isFetching || launchReadiness.isFetching || interactiveVideos.isFetching} className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-3 text-sm font-bold text-white transition hover:border-[#5cd7df]/60 disabled:opacity-60"><RefreshCw size={16} className={hub.isFetching || threatIntelligence.isFetching || launchReadiness.isFetching || interactiveVideos.isFetching ? "animate-spin" : ""} /> Atualizar</button><Link href="/" className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-3 text-sm font-bold text-white transition hover:border-[#f4b942]/60"><ArrowLeft size={16} /> Voltar ao site</Link></div>
  </header>;

  function submitPackage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selectedChannels = (Object.entries(channels) as Array<[Channel, boolean]>).filter(([, selected]) => selected).map(([channel]) => ({ channel }));
    const packageAssets: Array<{ assetType: "image" | "video"; position: number; storageUrl: string; altText: string; hasNarration: boolean; isInteractiveEducational: boolean }> = imageUrls.map((storageUrl, index) => ({ assetType: "image", position: index + 1, storageUrl, altText: imageAlts[index], hasNarration: false, isInteractiveEducational: false }));
    packageAssets.push({ assetType: "video", position: 1, storageUrl: videoUrl, altText: videoAlt, hasNarration: videoHasNarration, isInteractiveEducational: videoIsInteractiveEducational });
    createPackage.mutate({ packageKey, slot, scheduledFor: new Date(scheduledFor), title, caption, assets: packageAssets, channels: selectedChannels }, {
      onSuccess: () => {
        setShowComposer(false);
        setPackageKey(""); setTitle(""); setCaption(""); setImageUrls(["", "", ""]); setImageAlts(["", "", ""]); setVideoUrl(""); setVideoAlt(""); setVideoHasNarration(false); setVideoIsInteractiveEducational(false);
      },
    });
  }

  if (hub.isLoading) return <div className="min-h-screen bg-[#0b0d10] text-white">
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-8">
      {header}
      <section aria-live="polite" className="glass-card mx-auto max-w-2xl p-8 text-center">
        <RefreshCw className="mx-auto animate-spin text-[#5cd7df]" size={30} />
        <h2 className="mt-4 text-xl font-semibold">Verificando acesso ao console</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#aebabc]">Os dados operacionais serão exibidos somente depois da validação da identidade proprietária.</p>
      </section>
    </div>
  </div>;

  if (hub.error) return <div className="min-h-screen bg-[#0b0d10] text-white">
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-8">
      {header}
      <section role="alert" className="glass-card mx-auto max-w-2xl border-[#f4b942]/35 p-8 text-center">
        <KeyRound className="mx-auto text-[#f4b942]" size={30} />
        <h2 className="mt-4 text-xl font-semibold">Acesso exclusivo do proprietário</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#aebabc]">A identidade proprietária é necessária para consultar pacotes, entregas, aprovações e prontidão de recuperação. Nenhum dado da central foi carregado nesta sessão.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/control-plane/owner-login" className="inline-flex items-center gap-2 rounded-sm border border-[#5cd7df]/50 px-4 py-3 text-sm font-bold text-[#5cd7df] transition hover:bg-[#5cd7df]/10"><KeyRound size={16} /> Acesso privado</Link><Link href="/" className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-3 text-sm font-bold text-white transition hover:border-[#f4b942]/60">Voltar ao site</Link></div>
      </section>
    </div>
  </div>;

  return <div className="min-h-screen bg-[#0b0d10] text-white">
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-8">
      {header}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric icon={<Layers3 className="text-[#5cd7df]" size={22} />} label="Pacotes na central" value={packages.length} />
        <Metric icon={<CircleDotDashed className="text-[#f4b942]" size={22} />} label="Aguardando aprovação" value={approvalQueueCount} />
        <Metric icon={<CheckCircle2 className="text-[#5cd7df]" size={22} />} label="Entregas publicadas" value={publishedDeliveries} />
        <Metric icon={<ShieldCheck className={blockedDeliveries ? "text-[#f4b942]" : "text-[#5cd7df]"} size={22} />} label="Canais bloqueados" value={blockedDeliveries} />
      </section>

      <section className={`rounded-sm border px-5 py-4 ${operationHealth.tone === "warning" ? "border-[#f4b942]/40 bg-[#f4b942]/5" : operationHealth.tone === "ready" ? "border-[#5cd7df]/35 bg-[#5cd7df]/5" : "border-white/10 bg-white/[.02]"}`}>
        <p className={`text-sm font-semibold ${operationHealth.tone === "warning" ? "text-[#f4b942]" : operationHealth.tone === "ready" ? "text-[#5cd7df]" : "text-white"}`}>{operationHealth.label}</p>
        <p className="mt-1 text-xs leading-5 text-[#aebabc]">{operationHealth.detail}</p>
      </section>

      <section className="glass-card overflow-hidden">
        <div className="border-b border-white/10 px-5 py-4"><h2 className="font-semibold">Prontidão de lançamento comercial</h2><p className="mt-1 text-xs leading-5 text-[#829096]">Leitura de gates técnicos. Esta área não inicia checkout, cobrança, processamento, mudança de domínio ou ativação de integração.</p></div>
        {launchReadiness.isLoading && <div className="p-5 text-sm text-[#aebabc]">Verificando gates de lançamento...</div>}
        {launchReadiness.error && <div className="p-5 text-sm text-red-200">A identidade proprietária é necessária para consultar os gates de lançamento.</div>}
        {launchReadiness.data && <div className="p-5"><p className={`text-sm font-semibold ${launchReadiness.data.productionReady ? "text-[#5cd7df]" : "text-[#f4b942]"}`}>{launchReadiness.data.productionReady ? "Gates concluídos" : "Lançamento comercial bloqueado"}</p><p className="mt-2 text-xs leading-5 text-[#aebabc]">{launchReadiness.data.productionReady ? "A leitura não altera o estado de processamento; qualquer ativação externa continua exigindo confirmação separada." : "Os requisitos abaixo precisam de validação independente antes de qualquer ativação comercial."}</p>{!launchReadiness.data.productionReady && <div className="mt-4 flex flex-wrap gap-2">{launchReadiness.data.blockers.map((blocker) => <span key={blocker} className="rounded-sm border border-[#f4b942]/30 bg-[#f4b942]/5 px-2 py-1 font-mono text-[11px] text-[#f4b942]">{blocker}</span>)}</div>}</div>}
      </section>

      <section className="glass-card overflow-hidden">
        <div className="border-b border-white/10 px-5 py-4"><h2 className="font-semibold">Inteligência pública isolada</h2><p className="mt-1 text-xs leading-5 text-[#829096]">Este ciclo coleta somente fontes públicas permitidas e executa análises A/B isoladas. Ele não cria registros de risco restritos, briefs, pacotes, entregas ou publicações.</p></div>
        {threatIntelligence.isLoading && <div className="p-5 text-sm text-[#aebabc]">Verificando estado operacional da inteligência pública...</div>}
        {threatIntelligence.error && <div className="p-5 text-sm text-red-200">A identidade proprietária é necessária para consultar o estado da inteligência pública.</div>}
        {!threatIntelligence.isLoading && !threatIntelligence.error && !threatIntelligence.data && <div className="p-5 text-sm text-[#aebabc]">A operação ainda não foi registrada. Nenhuma tarefa cron está ativa.</div>}
        {threatIntelligence.data && <div className="grid gap-4 p-5 lg:grid-cols-4"><Info label="Estado" value={threatIntelligence.data.enabled ? "Habilitada" : "Desabilitada por segurança"} /><Info label="Vínculo cron" value={threatIntelligence.data.scheduleCronTaskUid ? "Tarefa vinculada" : "Sem tarefa vinculada"} /><Info label="Última execução" value={formatDate(threatIntelligence.data.lastRunAt)} /><Info label="Último ciclo" value={`${threatIntelligence.data.lastCollectedCount} coletados · ${threatIntelligence.data.lastAnalyzedCount} analisados · ${threatIntelligence.data.lastFailedCount} falhas`} /></div>}
      </section>

      <section className="glass-card overflow-hidden">
        <div className="border-b border-white/10 px-5 py-4"><h2 className="font-semibold">Recuperação do proprietário</h2><p className="mt-1 text-xs text-[#829096]">Cinco fatores independentes protegem perda ou troca de aparelho. Nenhum e-mail, senha, chave ou código real foi cadastrado automaticamente.</p></div>
        {recovery.isLoading && <div className="p-5 text-sm text-[#aebabc]">Verificando prontidão da recuperação...</div>}
        {recovery.error && <div className="p-5 text-sm text-red-200">A identidade proprietária é necessária para consultar a prontidão de recuperação.</div>}
        {recovery.data && <div className="grid gap-4 p-5 lg:grid-cols-[minmax(0,1fr)_auto]"><div><p className="text-sm font-semibold">{recovery.data.readiness.active}/{recovery.data.readiness.total} fatores ativos</p><p className="mt-2 text-xs leading-5 text-[#829096]">{recovery.data.readiness.recoveryLocked ? "Recuperação em andamento: ações sensíveis ficam bloqueadas." : recovery.data.readiness.canBeginSensitiveAction ? "Prontidão mínima atingida para ações sensíveis; publicação continua suspensa." : "Ative ao menos dois fatores independentes antes de qualquer ação sensível."}</p><div className="mt-4 flex flex-wrap gap-2">{["linked_device", "hardware_key", "offline_codes", "personal_email", "kingstech_email"].map((factorType) => { const factor = recovery.data.factors.find((item) => item.factorType === factorType); return <span key={factorType} className={`rounded-sm border px-2 py-1 text-xs ${factor?.state === "active" ? "border-[#5cd7df]/40 text-[#5cd7df]" : "border-white/10 text-[#829096]"}`}>{factorType === "linked_device" ? "Dispositivo" : factorType === "hardware_key" ? "Chave física" : factorType === "offline_codes" ? "Códigos offline" : factorType === "personal_email" ? "E-mail pessoal" : "E-mail KingsTech"}: {factor?.state === "active" ? "ativo" : "não configurado"}</span>; })}</div></div><div className="rounded-sm border border-[#f4b942]/30 bg-[#f4b942]/5 p-4 text-xs leading-5 text-[#f4b942]">A vinculação real de dispositivo, chave, códigos e e-mails exige confirmação no próprio fator. Esta etapa não cria perguntas de segurança nem envia senhas permanentes por e-mail.</div></div>}
      </section>

      <section className="glass-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 px-5 py-5"><div><h2 className="font-semibold">Operação multicanal</h2><p className="mt-1 text-xs leading-5 text-[#829096]">A preparação interna está ativa para criar rascunhos. Todo pacote completo entra em fila de revisão e não pode avançar para publicação sem aprovação exclusiva do proprietário.</p></div><button onClick={() => configure.mutate({ timezone: "America/Sao_Paulo", scheduleDescription: "06:00, 12:00, 18:00 e 00:00 — três imagens e um vídeo curto por pacote", imagesPerPackage: 3, videoRequiredEveryWindow: true, automaticPublicationAuthorized: false, enabled: true })} disabled={configure.isPending || Boolean(hub.data?.operation)} className="inline-flex items-center gap-2 rounded-sm border border-[#5cd7df]/50 px-3 py-2 text-xs font-bold text-[#5cd7df] transition hover:bg-[#5cd7df]/10 disabled:cursor-not-allowed disabled:opacity-50"><RadioTower size={15} /> {hub.data?.operation ? "Política registrada" : "Registrar política"}</button></div>
        <div className="grid gap-4 p-5 lg:grid-cols-4"><Info label="Fuso" value={hub.data?.operation?.timezone ?? "America/Sao_Paulo"} /><Info label="Cadência" value={hub.data?.operation?.scheduleDescription ?? "Aguardando registro"} /><Info label="Mídia por pacote" value={`${hub.data?.operation?.imagesPerPackage ?? 3} imagens + vídeo curto`} /><Info label="Publicação" value="Bloqueada; aprovação humana obrigatória" /></div>
      </section>

      <section className="glass-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 px-5 py-5"><div><h2 className="font-semibold">Vídeos interativos internos</h2><p className="mt-1 max-w-3xl text-xs leading-5 text-[#829096]">Biblioteca exclusiva para pré-visualização e gestão interna. Só aceita referências do armazenamento aprovado com locução e matéria interativa educativa; não cria pacote, entrega, publicação, URL externa ou envio.</p></div><button onClick={() => setShowVideoManager((visible) => !visible)} className="inline-flex items-center gap-2 rounded-sm border border-[#5cd7df]/50 px-3 py-2 text-xs font-bold text-[#5cd7df] transition hover:bg-[#5cd7df]/10"><Plus size={15} /> {showVideoManager ? "Fechar cadastro" : "Registrar vídeo interno"}</button></div>
        {showVideoManager && <form onSubmit={(event) => { event.preventDefault(); registerInteractiveVideo.mutate({ videoKey: libraryVideoKey, title: libraryVideoTitle, description: libraryVideoDescription, storageUrl: libraryVideoUrl, durationSeconds: libraryVideoDuration ? Number(libraryVideoDuration) : undefined, hasNarration: true, isInteractiveEducational: true }, { onSuccess: () => { setShowVideoManager(false); setLibraryVideoKey(""); setLibraryVideoTitle(""); setLibraryVideoDescription(""); setLibraryVideoUrl(""); setLibraryVideoDuration(""); } }); }} className="grid gap-4 border-b border-white/10 bg-[#5cd7df]/[.03] p-5 lg:grid-cols-2"><Field label="Chave interna"><input required value={libraryVideoKey} onChange={(event) => setLibraryVideoKey(event.target.value)} placeholder="ktshield-interativo-2026-01" className="field" /></Field><Field label="Duração (segundos)"><input type="number" min="1" max="180" value={libraryVideoDuration} onChange={(event) => setLibraryVideoDuration(event.target.value)} placeholder="16" className="field" /></Field><Field label="Título" wide><input required value={libraryVideoTitle} onChange={(event) => setLibraryVideoTitle(event.target.value)} placeholder="Tema educativo interno" className="field" /></Field><Field label="Descrição educativa" wide><textarea required rows={3} value={libraryVideoDescription} onChange={(event) => setLibraryVideoDescription(event.target.value)} placeholder="Descreva a matéria interativa e o limite educativo do vídeo." className="field resize-y" /></Field><Field label="Referência interna (/manus-storage/)" wide><input required value={libraryVideoUrl} onChange={(event) => setLibraryVideoUrl(event.target.value)} placeholder="/manus-storage/video-interno.mp4" className="field" /></Field><div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#f4b942]/30 bg-[#f4b942]/5 px-4 py-3 text-xs leading-5 text-[#d6dede] lg:col-span-2"><span className="inline-flex items-center gap-2"><Volume2 size={15} className="text-[#f4b942]" /> Locução educativa obrigatória</span><span className="inline-flex items-center gap-2"><MessageSquareText size={15} className="text-[#f4b942]" /> Matéria interativa obrigatória</span><button disabled={registerInteractiveVideo.isPending} className="rounded-sm border border-[#5cd7df]/50 px-3 py-2 text-xs font-bold text-[#5cd7df] disabled:opacity-60">{registerInteractiveVideo.isPending ? "Registrando..." : "Salvar somente na biblioteca"}</button></div>{registerInteractiveVideo.error && <p className="text-sm text-red-200 lg:col-span-2">{registerInteractiveVideo.error.message}</p>}</form>}
        {interactiveVideos.isLoading && <div className="p-5 text-sm text-[#aebabc]">Carregando biblioteca interna...</div>}
        {interactiveVideos.error && <div className="p-5 text-sm text-red-200">A identidade proprietária é necessária para consultar os vídeos internos.</div>}
        {!interactiveVideos.isLoading && !interactiveVideos.error && interactiveVideos.data?.length === 0 && <div className="p-8 text-center"><Film className="mx-auto text-[#5cd7df]" size={28} /><p className="mt-4 text-sm font-semibold">Nenhum vídeo interativo registrado ainda.</p><p className="mt-2 text-sm text-[#829096]">Registre apenas uma referência interna aprovada. Isso não cria pacote, anexação ou publicação.</p></div>}
        <div className="grid gap-5 p-5 lg:grid-cols-2">{interactiveVideos.data?.map((video) => <article key={video.id} className="overflow-hidden rounded-sm border border-white/10 bg-black/10"><video controls preload="metadata" playsInline src={video.storageUrl} className="aspect-video w-full bg-black" aria-label={`Prévia interna: ${video.title}`} /><div className="space-y-3 p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-semibold text-white">{video.title}</p><p className="mt-1 font-mono text-[11px] text-[#829096]">{video.videoKey}{video.durationSeconds ? ` · ${video.durationSeconds}s` : ""}</p></div><select aria-label={`Estado interno de ${video.title}`} value={video.status} onChange={(event) => setInteractiveVideoStatus.mutate({ id: video.id, status: event.target.value as InternalVideoStatus })} disabled={setInteractiveVideoStatus.isPending} className="border border-white/15 bg-[#0b0d10] px-2 py-1 text-xs text-white"><option value="internal_draft">Rascunho interno</option><option value="needs_revision">Requer revisão</option><option value="archived">Arquivado</option></select></div><p className="text-sm leading-6 text-[#cbd5d7]">{video.description}</p><div className="flex flex-wrap gap-2 text-xs"><span className="inline-flex items-center gap-1 rounded-sm border border-[#5cd7df]/35 px-2 py-1 text-[#5cd7df]"><Volume2 size={13} /> Locução declarada</span><span className="inline-flex items-center gap-1 rounded-sm border border-[#5cd7df]/35 px-2 py-1 text-[#5cd7df]"><MessageSquareText size={13} /> Matéria interativa</span><span className="inline-flex items-center gap-1 rounded-sm border border-white/10 px-2 py-1 text-[#cbd5d7]"><Archive size={13} /> {internalVideoStatusLabels[video.status]}</span></div><p className="text-[11px] leading-5 text-[#829096]">Uso limitado à conferência interna. Nenhuma ação desta seção anexa mídia, cria entrega ou aciona canal externo.</p></div></article>)}</div>
      </section>

      <section className="glass-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4"><div><h2 className="font-semibold">Compositor de pacote</h2><p className="mt-1 text-xs text-[#829096]">Registre um pacote completo para revisão. O envio cria uma solicitação de aprovação e não envia conteúdo a nenhum canal.</p></div><button onClick={() => setShowComposer((visible) => !visible)} className="inline-flex items-center gap-2 rounded-sm border border-[#f4b942]/55 px-3 py-2 text-xs font-bold text-[#f4b942] transition hover:bg-[#f4b942]/10"><CalendarClock size={15} /> {showComposer ? "Fechar compositor" : "Novo pacote"}</button></div>
        {showComposer && <form onSubmit={submitPackage} className="grid gap-5 p-5 lg:grid-cols-2">
          <Field label="Chave do pacote"><input required value={packageKey} onChange={(event) => setPackageKey(event.target.value)} placeholder="2026-08-19-morning-01" className="field" /></Field>
          <Field label="Janela e horário"><div className="grid grid-cols-2 gap-3"><select value={slot} onChange={(event) => setSlot(event.target.value as keyof typeof slotLabels)} className="field"><option value="morning">Manhã</option><option value="midday">Meio-dia</option><option value="evening">Noite</option><option value="night">Madrugada</option></select><input required type="datetime-local" value={scheduledFor} onChange={(event) => setScheduledFor(event.target.value)} className="field" /></div></Field>
          <Field label="Título" wide><input required value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Tema institucional do pacote" className="field" /></Field>
          <Field label="Legenda" wide><textarea required value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Texto institucional, sem preço, pagamento ou URL não validada" rows={4} className="field resize-y" /></Field>
          <div className="grid gap-3 lg:col-span-2"><p className="text-sm font-semibold">Três imagens obrigatórias</p>{imageUrls.map((url, index) => <div key={index} className="grid gap-3 md:grid-cols-2"><input required type="url" value={url} onChange={(event) => updateArray(imageUrls, index, event.target.value, setImageUrls)} placeholder={`URL da imagem ${index + 1}`} className="field" /><input required value={imageAlts[index]} onChange={(event) => updateArray(imageAlts, index, event.target.value, setImageAlts)} placeholder={`Texto alternativo da imagem ${index + 1}`} className="field" /></div>)}</div>
          <div className="grid gap-3 rounded-sm border border-[#f4b942]/30 bg-[#f4b942]/5 p-4 lg:col-span-2"><p className="text-sm font-semibold text-[#f4b942]">Vídeo curto obrigatório em todas as janelas</p><p className="text-xs leading-5 text-[#d6dede]">Todo vídeo precisa ter locução e matéria interativa educativa coerente com o KT-Shield 2026. Esta declaração não envia, anexa nem publica o conteúdo.</p><div className="grid gap-3 md:grid-cols-2"><input required type="url" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} placeholder="URL do vídeo" className="field" /><input required value={videoAlt} onChange={(event) => setVideoAlt(event.target.value)} placeholder="Descrição do vídeo" className="field" /></div><div className="flex flex-wrap gap-4 text-sm text-[#d6dede]"><label className="inline-flex items-center gap-2"><input required type="checkbox" checked={videoHasNarration} onChange={(event) => setVideoHasNarration(event.target.checked)} /> Possui locução educativa</label><label className="inline-flex items-center gap-2"><input required type="checkbox" checked={videoIsInteractiveEducational} onChange={(event) => setVideoIsInteractiveEducational(event.target.checked)} /> Inclui matéria interativa coerente</label></div></div>
          <fieldset className="grid gap-3 lg:col-span-2"><legend className="text-sm font-semibold">Canais de destino</legend><div className="flex flex-wrap gap-4">{(Object.keys(channels) as Channel[]).map((channel) => <label key={channel} className="inline-flex items-center gap-2 text-sm text-[#cbd5d7]"><input type="checkbox" checked={channels[channel]} onChange={(event) => setChannels({ ...channels, [channel]: event.target.checked })} /> {channel}</label>)}</div></fieldset>
          {createPackage.error && <p className="text-sm text-red-200 lg:col-span-2">{createPackage.error.message}</p>}
          <div className="flex justify-end lg:col-span-2"><button disabled={createPackage.isPending} className="rounded-sm bg-[#f4b942] px-4 py-3 text-sm font-bold text-[#15110a] disabled:opacity-60">{createPackage.isPending ? "Registrando..." : "Enviar para aprovação"}</button></div>
        </form>}
      </section>

      <section className="glass-card overflow-hidden">
        <div className="border-b border-white/10 px-5 py-4"><h2 className="font-semibold">Fila editorial e histórico por canal</h2><p className="mt-1 text-xs text-[#829096]">Aprovar não publica: a decisão é temporária e auditável. Ações de publicação permanecem bloqueadas enquanto a rotina estiver suspensa.</p></div>
        {hub.isLoading && <div className="p-8 text-sm text-[#aebabc]">Carregando a central de conteúdos...</div>}
        {hub.error && <div className="p-8 text-sm text-red-200">Esta área exige a identidade exclusiva do proprietário.</div>}
        {!hub.isLoading && !hub.error && packages.length === 0 && <div className="p-10 text-center"><Layers3 className="mx-auto text-[#5cd7df]" size={28} /><p className="mt-4 text-sm font-semibold">Nenhum pacote registrado ainda.</p><p className="mt-2 text-sm text-[#829096]">Crie o primeiro pacote no compositor acima. Os canais sem conexão continuam bloqueados, não publicados.</p></div>}
        <div className="divide-y divide-white/10">{packages.map((item) => {
          const itemAssets = assetsByPackage.get(item.id) ?? [];
          const itemDeliveries = deliveriesByPackage.get(item.id) ?? [];
          const images = itemAssets.filter((asset) => asset.assetType === "image").length;
          const hasVideo = itemAssets.some((asset) => asset.assetType === "video");
          return <article key={item.id} className="grid gap-5 px-5 py-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2 text-xs"><span className="rounded-full border border-[#5cd7df]/30 bg-[#5cd7df]/10 px-2 py-1 font-mono uppercase tracking-wide text-[#5cd7df]">{slotLabels[item.slot]}</span><span className="rounded-full border border-white/10 px-2 py-1 font-mono uppercase tracking-wide text-[#cbd5d7]">{packageStatusLabels[item.status]}</span><span className="text-[#829096]">{formatDate(item.scheduledFor)}</span></div><h3 className="mt-3 font-semibold text-white">{item.title}</h3><p className="mt-2 line-clamp-2 whitespace-pre-wrap text-sm leading-6 text-[#cbd5d7]">{item.caption}</p>{item.rejectionReason && <p className="mt-2 text-xs text-red-200">Recusa: {item.rejectionReason}</p>}</div><div className="flex flex-wrap gap-2 lg:max-w-[480px] lg:justify-end"><span className="inline-flex items-center gap-1 rounded-sm border border-white/10 px-2 py-1 text-xs text-[#cbd5d7]"><Image size={13} /> {images}/3 imagens</span>{hasVideo && <span className="inline-flex items-center gap-1 rounded-sm border border-[#f4b942]/35 px-2 py-1 text-xs text-[#f4b942]"><Film size={13} /> Vídeo</span>}<ApprovalControl id={item.id} status={item.status} approvalExpiresAt={item.approvalExpiresAt} />{itemDeliveries.map((delivery) => <span key={delivery.id} className="rounded-sm border border-white/10 px-2 py-1 text-xs text-[#cbd5d7]">{delivery.channel}: {deliveryStatusLabels[delivery.status]}</span>)}</div></article>;
        })}</div>
      </section>
    </div>
  </div>;
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return <div className="glass-card p-5">{icon}<p className="mt-5 text-xs uppercase tracking-[.14em] text-[#829096]">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div>;
}

function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-sm border border-white/10 bg-black/10 p-4"><p className="text-xs uppercase tracking-[.14em] text-[#829096]">{label}</p><p className="mt-2 text-sm font-bold">{value}</p></div>;
}

function Field({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return <label className={`grid gap-2 text-sm font-semibold ${wide ? "lg:col-span-2" : ""}`}>{label}{children}</label>;
}

function ApprovalControl({ id, status, approvalExpiresAt }: { id: number; status: ContentPackageStatus; approvalExpiresAt: Date | string | null }) {
  const utils = trpc.useUtils();
  const approve = trpc.contentHub.approvePackage.useMutation({
    onSuccess: (result) => { toast.success(result.approved ? "Aprovação temporária registrada; nenhuma publicação foi iniciada." : "O pacote não está disponível para aprovação."); void utils.contentHub.adminSnapshot.invalidate(); },
    onError: (error) => toast.error(error.message),
  });
  const reject = trpc.contentHub.rejectPackage.useMutation({
    onSuccess: (result) => { toast.success(result.rejected ? "Pacote recusado e devolvido para revisão." : "O pacote não está disponível para recusa."); void utils.contentHub.adminSnapshot.invalidate(); },
    onError: (error) => toast.error(error.message),
  });
  if (status === "ready_for_review") return <div className="flex gap-2"><button onClick={() => approve.mutate({ id })} disabled={approve.isPending || reject.isPending} className="inline-flex items-center gap-1 rounded-sm border border-[#5cd7df]/50 px-2 py-1 text-xs font-bold text-[#5cd7df] disabled:opacity-60"><ThumbsUp size={13} /> Aprovar</button><button onClick={() => reject.mutate({ id })} disabled={approve.isPending || reject.isPending} className="inline-flex items-center gap-1 rounded-sm border border-red-300/40 px-2 py-1 text-xs font-bold text-red-200 disabled:opacity-60"><ThumbsDown size={13} /> Recusar</button></div>;
  if (status === "approved") return <span className="rounded-sm border border-[#5cd7df]/40 bg-[#5cd7df]/10 px-2 py-1 text-xs font-semibold text-[#5cd7df]">Aprovação temporária até {formatDate(approvalExpiresAt)}</span>;
  return null;
}
