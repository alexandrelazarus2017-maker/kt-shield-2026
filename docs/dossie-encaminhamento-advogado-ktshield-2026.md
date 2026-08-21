# Dossiê técnico-jurídico para revisão profissional — KT-Shield 2026

> **Documento de trabalho para revisão profissional.** Este dossiê organiza o produto, o modelo comercial, o fluxo técnico e as perguntas jurídicas para análise por profissional habilitado. **Não é parecer jurídico, não aprova cláusulas, não confirma licitude do lançamento e não autoriza, por si só, cobrança, aceite vinculante, ativação de assinatura ou abertura de gate produtivo.**

**Versão do dossiê:** 2.0 — 16 de agosto de 2026  
**Fornecedor:** KingsTech Technology & Security  
**CNPJ informado:** 67.122.880/0001-40  
**Produto:** KT-Shield 2026  
**Natureza do serviço:** plataforma online de apoio à prevenção e gestão de risco em operações de comércio eletrônico  
**Canal operacional informado:** +55 37 99838-9993  
**E-mail empresarial informado:** kingstachalexandre@gmail.com  

## 1. Finalidade e escopo da revisão

A KingsTech solicita revisão profissional da documentação e do fluxo de contratação do KT-Shield 2026 antes do uso comercial pleno. O objetivo é obter uma manifestação escrita, vinculada às versões efetivamente analisadas, que classifique cada bloco como aprovado, aprovado com ajustes, não aprovado ou fora do escopo.

O KT-Shield é apresentado como ferramenta de apoio à prevenção e gestão de risco. Ele não é seguro, não garante ausência de fraude ou chargeback, não promete recuperação financeira, não determina culpa, não substitui o provedor de pagamento, não substitui investigação oficial e não deve produzir decisão irreversível exclusivamente por automação. A decisão comercial final e a autorização de cobrança permanecem sob controle do comerciante e, no modo assistido, do proprietário da KingsTech.

A revisão deve abranger tanto a contratação entre KingsTech e seus clientes empresariais quanto o tratamento de dados realizado para operar integrações, receber eventos de pagamento, registrar evidências e apresentar alertas de risco. A análise deve distinguir, quando aplicável, relações empresariais, relações de consumo, titulares de dados, operadores, controladores e terceiros integrados.

## 2. Descrição funcional sem exposição da lógica proprietária

O cliente acessa o site, conhece os planos, pode solicitar um Teste de Stress de duas horas e pode manifestar interesse em contratar o serviço. O site não coleta dados completos de cartão. A cobrança deve ocorrer no ambiente do provedor de pagamento, por link ou fluxo oficial, e o sistema só pode ativar recursos após confirmação confiável do evento correspondente.

No modo de contratação assistida, o cliente cria uma intenção autenticada com o plano selecionado e a versão documental apresentada. A intenção fica pendente. O proprietário revisa a solicitação e autoriza manualmente o envio da cobrança. Nenhuma cobrança, assinatura recorrente ou ativação definitiva deve ocorrer apenas por visita, cadastro, geração de link ou declaração manual de pagamento.

Após o provedor confirmar o evento, o sistema correlaciona a intenção com o recurso externo por identificador opaco, valida a assinatura do webhook, aplica deduplicação e registra uma transição idempotente. O sistema não deve tratar uma resposta visual, um e-mail isolado ou uma afirmação do cliente como prova suficiente de pagamento aprovado.

O produto pode receber sinais de risco provenientes de transações e integrações autorizadas. Esses sinais devem ser apresentados como apoio à decisão, e não como afirmação de que uma pessoa é fraudadora, desonesta, criminosa ou de má-fé. Qualquer integração futura com fontes oficiais de identidade ou autoridades exigiria projeto jurídico, institucional e técnico separado, com finalidade específica e autorização competente.

## 3. Modelo comercial submetido à revisão

