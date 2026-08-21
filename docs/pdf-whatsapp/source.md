# KT-Shield 2026
## Dossiê técnico-jurídico para revisão profissional

> **Documento de apoio, não parecer jurídico.** Este arquivo organiza o produto, o contrato, a oferta, o fluxo técnico e as perguntas que precisam de manifestação profissional. Não aprova cláusulas, não autoriza cobrança e não libera gates produtivos.

**Versão:** 2.0 — 16 de agosto de 2026  
**Empresa:** KingsTech Technology & Security  
**CNPJ:** 67.122.880/0001-40  
**Produto:** KT-Shield 2026  
**E-mail empresarial informado:** kingstachalexandre@gmail.com  
**Canal operacional informado:** +55 37 99838-9993  
**Endereço informado:** Rua Vicente Gualberto, nº 23, Nogueira Machado, Itaúna–MG, CEP 35680-235

## 1. Objeto da revisão

A KingsTech pretende oferecer o KT-Shield 2026 como serviço digital de apoio à prevenção e gestão de risco em comércio eletrônico. O produto não é seguro, não promete eliminação de fraude ou chargeback, não garante recuperação financeira e não deve determinar culpa, caráter ou criminalidade de qualquer pessoa.

O site pode permanecer em pré-lançamento, com apresentação institucional, pré-cadastro, contratação assistida e Teste de Stress gratuito de duas horas. A contratação assistida registra uma solicitação pendente; o proprietário revisa e autoriza manualmente o envio da cobrança oficial. A assinatura recorrente automática e a ativação sem confirmação confiável permanecem bloqueadas até aprovação jurídica e validação técnica completa.

## 2. Proposta comercial

| Item | Proposta | Revisar |
|---|---|---|
| Planos | Standard R$ 149,99; Professional R$ 199,99; Advantage R$ 249,99 | Periodicidade, entrega, reajuste e data de cobrança. |
| Primeiras 100 adesões | R$ 50,00 no primeiro ciclo; depois preço normal | Elegibilidade, publicidade, prova e transição. |
| A partir da 101ª | Desconto único de R$ 49,99 no primeiro ciclo: R$ 100,00, R$ 150,00 ou R$ 200,00; depois preço normal | Clareza dos valores e duração do desconto. |
| Fidelidade | Permanência mínima proposta de 12 meses | Validade, arrependimento, rescisão e proporcionalidade. |
| Teste | Duas horas gratuitas e separado da contratação | Ausência de cobrança e promessa de resultado. |
| Showcase | Divulgação opcional de produto do cliente | Consentimento, retirada, publicidade e responsabilidade. |

A promoção deve informar preço do primeiro ciclo, ciclos seguintes, quantidade limitada, critério de adesão aprovada e data de cobrança. Visita, cadastro, tentativa recusada ou geração de link não devem consumir vaga.

## 3. Fluxo técnico e limites

O sistema registra a intenção autenticada com plano, versão documental, data/hora UTC, identificador opaco e expiração. O Mercado Pago é consultado como fonte de verdade. O webhook exige HTTPS, assinatura válida, proteção contra replay, deduplicação e transições idempotentes. O site não coleta cartão completo, CVV, senha, Access Token ou Client Secret.

A ativação somente deve ocorrer após confirmação oficial do pagamento e correlação com a intenção correta. A contratação assistida não equivale a aprovação financeira: ela permite ao proprietário revisar e autorizar manualmente o envio do link de pagamento.

Os alertas de risco são apoio à decisão. Um chargeback, score elevado ou evento de pagamento não prova que alguém seja fraudador ou tenha agido de má-fé. Qualquer integração futura com identidade, biometria, dados criminais ou autoridades exige projeto institucional e jurídico separado.

## 4. Dados, LGPD e consentimentos

O cadastro deve solicitar somente dados necessários para contratar, executar o plano, prestar suporte, cumprir obrigação legal e registrar a operação. Não devem ser coletadas credenciais de pagamento em formulário comum. O tratamento deve distinguir execução contratual, prevenção à fraude, obrigação legal, segurança, suporte, marketing e divulgação opcional.

Consentimentos opcionais devem ser separados, destacados, demonstráveis e revogáveis. Marketing e Secure Showcase não podem ser condição para o serviço essencial. O histórico de risco deve ser limitado à finalidade e ao comerciante autorizado, com pseudonimização quando possível, prazo de retenção, controle de acesso, correção e canal de contestação.

Biometria facial, dados criminais e consulta a bases oficiais não fazem parte da liberação atual. Uma eventual cooperação com autoridades exigiria fonte oficial, finalidade específica, autorização, revisão humana, auditoria e comunicação por canal competente. O produto não deve criar lista privada de criminosos nem realizar policiamento privado.

