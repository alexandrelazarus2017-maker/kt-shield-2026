# Controles contratuais preliminares — KT-Shield 2026

> **Rascunho operacional — revisão obrigatória por advogado brasileiro antes de publicação, aceite ou cobrança.** Este documento organiza requisitos e não constitui parecer jurídico.

**Versão:** 0.1 — 14 de agosto de 2026  
**Fornecedor:** KingsTech Technology & Security — CNPJ 67.122.880/0001-40

## Cancelamento e arrependimento

O checkout deve mostrar duração mínima proposta, preço promocional, mensalidade subsequente, data de cobrança, condições de cancelamento e canal de solicitação antes do pagamento. Quando a contratação estiver sujeita ao Código de Defesa do Consumidor, o fluxo deve preservar o direito legal de arrependimento aplicável às contratações fora do estabelecimento, com registro do pedido, confirmação e restituição conforme a lei e o provedor de pagamento.

Depois do prazo legal de arrependimento, o cancelamento antecipado durante a vigência mínima de 12 meses somente poderá seguir uma regra clara, proporcional, previamente informada e validada juridicamente. O sistema não deve calcular ou cobrar multa de saída até que a regra final seja aprovada. As alternativas preliminares são encerramento sem parcelas futuras, compensação proporcional de benefício promocional efetivamente concedido ou outra solução aprovada por advogado.

## Inadimplência e suspensão

O provedor deve ser a fonte de verdade para pagamento pendente, aprovado, recusado, cancelado e estornado. Antes de suspender, o fluxo deve registrar o evento, enviar aviso pelos canais autorizados e oferecer instrução de regularização. A suspensão deve ser proporcional, sem exposição pública, constrangimento ou bloqueio de direitos legais. A reativação só deve ocorrer após confirmação confiável do provedor.

A KingsTech pode restringir ou encerrar o serviço em caso de uso ilícito, fraude, abuso, violação de segurança, inadimplência persistente ou ordem legal, conforme procedimento documentado, comunicação possível e revisão jurídica. Falha relevante e não corrigida do serviço deve permanecer como hipótese de encerramento a ser definida no contrato final.

## Dados obrigatórios preliminares

O cadastro deve solicitar somente o mínimo necessário para identificar o contratante, executar o plano e atender obrigações legais ou operacionais:

| Grupo | Dados preliminares | Observação |
|---|---|---|
| Identificação | Nome completo ou razão social, CPF/CNPJ quando necessário e nome do representante | Confirmar exigência conforme tipo de contratante |
| Contato | E-mail e telefone/WhatsApp para suporte e avisos transacionais | Validar titularidade quando necessário |
| Contratação | Plano, preço, periodicidade, data de aceite e versão contratual | Gerar evidência de aceite e cópia do contrato |
| Operação | Nome da loja, marketplace e dados estritamente necessários à integração | Não pedir senha ou token em formulário comum |
| Pagamento | Identificador retornado pelo provedor, status e eventos | Não coletar cartão completo no site KingsTech |

Endereço empresarial, dados fiscais adicionais, dados de beneficiário final e informações de compradores somente devem ser exigidos quando houver finalidade definida, base legal e validação jurídica. Dados sensíveis não devem ser solicitados para o cadastro comercial padrão.

## Consentimentos e evidências

O fluxo deve separar aceite contratual, ciência da política de privacidade, autorização de integrações, comunicação transacional, comunicações de marketing e consentimento individual para o Secure Showcase. Cada aceite deve registrar versão do documento, data/hora UTC, identificador da adesão, finalidade, texto apresentado e, quando aplicável, retirada do consentimento.

A ausência de consentimento para marketing ou Showcase não pode impedir a contratação do serviço essencial. A autorização de integração deve indicar o provedor e escopo, e pode ser revogada conforme o procedimento aplicável. O sistema não deve usar aceite pré-marcado nem registrar consentimento sem ação verificável.

## Pendências reservadas