| Elemento | Proposta atualmente documentada | Questão que exige análise profissional |
|---|---|---|
| Planos | Standard, Professional e Advantage, com cobrança mensal | Clareza do serviço, periodicidade, entrega, reajuste e data de cobrança. |
| Preços recorrentes | Standard R$ 149,99; Professional R$ 199,99; Advantage R$ 249,99 | Conferir consistência entre site, planos do provedor, contrato e comunicação comercial. |
| Primeiras 100 adesões | R$ 50,00 no primeiro ciclo somente para as primeiras 100 adesões efetivamente aprovadas | Definir “adesão efetivada”, critério de contagem, disponibilidade, prova, publicidade e transição de preço. |
| A partir da 101ª adesão | Desconto único de R$ 49,99 no primeiro ciclo: R$ 100,00, R$ 150,00 ou R$ 200,00 conforme o plano; ciclos seguintes no preço recorrente | Validar destaque, comparação de valores, duração do desconto e ausência de ambiguidade. |
| Fidelidade proposta | Permanência mínima de 12 meses | Validar transparência, proporcionalidade, arrependimento, rescisão antecipada e eventual compensação. |
| Teste de Stress | Duas horas gratuitas, sem cobrança e sem ativação automática | Separar teste, pré-cadastro, oferta e contratação; evitar promessa de resultado. |
| Contratação assistida | Solicitação pendente, autorização manual do proprietário, envio posterior de cobrança oficial | Confirmar aceite, momento de formação contratual, cancelamento, prova e responsabilidades. |
| Secure Showcase | Divulgação opcional de produto do cliente durante a contratação, somente com autorização separada | Avaliar consentimento, publicidade, responsabilidade por conteúdo, retirada e proteção de dados. |

Os valores e a redação final da promoção devem ser conferidos contra a configuração produtiva real. Não deve existir plano fixo artificial de R$ 50,00 se o provedor não oferecer essa modalidade; a promoção deve ser implementada por fluxo juridicamente aprovado e tecnicamente verificável.

## 4. Fidelidade, cancelamento e direito de arrependimento

A proposta de permanência mínima de 12 meses precisa ser examinada conforme o tipo de cliente, a natureza do serviço, a forma de contratação e a existência de relação de consumo. O documento final deve informar de modo ostensivo a duração, os benefícios concedidos, a periodicidade, as hipóteses de rescisão, os efeitos do cancelamento e a eventual consequência econômica.

O contrato não deve aplicar multa, compensação ou cobrança posterior com base apenas em texto preliminar. Qualquer consequência de rescisão antecipada deve ser clara, proporcional, previamente apresentada e compatível com normas imperativas. O direito de arrependimento, quando aplicável, deve ter canal, prazo, protocolo, restituição e comunicação ao provedor definidos.

A política de inadimplência deve separar pagamento pendente, recusado, cancelado, estornado, chargeback e falha técnica. Antes de suspender o acesso, o fluxo deve registrar o evento, comunicar o cliente por canal autorizado e oferecer instrução de regularização. A reativação somente deve ocorrer depois de confirmação confiável do provedor.

## 5. Oferta, promoção e comunicação ao cliente

A promoção deve ser exibida antes do aceite, com o preço do primeiro ciclo, o preço dos ciclos seguintes, a data ou regra de cobrança, a quantidade limitada de vagas e o critério objetivo de elegibilidade. Visita, formulário, intenção, geração de link ou tentativa recusada não devem consumir uma vaga. O texto deve indicar se a reserva ocorre somente após aprovação do pagamento pelo provedor.

A comunicação não deve afirmar proteção absoluta, eliminação de fraude, recuperação garantida, aprovação automática, identificação certa de criminosos ou redução financeira garantida. O produto deve ser descrito como apoio à prevenção e gestão de risco, com necessidade de revisão humana e dependência de dados e provedores autorizados.

Toda publicidade, depoimento, métrica, alerta ou exemplo deve ser real, verificável e identificado como demonstração quando não representar operação de cliente. Não devem ser criadas avaliações, depoimentos ou resultados fictícios.

## 6. Proteção de dados e governança

A revisão deve definir o controlador e os operadores em cada fluxo. O cadastro deve coletar somente dados necessários para identificar o contratante, executar o plano, prestar suporte, cumprir obrigação legal ou registrar a contratação. Não se devem coletar senha, token, número completo de cartão, CVV ou credenciais em formulário comum.

