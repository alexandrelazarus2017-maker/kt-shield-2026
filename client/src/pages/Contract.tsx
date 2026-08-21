import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "wouter";

const sections = [
  ["1. Status do documento", "Esta nota pública descreve o estágio de pré-lançamento supervisionado do KT-Shield 2026. Não é contrato definitivo, proposta comercial, oferta pública ou instrumento de adesão."],
  ["2. Avaliação controlada", "A avaliação de até duas horas depende de escopo autorizado, disponibilidade técnica e critérios objetivos. Quando não houver fonte autorizada, o resultado permanece inconclusivo. A avaliação não é auditoria, certificação, garantia ou prova de ausência de fraude."],
  ["3. Limites de apoio", "O KT-Shield foi concebido para apoiar decisões mais cautelosas. Ele não garante detecção de todos os eventos, aprovação de transações, continuidade ininterrupta, recuperação de perdas ou resultado econômico. A decisão final permanece com a pessoa responsável pela operação."],
  ["4. Dados e confidencialidade", "A avaliação utiliza somente dados e evidências autorizados para o escopo informado. A lógica proprietária, modelos, sinais, pesos e processos não são transferidos ou expostos. O tratamento de dados permanece sujeito à política de privacidade e à definição jurídica aplicável antes de qualquer operação comercial."],
  ["5. Integrações externas", "Qualquer integração com plataformas, mensageria ou outros terceiros exige credenciais, permissões, disponibilidade e políticas próprias. A existência desta nota não ativa integrações, mensagens automatizadas ou mudanças em contas externas."],
  ["6. Disponibilidade e incidentes", "A KingsTech pode restringir ou suspender componentes para preservar segurança, atualizar a infraestrutura ou responder a incidentes. A comunicação pública evita promessas de disponibilidade contínua durante a validação supervisionada."],
  ["7. Próxima etapa jurídica", "Um instrumento contratual definitivo somente poderá ser preparado após a validação dos gates técnicos, definição das condições aplicáveis, revisão por profissional habilitado e confirmação formal da KingsTech. Até lá, não há adesão pública por esta rota."],
] as const;

export default function Contract() {
  return (
    <main className="min-h-screen bg-[#0b0d10] px-5 py-10 text-[#d6dede] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#f4b942] hover:text-[#ffd06a]"><ArrowLeft size={16} /> Voltar para KingsTech</Link>
        <header className="mt-10 border-b border-white/10 pb-8">
          <div className="flex items-center gap-3 text-[#5cd7df]"><FileText size={24} /><span className="font-mono text-xs uppercase tracking-[.18em]">Nota de pré-lançamento</span></div>
          <h1 className="display mt-5 text-4xl font-bold text-white sm:text-5xl">Pré-lançamento supervisionado — KT-Shield 2026</h1>
          <p className="mt-5 text-sm leading-7 text-[#aebabc]">KingsTech Technology &amp; Security · CNPJ 67.122.880/0001-40</p>
          <div className="mt-6 border border-[#f4b942]/35 bg-[#f4b942]/[.06] p-5 text-sm leading-6 text-[#f2d28a]"><strong>Lançamento comercial bloqueado.</strong> Esta rota é informativa e não habilita adesão, cobrança, preço, condições comerciais ou checkout. Um contrato definitivo depende de validação técnica, revisão jurídica e confirmação formal futura.</div>
        </header>
        <section className="mt-10 space-y-8">
          {sections.map(([title, text]) => <article key={title} className="border-b border-white/10 pb-7"><h2 className="display text-xl font-bold text-white">{title}</h2><p className="mt-3 text-sm leading-7 text-[#aebabc]">{text}</p></article>)}
        </section>
        <footer className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#718084]"><strong className="block text-[#d6dede]">© 2026 KingsTech Technology &amp; Security · KT-Shield 2026</strong><span className="block">Todos os direitos reservados. / All rights reserved. · CNPJ 67.122.880/0001-40</span><span className="mt-2 block">Versão de pré-lançamento · Endereço empresarial, e-mail, canais oficiais, instrumento jurídico e regras finais permanecem pendentes de confirmação. Consulte também a <a href="/privacidade" className="text-[#5cd7df] underline">Política de Privacidade</a>.</span></footer>
      </div>
    </main>
  );
}
