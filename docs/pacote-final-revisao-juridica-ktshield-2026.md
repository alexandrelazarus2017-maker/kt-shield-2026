# Pacote final para revisão jurídica formal — KT-Shield 2026

> **Documento de encaminhamento, não parecer jurídico.** Este pacote organiza os materiais e as perguntas para uma profissional habilitada. Não aprova cláusulas, não confirma a licitude do lançamento, não substitui consulta profissional e não libera checkout, cobrança ou ativação financeira.

**Versão do pacote:** 1.0 — 16 de agosto de 2026  
**Empresa:** KingsTech Technology & Security  
**CNPJ informado:** 67.122.880/0001-40  
**Produto:** KT-Shield 2026  
**Estado técnico:** contratação assistida, piloto não financeiro e gates produtivos desabilitados.

## 1. Objetivo do handoff

Solicita-se uma manifestação escrita e identificável sobre a versão concreta dos documentos, da oferta e do fluxo de contratação do KT-Shield 2026. A análise deve classificar cada bloco como **aprovado**, **aprovado com ajustes**, **não aprovado** ou **fora do escopo**, indicando ajustes obrigatórios, premissas, limitações e versão efetivamente examinada.

O pacote não busca uma validação genérica da ideia. Ele deve permitir que a profissional identifique o contratante, delimite o público-alvo, examine a relação jurídica aplicável e indique quais condições precisam ser implementadas antes de qualquer checkout recorrente ou cobrança automática.

## 2. Escopo funcional apresentado

O KT-Shield é uma plataforma de apoio à prevenção e gestão de risco em operações de comércio eletrônico. O sistema pode receber sinais autorizados, aplicar análises determinísticas e analíticas em piloto, registrar evidências, apresentar alertas e apoiar a revisão humana. Ele não deve ser descrito como seguro, garantia de ausência de fraude, mecanismo de recuperação de chargeback, identificador certo de criminosos ou substituto de autoridade pública.

O fluxo atual é de **contratação assistida**: o interessado manifesta interesse, o proprietário revisa manualmente a solicitação, o provedor oficial seria utilizado para eventual cobrança e a ativação dependeria de confirmação confiável do evento. O site não coleta número completo de cartão, CVV, senha, Access Token ou Webhook Secret.

## 3. Documentos a revisar

| Bloco | Documento principal | Apoios | Pergunta de conclusão |
|---|---|---|---|
| Contrato | `ktshield-review/contrato-adesao-ktshield-2026-rascunho.md` | `docs/jurisprudence-contract-review-dossier.md` | A estrutura contratual, aceite, vigência, cancelamento e responsabilidades são adequados ao público definido? |
| Privacidade | Rascunho de política no projeto | `docs/legal-assisted-review-2026-08-14.md` | Quem é controlador, quem é operador, quais bases legais, retenções, compartilhamentos e direitos devem ser indicados? |
| Oferta | `docs/faq-comercial-para-revisao-2026.md` | `docs/decisoes-pendentes-comerciais-2026.md` | A publicidade dos planos, Teste de Stress, promoção e limites é clara, comprovável e não enganosa? |
| PAC | `docs/pac-operational-draft.md` | `docs/commercial-review-queue.md` | O Plano de Ação Comercial descreve corretamente objetivos, etapas, métricas, canais e limites sem efeito contratual indevido? |
| Cobrança | `docs/mercado-pago-validacao-reversivel-2026-08-15.md` | `docs/mercado-pago-event-validation-notes-2026-08-15.md` | O momento da formação contratual, aprovação, estorno, cancelamento e ativação está corretamente definido? |
| Secure Showcase | `docs/dossie-encaminhamento-advogado-ktshield-2026.md` | `docs/commercial-review-queue.md` | A divulgação opcional possui consentimento separado, revogação, remoção e distribuição de responsabilidades suficientes? |
| Governança | `docs/activation-runbook-owner.md` | `docs/autonomy-release-rules.md` | Os gates, responsáveis, logs, idempotência e autorizações manuais estão adequadamente delimitados? |

## 4. Condições comerciais confirmadas para análise

A matriz comercial confirmada pelo proprietário registra os planos **Standard por R$ 149,99**, **Professional por R$ 199,99** e **Advantage por R$ 249,99** nos ciclos recorrentes seguintes ao primeiro ciclo. Para as primeiras 100 adesões efetivamente aprovadas, a promoção é de **R$ 50,00 no primeiro mês**. A partir da 101ª adesão, permanece um desconto único de **R$ 49,99 na primeira mensalidade**, resultando em R$ 100,00, R$ 150,00 ou R$ 200,00 conforme o plano, seguido do preço recorrente correspondente.

Também foram confirmados, para revisão, a proposta de fidelidade de 12 meses, o Teste de Stress de duas horas, o Secure Showcase opcional, a ausência de taxa adicional anunciada e os limites de que não há garantia de prevenção, economia, recuperação de chargeback ou segurança absoluta. O PAC significa **Plano de Ação Comercial**.

A profissional deve verificar o critério objetivo de “adesão aprovada”, o momento de consumo de uma das 100 vagas, a transição de preço, a forma de exibição do desconto e a compatibilidade entre site, contrato, provedor e comunicação externa.

