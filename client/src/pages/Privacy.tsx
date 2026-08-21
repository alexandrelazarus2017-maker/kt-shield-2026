import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

export default function Privacy() {
  return (
    <main className="min-h-screen bg-[#0b0d10] px-6 py-12 text-[#dce3e2] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#f4b942] hover:text-[#ffd06a]"><ArrowLeft size={16} /> Voltar para a KingsTech</Link>
        <div className="mt-16 flex items-start gap-4 border-b border-white/10 pb-10"><ShieldCheck className="mt-1 text-[#5cd7df]" size={32} /><div><p className="font-mono text-xs uppercase tracking-[.18em] text-[#f4b942]">KingsTech Technology & Security</p><h1 className="display mt-3 text-4xl font-bold text-white sm:text-5xl">Política de privacidade</h1><p className="mt-4 text-sm text-[#829096]">Rascunho para revisão jurídica antes da publicação · atualizado em 13 de agosto de 2026</p></div></div>
        <div className="prose prose-invert mt-12 max-w-none prose-headings:font-[Space_Grotesk] prose-headings:text-white prose-p:text-[#aebabc] prose-li:text-[#aebabc] prose-strong:text-white">
          <p><strong>Importante:</strong> este texto é um rascunho operacional e não substitui revisão de profissional habilitado. Os campos de contato e a identificação formal do controlador ainda precisam ser confirmados pela KingsTech antes da publicação.</p>
          <h2>1. Escopo</h2>
          <p>Esta política descreve como a KingsTech Technology & Security pretende tratar dados enviados por visitantes interessados no Teste de Stress, no KT-Shield 2026 e em seus canais institucionais.</p>
          <h2>2. Dados que podem ser recebidos</h2>
          <p>O formulário pode receber nome, e-mail e a descrição voluntária da necessidade do visitante. A KingsTech não solicita senhas, tokens de acesso, dados completos de pagamento ou informações que não sejam necessárias para responder ao contato inicial.</p>
          <h2>3. Finalidades</h2>
          <p>Os dados podem ser usados para responder à solicitação, organizar o diagnóstico inicial, explicar o produto, registrar preferências de contato e manter evidências de atendimento. Qualquer integração com marketplace, WhatsApp ou outro serviço deverá exigir autorização própria, escopos mínimos e documentação específica.</p>
          <h2>4. Compartilhamento</h2>
          <p>O compartilhamento não deve ocorrer para publicidade de terceiros. Prestadores técnicos poderão processar dados somente quando necessários para hospedagem, segurança, autenticação, armazenamento ou comunicação autorizada, observadas as obrigações aplicáveis.</p>
          <h2>5. Segurança e retenção</h2>
          <p>A KingsTech deverá aplicar minimização, controle de acesso, segregação por cliente, registro de auditoria e descarte conforme necessidade e obrigação aplicável. O prazo de retenção deve ser definido antes do lançamento comercial.</p>
          <h2>5A. Atendimento automatizado e inteligência artificial</h2>
          <p>Se a KingsTech utilizar atendimento automatizado no WhatsApp ou em outro canal, o sistema deverá informar quando o visitante estiver interagindo com uma automação, limitar o uso às finalidades apresentadas e encaminhar situações sensíveis para revisão humana. A automação não deverá inventar preços, aprovações, resultados, garantias ou decisões de risco.</p>
          <h2>5B. Integrações e pagamentos</h2>
          <p>Uma conexão com Mercado Livre, Meta/WhatsApp ou provedor de pagamentos somente deverá ser ativada após autorização, credenciais e escopos apropriados. Tokens e credenciais não devem ser enviados pelo formulário nem armazenados em mensagens comuns. A confirmação de pagamento deverá vir do provedor responsável, e não apenas de uma declaração enviada pelo cliente.</p>
          <h2>5C. Secure Showcase</h2>
          <p>O KT-Shield Secure Showcase é uma divulgação opcional de produtos autorizados pelo vendedor. A vitrine pública não deverá exibir score, evidência, comprador, alerta, motivo de bloqueio ou qualquer sinal privado de fraude. O vendedor deverá aprovar o produto, a imagem, a descrição e o link oficial, podendo solicitar pausa ou remoção conforme as regras do programa.</p>
          <h2>6. Direitos e contato</h2>
          <p>Solicitações relacionadas a acesso, correção, eliminação, informação sobre uso ou oposição deverão ser encaminhadas aos canais oficiais da KingsTech: WhatsApp e Telegram pelo número +55 37 99838-9993, Facebook em https://www.facebook.com/KingstechTechnologyAndSecurity e Threads pelo perfil @kingstech_alexandreis. A identificação do controlador, os prazos de retenção e os procedimentos definitivos ainda dependem de revisão jurídica.</p>
          <h2>6A. Cookies e registros técnicos</h2>
          <p>O site poderá utilizar registros técnicos necessários à segurança, disponibilidade, diagnóstico e funcionamento das páginas. A lista final de cookies, ferramentas de análise, prazos de retenção e eventuais operadores deverá ser confirmada antes da publicação definitiva desta política.</p>
          <h2>7. Atualizações</h2>
          <p>Esta política poderá ser atualizada quando a arquitetura, as integrações, os provedores ou as finalidades mudarem. A versão vigente e a data de atualização deverão permanecer visíveis no site.</p>
          <h2>Referência</h2>
          <p>As medidas devem ser revisadas à luz da <a href="https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte" target="_blank" rel="noreferrer">orientação da ANPD sobre segurança da informação para agentes de tratamento de pequeno porte</a>.</p>
        </div>
      </div>
    </main>
  );
}