O tratamento de dados deve separar, quando necessário, execução contratual, prevenção à fraude, cumprimento de obrigação legal, exercício regular de direitos, segurança, suporte, marketing e Secure Showcase. Consentimentos opcionais devem ser separados, destacados, demonstráveis, revogáveis e não podem ser condição para o serviço essencial quando não forem necessários.

Histórico de risco deve ser limitado ao comerciante e à finalidade autorizada, com pseudonimização quando possível, prazo de retenção, controle de acesso, auditoria, correção de dados e canal de contestação. Um chargeback ou score de risco não deve transformar automaticamente o titular em “fraudador”. Qualquer decisão exclusivamente automatizada que afete interesses do titular exige análise específica e mecanismo de revisão.

Biometria, reconhecimento facial, dados criminais e eventual consulta a bases oficiais não fazem parte da liberação atual. Qualquer projeto de cooperação institucional para alertas às autoridades exigiria finalidade específica, base legal, fonte oficial, acordo de acesso, revisão humana, segurança, registro de consultas e protocolo de comunicação. O produto não deve criar lista privada de criminosos ou realizar policiamento privado.

## 7. Assinatura eletrônica e evidências

O fluxo deve preservar a versão do documento, o texto apresentado, a data e hora em UTC, o identificador da intenção, a ação verificável do contratante, a confirmação da versão e a cópia conservável do contrato. O sistema deve permitir demonstrar que o cliente teve acesso às condições antes do aceite.

A existência de meio eletrônico não certificado, isoladamente, não resolve nem invalida toda a análise. A força probatória depende do conjunto de elementos de autoria, integridade, manifestação de vontade, rastreabilidade e coerência. A profissional deve indicar quais evidências são suficientes e quais ajustes são necessários.

## 8. Integrações e segurança operacional

O Mercado Pago é a fonte de verdade para estados de pagamento e assinatura. Webhooks devem ser recebidos em HTTPS, ter assinatura validada, proteção contra replay, deduplicação e transições idempotentes. O sistema deve distinguir Link de Pagamento, pré-aprovação recorrente e outros recursos.

O Mercado Livre e a Meta/WhatsApp devem ser tratados como integrações separadas, com escopos, autorizações, papéis e dados necessários documentados. O segredo de webhook, Access Token, Client Secret, chaves privadas e credenciais nunca devem ser inseridos no contrato ou enviados à profissional.

A operação deve ter logs sem segredos, segregação de ambiente, banco de testes isolado, controle administrativo e autorização manual para operações financeiras críticas. Nenhum gate produtivo deve ser ligado por texto, teste visual ou declaração do cliente.

## 9. Evidências de testes Mercado Pago

As evidências existentes devem ser descritas com precisão, sem ampliar o resultado:

| Evidência | Resultado | Limite da conclusão |
|---|---|---|
| Link de Pagamento sandbox de R$ 1,00 | Pagamento comum sandbox aprovado e visualmente confirmado | Não comprova aprovação de assinatura recorrente. |
| Pré-aprovação pendente com token próprio do vendedor de teste | Recurso criado como `pending` | Demonstra criação e correlação técnica; não demonstra aprovação recorrente. |
| Limpeza do teste | Recurso `pending` cancelado sem cobrança | Demonstra reversibilidade e ausência de débito naquele teste. |
| Webhook publicado | Requisições sem assinatura rejeitadas; prova HMAC sintética aceita | Demonstra proteção técnica do endpoint; não substitui evento financeiro real aprovado. |
| Credencial produtiva | Consulta somente leitura respondeu e os planos produtivos foram encontrados como ativos | Não autoriza, por si só, abertura de cobrança ou aprovação jurídica. |

A confirmação `approved` de uma assinatura recorrente não deve ser declarada como realizada enquanto não houver evidência específica desse recurso. Essa distinção é essencial para a revisão profissional e para a comunicação ao cliente.

## 10. Perguntas que exigem resposta profissional