## 5. Perguntas jurídicas prioritárias

| Tema | Pergunta para manifestação escrita |
|---|---|
| Público e regime | O público é empresarial, consumidor ou misto? Quais cláusulas e avisos variam conforme essa classificação? |
| Fidelidade | A permanência mínima de 12 meses é admissível no modelo proposto? Qual benefício a justifica e qual consequência proporcional pode existir na rescisão? |
| Arrependimento | Quando se aplica, qual prazo, canal, prova, restituição e comunicação devem ser oferecidos? |
| Promoção | A redação das 100 primeiras adesões e do desconto de R$ 49,99 é suficientemente clara, verificável e não ambígua? |
| Cobrança | Em que momento nasce a obrigação, qual evento confirma o pagamento e como funcionam cancelamento, estorno, inadimplência e chargeback? |
| Privacidade | Quais papéis da LGPD, bases legais, prazos de retenção, compartilhamentos e canais de titular devem ser publicados? |
| Automação | Quais alertas, scores e análises podem ser exibidos e quais decisões exigem revisão humana ou contestação? |
| Integrações | A documentação informa adequadamente Mercado Pago, Mercado Livre, Meta/WhatsApp e outros operadores sem transferir riscos indevidos? |
| Showcase | O consentimento de divulgação é separado, revogável e suficientemente claro sobre conteúdo, retirada, responsabilidade e métricas? |
| Limites | As limitações de responsabilidade são válidas sem excluir obrigações legais ou responsabilidade por falha própria? |
| Evidências | Quais registros de aceite, versão, pagamento, webhook, contestação e atendimento são suficientes para prova? |
| Publicação | Quais documentos e avisos devem estar publicados antes da oferta de checkout recorrente? |

## 6. Evidências técnicas que não equivalem a aprovação jurídica

O Link de Pagamento sandbox comum foi aprovado em teste separado. Uma pré-aprovação sandbox no estado `pending` foi criada e cancelada automaticamente sem cobrança, demonstrando reversibilidade técnica. O endpoint de webhook foi validado offline com HMAC, replay protection, gates read-only e idempotência local. Essas evidências não demonstram aprovação recorrente produtiva, não substituem análise profissional e não autorizam cobrança real.

Nenhum token, senha, segredo de webhook, número completo de cartão ou dado de cliente deve ser incluído no pacote jurídico. Os identificadores técnicos podem ser fornecidos apenas quando necessários e sem permitir acesso a contas.

## 7. Forma mínima da manifestação profissional

A devolutiva deve conter nome completo da profissional, número da OAB e seccional, data, documentos e versões analisados, escopo, premissas, limitações, conclusão por bloco, ajustes obrigatórios e indicação de implementação. A identidade profissional deve ser verificada no [Cadastro Nacional dos Advogados](https://cna.oab.org.br/) ou no [ConfirmADV](https://confirmadv.oab.org.br/).

A manifestação deve estar vinculada à versão concreta do pacote e ser arquivada com seus anexos. Uma resposta de IA, pesquisa de jurisprudência, triagem, conversa informal ou material preparado pela própria empresa não satisfaz o gate `KT_SHIELD_LEGAL_REVIEW_APPROVED`.

## 8. Estado do gate e regra de segurança

| Gate | Estado | Critério para encerramento |
|---|---|---|
| Parecer jurídico formal | Aberto | Manifestação profissional identificável, vinculada às versões revisadas e com conclusão por item. |
| Implementação dos ajustes | Aberto | Ajustes obrigatórios incorporados e reavaliados. |
| Checkout produtivo | Bloqueado | Parecer, URLs, planos, webhook, contrato, idempotência e confirmação manual final. |
| Cobrança automática | Bloqueada | Todos os gates acima concluídos e autorização específica do proprietário. |

Até a conclusão formal, o site deve permanecer em contratação assistida e piloto não financeiro. Nenhuma configuração deve marcar `KT_SHIELD_LEGAL_REVIEW_APPROVED` ou liberar processamento financeiro apenas porque este pacote foi criado.

## Referências internas

- `docs/dossie-encaminhamento-advogado-ktshield-2026.md`
- `docs/requisitos-aprovacao-juridica-formal.md`
- `docs/faq-comercial-para-revisao-2026.md`
- `docs/decisoes-pendentes-comerciais-2026.md`
- `docs/pac-operational-draft.md`
- `docs/activation-runbook-owner.md`
- `docs/mercado-pago-validacao-reversivel-2026-08-15.md`
- `docs/verificacao-oab-robsom-ferreira-94791-2026-08-16.md` — consulta anterior inconclusiva, sem conclusão sobre a pessoa consultada.
- `docs/verificacao-oab-leonardo-samuel-200517-2026-08-16.md` — consulta pública confirmou nome, tipo ADVOGADO, inscrição 200517 e UF MG; disponibilidade e parecer permanecem pendentes.

## Referências externas

[1]: https://cna.oab.org.br/ "Cadastro Nacional dos Advogados — OAB"
[2]: https://confirmadv.oab.org.br/ "ConfirmADV — OAB"
[3]: https://www.oab.org.br/util/print?numero=166%2F2015&print=Legislacao&origem=Provimentos "Provimento OAB nº 166/2015"