Ainda dependem do proprietário e de revisão profissional: endereço e e-mail empresariais oficiais, definição do controlador e operadores, prazos de retenção, regra final de cancelamento, eventual multa, política de inadimplência, canal formal de atendimento e versão jurídica definitiva. Até essas confirmações, o contrato e a Política de Privacidade permanecem rascunhos e o checkout produtivo permanece desativado.

## Promoção de lançamento e limite de elegibilidade

A promoção de lançamento deverá ser apresentada de maneira destacada antes do aceite: o primeiro ciclo mensal terá preço de **R$ 50,00** exclusivamente para os **100 primeiros cadastros efetivados e aprovados** pelo provedor de pagamento. O simples preenchimento do cadastro, a geração de link, a visita ao site ou a tentativa de pagamento não consuma uma vaga promocional. A vaga somente poderá ser contabilizada após confirmação idempotente de pagamento aprovado e vinculação a uma adesão única.

Da **101ª adesão aprovada em diante**, deverá ser apresentado desconto único de **R$ 49,99** no primeiro ciclo mensal, aplicado sobre a mensalidade recorrente normal: **Standard**, R$ 100,00 no primeiro ciclo e R$ 149,99 nos ciclos seguintes; **Professional**, R$ 150,00 no primeiro ciclo e R$ 199,99 nos ciclos seguintes; e **Advantage**, R$ 200,00 no primeiro ciclo e R$ 249,99 nos ciclos seguintes. O texto final deverá explicar de forma inequívoca qual valor será cobrado em cada ciclo e a data de cobrança.

A carência mínima proposta é de **12 meses**, mas sua validade, consequências de cancelamento antecipado, eventual compensação de benefício promocional e compatibilidade com o direito de arrependimento dependem de revisão por advogado brasileiro. Nenhuma multa, cobrança posterior ou transição automática deve ser ativada enquanto o provedor não oferecer uma implementação tecnicamente verificável e o contrato não tiver sido aprovado.

**Nota de implementação:** a tela sem programação do Mercado Pago inspecionada não oferece preço monetário inicial separado da recorrência. Portanto, não se deve criar um plano fixo de R$ 50,00. A promoção exige fluxo separado ou integração programada que valide elegibilidade, registre o pagamento aprovado e só então aplique a recorrência normal.

## Observação sobre reservas internas do fornecedor

A KingsTech poderá, após o recebimento das mensalidades, organizar internamente uma reserva operacional proveniente da própria receita do fornecedor para avaliar manutenção, infraestrutura ou atualizações. Essa reserva não é uma taxa do cliente, não altera o preço anunciado, não reduz o valor contratado e não autoriza qualquer desconto no checkout ou no repasse ao cliente.

A estimativa, o percentual interno, a finalidade e qualquer gasto permanecerão sob supervisão e autorização manual do proprietário. Esta observação não cria obrigação adicional para o cliente. Se futuramente houver retenção, desconto, alteração de preço ou repasse que afete o contratante, a operação deverá ser suspensa até comunicação transparente, aceite válido e revisão jurídica.

## Referências de revisão jurídica e prova de aceite

O conjunto de evidências do aceite digital deve ser revisado sob a perspectiva da MP nº 2.200-2/2001 e da jurisprudência mais recente do STJ. A utilização de meio eletrônico não certificado pela ICP-Brasil pode ser juridicamente válida conforme o contexto e a aceitação das partes, mas a solidez do procedimento depende de registros coerentes de autoria, integridade, versão do texto e manifestação de vontade. A LGPD também exige que consentimentos, quando utilizados, sejam demonstráveis, específicos e vinculados a finalidade determinada.

O dossiê com as fontes públicas, limites e perguntas para revisão profissional está em [`docs/jurisprudence-contract-review-dossier.md`](./jurisprudence-contract-review-dossier.md). Ele não autoriza o uso comercial do rascunho nem substitui validação por advogado brasileiro antes de alterar `KT_SHIELD_LEGAL_REVIEW_APPROVED`.