| Bloco | Pergunta para decisão |
|---|---|
| Relação contratual | O cliente-alvo é empresa, consumidor ou ambos? Quais cláusulas variam por público? |
| Fidelidade | A permanência de 12 meses é válida no modelo proposto? Qual regra proporcional de rescisão deve ser adotada? |
| Arrependimento | Em quais cenários incide? Como será exercido, registrado e restituído? |
| Promoção | A redação das 100 primeiras adesões e do desconto de R$ 49,99 é clara e comprovável? |
| Cobrança | Quando nasce a obrigação, qual é o evento de aprovação e qual é o procedimento de cancelamento/estorno? |
| Privacidade | Quem é controlador, quais bases legais se aplicam, por quanto tempo os dados são retidos e com quem são compartilhados? |
| Automação | Quais alertas podem ser exibidos e quais decisões exigem revisão humana? |
| Integrações | O contrato informa adequadamente Mercado Pago, Mercado Livre, Meta e eventuais operadores? |
| Showcase | A autorização de divulgação é realmente opcional e facilmente revogável? |
| Responsabilidade | Quais limitações são válidas sem excluir obrigações legais ou responsabilidade por falha própria? |
| Evidência | Qual conjunto de registros comprova aceite, pagamento, evento, contestação e atendimento? |
| Publicação | Quais documentos e avisos devem estar publicados antes do checkout? |

## 11. Documentos de apoio no projeto

| Documento | Finalidade |
|---|---|
| `docs/contract-controls-draft.md` | Controles preliminares de preço, cancelamento, dados e consentimentos. |
| `docs/jurisprudence-contract-review-dossier.md` | Fontes e perguntas sobre contratação digital, consumidor e proteção de dados. |
| `docs/requisitos-aprovacao-juridica-formal.md` | Elementos mínimos de uma manifestação profissional rastreável. |
| `docs/mercado-pago-event-validation-notes-2026-08-15.md` | Eventos, correlação, idempotência e limites do teste. |
| `docs/final-release-checklist.md` | Sequência de revisão técnica, jurídica e operacional. |
| `docs/activation-runbook-owner.md` | Gates, ambientes e autorizações operacionais. |
| `docs/internal-reserve-policy.md` | Regra interna de reserva e autorização manual de despesas. |

## 12. Forma mínima da manifestação profissional

A devolutiva deve identificar o nome profissional, número da OAB e seccional, data, documentos e versões analisados, escopo, premissas, limitações e conclusão por bloco. A classificação recomendada é **aprovado**, **aprovado com ajustes**, **não aprovado** ou **fora do escopo**.

A KingsTech deve arquivar a manifestação, registrar quais ajustes foram incorporados e vincular a versão publicada à versão analisada. A manifestação não deve incluir ou solicitar tokens, Client Secrets, segredos de webhook, dados de cartão ou dados de clientes.

Até a manifestação formal e a incorporação dos ajustes obrigatórios, `KT_SHIELD_LEGAL_REVIEW_APPROVED` deve permanecer desativado. O site pode operar em pré-lançamento, Teste de Stress gratuito e contratação assistida sem cobrança automática, conforme os limites aprovados no código.

## 13. Referências normativas e técnicas

[1] [Decreto nº 7.962/2013 — contratação no comércio eletrônico](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm).  
[2] [Lei nº 8.078/1990 — Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm).  
[3] [Lei nº 13.709/2018 — LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).  
[4] [Medida Provisória nº 2.200-2/2001 — assinatura eletrônica](https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm).  
[5] [STJ — contratação digital e assinatura fora da ICP-Brasil](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/18032026-Terceira-Turma-valida-emprestimo-digital-com-assinatura-em-plataforma-nao-certificada-pela-ICP-Brasil.aspx).  
[6] [STJ — direito de arrependimento em contratação pela internet](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias-antigas/2015/2015-05-03_08-00_Consumidor-que-compra-pela-internet-tem-assegurado-o-direito-de-se-arrepender.aspx).  
[7] [Mercado Pago — Webhooks](https://www.mercadopago.com.br/developers/en/docs/your-integrations/notifications/webhooks).  
[8] [Mercado Pago — gerenciamento de pagamentos de assinaturas](https://www.mercadopago.com.ar/developers/en/docs/subscriptions/additional-content/payment-management).  

> **Conclusão operacional:** o material está pronto para revisão profissional detalhada. A contratação assistida pode permanecer disponível nos limites definidos, mas a assinatura recorrente automática, a ativação sem autorização e a declaração de aprovação jurídica permanecem bloqueadas até a manifestação formal vinculada às versões revisadas.