## 5. Fidelidade, cancelamento e arrependimento

A profissional deve avaliar se a relação é empresarial, de consumo ou mista e adaptar as cláusulas. A fidelidade de 12 meses deve indicar duração, benefício concedido, hipóteses de rescisão, consequência econômica e compatibilidade com o direito de arrependimento, quando aplicável.

Não se deve aplicar multa, compensação ou cobrança posterior com base apenas no rascunho. O fluxo deve separar pagamento pendente, aprovado, recusado, cancelado, estornado e chargeback. Antes de suspender o serviço, deve haver registro, comunicação e possibilidade de regularização; a reativação depende de confirmação do provedor.

## 6. Evidências do Mercado Pago

| Teste | Resultado verificado | Limite |
|---|---|---|
| Link de Pagamento sandbox de R$ 1,00 | Pagamento comum sandbox aprovado | Não comprova assinatura recorrente aprovada. |
| Pré-aprovação com token do vendedor de teste | Recurso criado em `pending` | Demonstra criação e correlação, não aprovação recorrente. |
| Limpeza | Recurso cancelado sem cobrança | Demonstra reversibilidade do teste. |
| Webhook público | Sem assinatura: rejeição; HMAC sintético: HTTP 200 | Proteção técnica, não aprovação financeira. |
| Produção | Credencial validada em consulta somente leitura; planos ativos encontrados | Não autoriza cobrança por si só. |

A aprovação `approved` de uma assinatura recorrente não deve ser declarada sem evidência específica desse recurso. O Link de Pagamento aprovado é um fluxo diferente.

## 7. Perguntas para manifestação profissional

| Bloco | Decisão solicitada |
|---|---|
| Relação | Incidência do CDC e distinção entre clientes empresariais e consumidores. |
| Oferta | Validade da promoção, critérios das 100 primeiras adesões e desconto de R$ 49,99. |
| Fidelidade | Aprovar, ajustar ou rejeitar os 12 meses e a consequência de rescisão. |
| Arrependimento | Definir incidência, canal, prazo, protocolo e restituição. |
| Cobrança | Definir formação contratual, aprovação, cancelamento, estorno e chargeback. |
| Aceite | Definir evidências de autoria, integridade, versão e manifestação de vontade. |
| LGPD | Definir controlador, operadores, bases legais, retenção, compartilhamento e direitos. |
| Automação | Delimitar alertas, revisão humana e proibição de classificação de caráter. |
| Integrações | Avaliar Mercado Pago, Mercado Livre, Meta e autorizações necessárias. |
| Showcase | Validar autorização, retirada, publicidade e responsabilidade. |
| Publicação | Listar documentos e avisos obrigatórios antes do checkout. |

## 8. Forma da manifestação

A devolutiva deve identificar nome profissional, OAB e seccional, data, documentos e versões analisados, escopo, limitações e conclusão por item. As classificações recomendadas são: **aprovado**, **aprovado com ajustes**, **não aprovado** e **fora do escopo**.

A manifestação deve informar se contrato, política de privacidade, oferta e fluxo de cobrança podem ser utilizados. Ajustes obrigatórios devem ser incorporados e submetidos à confirmação da versão final. Nenhum profissional precisa receber tokens, segredos de webhook, chaves privadas, dados de cartão ou dados de clientes.

## 9. Documentos de apoio

- `docs/contract-controls-draft.md`: controles preliminares de preço, cancelamento, dados e consentimentos.
- `docs/jurisprudence-contract-review-dossier.md`: fontes e perguntas normativas.
- `docs/requisitos-aprovacao-juridica-formal.md`: evidência mínima da manifestação.
- `docs/mercado-pago-event-validation-notes-2026-08-15.md`: eventos e limites dos testes.
- `docs/final-release-checklist.md`: sequência de liberação.
- `docs/activation-runbook-owner.md`: gates e autorizações operacionais.

## 10. Referências de apoio

[1] [Código de Defesa do Consumidor — Planalto](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)  
[2] [Decreto nº 7.962/2013 — comércio eletrônico](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm)  
[3] [LGPD — Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)  
[4] [MP nº 2.200-2/2001 — assinatura eletrônica](https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm)  
[5] [STJ — contratação digital e assinatura fora da ICP-Brasil](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/18032026-Terceira-Turma-valida-emprestimo-digital-com-assinatura-em-plataforma-nao-certificada-pela-ICP-Brasil.aspx)  
[6] [Mercado Pago — Webhooks](https://www.mercadopago.com.br/developers/en/docs/your-integrations/notifications/webhooks)

> **Conclusão:** o arquivo está pronto para revisão profissional detalhada. A contratação assistida pode permanecer separada do checkout automático. O gate jurídico e a cobrança recorrente permanecem protegidos até a manifestação formal vinculada às versões revisadas.
