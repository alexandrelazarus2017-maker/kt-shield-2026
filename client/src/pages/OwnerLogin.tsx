import { KeyRound, LockKeyhole, MailCheck, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Link, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";

export default function OwnerLogin() {
  const [, navigate] = useLocation();
  const [password, setPassword] = useState("");
  const [factorType, setFactorType] = useState<"personal_email" | "kingstech_email">("personal_email");
  const [preparedChallenge, setPreparedChallenge] = useState<string | null>(null);
  const [verificationCode, setVerificationCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [challengeVerified, setChallengeVerified] = useState(false);
  const { data: deliveryReadiness } = trpc.ownerPrivate.deliveryReadiness.useQuery();

  const login = trpc.ownerPrivate.login.useMutation({
    onSuccess: (result) => {
      if (!result.authenticated) return toast.error("Senha privada inválida ou ainda não configurada.");
      toast.success("Sessão privada do proprietário iniciada.");
      navigate("/control-plane/content-hub");
    },
    onError: (error) => toast.error(error.message),
  });
  const prepareChallenge = trpc.ownerPrivate.prepareAssistedChallenge.useMutation({
    onSuccess: (result) => {
      if (!result) return toast.error("Não foi possível preparar o desafio protegido.");
      if (result.deliveryState !== "sent") {
        setPreparedChallenge(null);
        setChallengeVerified(false);
        setVerificationCode("");
        return toast.error("O desafio não foi entregue por e-mail. Não insira um código; use a senha geral ou aguarde a configuração do Gmail.");
      }
      setPreparedChallenge(result.challengeId);
      setChallengeVerified(false);
      setVerificationCode("");
      toast.success("Código entregue ao e-mail autorizado do proprietário.");
    },
    onError: (error) => toast.error(error.message),
  });
  const verifyChallenge = trpc.ownerPrivate.verifyAssistedChallenge.useMutation({
    onSuccess: (result) => {
      if (!result.verified) return toast.error("Código inválido, expirado ou bloqueado.");
      setChallengeVerified(true);
      toast.success("Código confirmado. Crie sua senha comum de acesso.");
    },
    onError: (error) => toast.error(error.message),
  });
  const setPasswordMutation = trpc.ownerPrivate.setPassword.useMutation({
    onSuccess: (result) => {
      if (!result.updated) return toast.error("Não foi possível definir a senha. Verifique o desafio.");
      toast.success("Senha comum definida e sessão privada iniciada.");
      navigate("/control-plane/content-hub");
    },
    onError: (error) => toast.error(error.message),
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login.mutate({ password });
  }

  return (
    <main className="min-h-screen bg-[#080a0c] px-5 py-12 text-slate-100">
      <section className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-amber-400/5 p-8 shadow-2xl shadow-black/30">
          <div className="mb-10 flex items-center gap-3 text-cyan-200"><ShieldCheck className="size-7" /><span className="text-xs font-semibold uppercase tracking-[0.22em]">KT-Shield 2026 · acesso privado</span></div>
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-white">Console exclusivo do proprietário.</h1>
          <p className="mt-4 max-w-xl leading-7 text-slate-300">A sessão privada é opaca, revogável e protegida por cookie HTTP-only. Aprovações sensíveis continuam exigindo sessão reforçada independente.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              [LockKeyhole, "Senha protegida", "Hash scrypt; nenhum segredo é exibido."],
              [MailCheck, "Desafio assistido", "Entregue pelo canal seguro, sem exibir o código."],
              [KeyRound, "Recuperação", "Dois e-mails, fatores físicos e códigos offline."],
            ].map(([Icon, title, text]) => {
              const CardIcon = Icon as typeof LockKeyhole;
              return <div key={title as string} className="rounded-2xl border border-white/10 bg-black/20 p-4"><CardIcon className="size-5 text-amber-300" /><p className="mt-3 text-sm font-semibold text-white">{title as string}</p><p className="mt-1 text-xs leading-5 text-slate-400">{text as string}</p></div>;
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-7 shadow-xl shadow-black/30">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">Entrar</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Senha privada</h2>
          <p className="mt-2 text-xs leading-5 text-slate-400">A senha geral de contingência permanece aceita para acesso privado, independentemente de qualquer senha comum criada depois.</p>
          <form className="mt-7 space-y-4" onSubmit={submit}>
            <label className="block text-sm text-slate-300">Senha
              <input aria-label="Senha privada" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={12} required className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-cyan-300" />
            </label>
            <button type="submit" disabled={login.isPending} className="w-full rounded-xl bg-amber-300 px-4 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 disabled:opacity-60">{login.isPending ? "Verificando…" : "Entrar no console"}</button>
          </form>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm font-semibold text-white">Primeiro acesso ou recuperação</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">Solicite o código para o fator de e-mail autorizado. O código não aparece nesta tela e expira em 10 minutos.</p>
            {deliveryReadiness && !deliveryReadiness.configured && <p role="alert" className="mt-3 rounded-xl border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-xs leading-5 text-amber-100">A entrega Gmail não está configurada. Nenhum código será solicitado; use a senha geral de contingência até a configuração segura do provedor.</p>}
            <div className="mt-4 flex gap-2">
              <select aria-label="Fator de e-mail" value={factorType} onChange={(event) => setFactorType(event.target.value as typeof factorType)} className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white">
                <option value="personal_email">Gmail pessoal 2025</option>
                <option value="kingstech_email">Gmail institucional KingsTech</option>
              </select>
              <button type="button" onClick={() => prepareChallenge.mutate({ factorType })} disabled={prepareChallenge.isPending || deliveryReadiness?.configured === false} className="rounded-xl border border-cyan-300/40 px-3 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/10 disabled:opacity-60">Enviar código</button>
            </div>
            {preparedChallenge && <div className="mt-4 space-y-3 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.04] p-4">
              <label className="block text-xs text-slate-300">Código de 6 dígitos<input aria-label="Código do desafio" inputMode="numeric" maxLength={6} value={verificationCode} onChange={(event) => setVerificationCode(event.target.value.replace(/\D/g, "").slice(0, 6))} className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-cyan-300" /></label>
              <button type="button" onClick={() => verifyChallenge.mutate({ challengeId: preparedChallenge, code: verificationCode })} disabled={verificationCode.length !== 6 || verifyChallenge.isPending || challengeVerified} className="w-full rounded-xl border border-cyan-300/40 px-4 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/10 disabled:opacity-60">{verifyChallenge.isPending ? "Validando…" : challengeVerified ? "Código confirmado" : "Validar código"}</button>
              {challengeVerified && <div className="space-y-3 border-t border-white/10 pt-4"><label className="block text-xs text-slate-300">Nova senha comum<input aria-label="Nova senha comum" type="password" autoComplete="new-password" minLength={12} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-cyan-300" /></label><button type="button" onClick={() => setPasswordMutation.mutate({ challengeId: preparedChallenge, password: newPassword })} disabled={newPassword.length < 12 || setPasswordMutation.isPending} className="w-full rounded-xl bg-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:opacity-60">{setPasswordMutation.isPending ? "Definindo…" : "Definir senha e entrar"}</button></div>}
            </div>}
          </div>
          <Link href="/" className="mt-7 inline-block text-sm text-slate-400 underline-offset-4 hover:text-white hover:underline">Voltar ao site institucional</Link>
        </div>
      </section>
    </main>
  );
}
