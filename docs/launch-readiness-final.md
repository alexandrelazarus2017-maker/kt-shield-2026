# KT-Shield 2026 — Prontidão técnica para pré-lançamento

**Projeto:** KingsTech Technology & Security  
**Domínio:** https://kingstech-cfufadje.manus.space  
**Checkpoint desta revisão:** `2dbdeb24`

## Resumo executivo

O KT-Shield 2026 encontra-se tecnicamente funcional em **pré-lançamento**. A página institucional está publicada, o endpoint de Webhook do Mercado Pago está acessível e protegido por assinatura HMAC, e o processamento de pagamentos permanece deliberadamente em modo somente leitura. Essa separação é intencional: credenciais configuradas e entrega de notificações não equivalem à autorização para criar cobranças ou ativar assinaturas.

A suíte completa do projeto passou com **60 testes em 18 arquivos**, e o build de produção foi aprovado. O simulador do Mercado Pago confirmou a entrega de um evento de assinatura com HTTP 200; o ID observado na execução posterior foi `1234568`. Esse evento comprova entrega e resposta do endpoint, mas não comprova aprovação de pagamento recorrente.

## Estado verificado

| Área | Estado atual | Evidência |
|---|---|---|
| Site institucional | Publicado | Domínio `kingstech-cfufadje.manus.space` |
| Credenciais Mercado Pago | Protegidas | Access Token, Public Key e assinatura em campos seguros |
| Webhook | Ativo em modo read-only | HTTP 401 sem assinatura; HTTP 200 com HMAC válido |
| Anti-replay | Implementado | Janela padrão de 300 segundos |
| Classificação de eventos | Implementada de forma conservadora | Aprovação, rejeição, estorno e cancelamento não são aplicados automaticamente |
| Checkout produtivo | Não liberado | Exige destino oficial e autorização explícita |
| Cobrança automática | Bloqueada | `processingEnabled` permanece falso |
| Testes e build | Aprovados | 60 testes; build de produção concluído |

## Regras de segurança mantidas

O webhook rejeita chamadas sem assinatura e não processa eventos quando a configuração produtiva está incompleta. Eventos desconhecidos permanecem não acionáveis. O serviço somente pode ser ativado quando o provedor confirmar o estado do pagamento, quando houver proteção contra duplicidade e quando as regras de contrato, cancelamento, estorno e promoção estiverem aprovadas.

> A existência de um Access Token produtivo não autoriza, por si só, a criação de cobranças, a transferência de valores ou a ativação automática de clientes.

## Bloqueios de lançamento

A confirmação do tópico específico `subscription_authorized_payment` ainda é necessária. Também faltam a definição final dos identificadores e URLs dos planos, a configuração formal da promoção de primeiro ciclo, a confirmação da recorrência normal e a validação dos fluxos de cancelamento, estorno e idempotência no provedor.

A política de privacidade e o contrato continuam rascunhos operacionais até revisão jurídica brasileira. O processamento produtivo, a criação de clientes reais e qualquer movimentação financeira permanecem condicionados à autorização expressa do proprietário.

## Próxima ação segura

No painel do Mercado Pago, usar o simulador para confirmar especificamente o tópico de pagamento recorrente autorizado, registrando somente tópico, ação, ID sintético e código HTTP. Depois, revisar os planos e URLs oficiais no provedor. Nenhum teste deve usar cartão real, criar uma assinatura real ou alterar a flag de processamento sem autorização final.

## Referências

[1]: https://www.mercadopago.com.br/developers/pt/docs/checkout-pro/additional-content/notifications/webhooks "Mercado Pago — Webhooks"
[2]: https://www.mercadopago.com.br/developers/pt/news/2024/01/11/Webhooks-Notifications-Simulator-and-Secret-Signature "Mercado Pago — Simulador de notificações Webhooks e assinatura secreta"
[3]: https://www.mercadopago.com.br/developers/pt/docs/subscriptions/overview "Mercado Pago — Assinaturas"

## Atualização comercial — 14 de agosto de 2026

A tela autenticada de **Planos de assinatura → Criar plano → Mais configurações** foi inspecionada. Ela oferece data de cobrança, duração limitada ou ilimitada, período de teste gratuito, código de referência e URL de redirecionamento, mas não apresenta campo para cobrar um preço monetário diferente no primeiro ciclo e depois alterar automaticamente para a mensalidade normal.

Dessa forma, o checkout permanece deliberadamente bloqueado. Não foi criado um plano fixo de R$ 50,00, pois isso poderia cobrar esse valor além do primeiro ciclo promocional. A promoção permanece definida como R$ 50,00 no primeiro ciclo somente para os 100 primeiros cadastros efetivados e aprovados; da 101ª adesão aprovada em diante, há desconto único de R$ 49,99 no primeiro ciclo, resultando em Standard R$ 100,00/R$ 149,99, Professional R$ 150,00/R$ 199,99 e Advantage R$ 200,00/R$ 249,99. A arquitetura de transição precisa ser implementada e validada antes de liberar o checkout.

## Padrão comparativo oficial incorporado

A documentação oficial do Mercado Pago confirma que planos sem programação definem preço e frequência recorrentes, enquanto a documentação de Assinaturas com programação separa criação, estados, teste e produção. A referência oficial do Stripe mostra que desconto ou item único na primeira fatura é um controle de faturamento programado. Portanto, a recomendação para a KingsTech é não criar um plano fixo de R$ 50,00: a campanha deve validar elegibilidade, confirmar o pagamento aprovado de forma idempotente e só então estabelecer a recorrência normal. As fontes completas estão em `docs/market-patterns-findings.md`.

## Auditoria de hospedagem — 14 de agosto de 2026

A auditoria confirmou que o site, o backend, o endpoint protegido de webhook, as regras compartilhadas de faturamento e os testes do KT-Shield estão alojados no ambiente de nuvem do projeto. Isso significa que o código está disponível para execução no serviço hospedado, não que o detector esteja autorizado a operar de forma autônoma sobre clientes reais.

A operação produtiva permanece bloqueada por desenho: `processingEnabled` continua falso, o webhook trabalha em modo somente leitura e eventos de pagamento não ativam assinaturas por declaração genérica. O próximo marco técnico é validar o payload específico de pagamento recorrente autorizado, conectar as URLs oficiais dos planos e executar um teste reversível com autorização expressa do proprietário.

## Integração Mercado Livre — conclusão da pesquisa oficial

A integração planejada deve usar OAuth 2.0 server-side, com `state` imprevisível por tentativa, redirect URI HTTPS estático e PKCE quando habilitado. O projeto deve solicitar primeiro escopo de leitura, armazenar tokens exclusivamente no servidor e separar cada token, publicação, pedido e notificação por `sellerId`. Escopos de escrita e operação offline somente devem ser habilitados quando uma função concreta exigir isso e após revisão do proprietário.[4] [5]

A documentação oficial também indica que a aplicação pode selecionar tópicos de notificação como Orders, Messages, Items, Catalog, Shipments e Promotions, mas a KingsTech não deve ativar todos por padrão. O MVP precisa confirmar os tópicos reais, validar duplicatas e eventos fora de ordem e processar notificações em modo observação antes de qualquer decisão automática. O detalhamento completo está em `docs/mercado-livre-integration-findings.md`.[6]

## Referências adicionais

[4]: https://developers.mercadolivre.com.br/pt_br/autenticacao-e-autorizacao "Mercado Livre Developers — Autenticação e Autorização"
[5]: https://developers.mercadolibre.com.ni/pt_br/crie-uma-aplicacao-no-mercado-livre "Mercado Livre Developers — Crie uma aplicação"
[6]: https://developers.mercadolivre.com.br/pt_br/notificacoes "Mercado Livre Developers — Notificações"

## Atualização pós-checkpoint — destinos independentes por plano

A camada comercial agora aceita destinos independentes para Standard, Professional e Advantage por meio de `MERCADO_PAGO_STANDARD_URL`, `MERCADO_PAGO_PROFESSIONAL_URL` e `MERCADO_PAGO_ADVANTAGE_URL`. O site utiliza a URL específica do plano quando fornecida e mantém fallback seguro para contato quando ela não existe. Essa alteração não cria URLs: os valores devem ser emitidos pelo provedor oficial. Checkout produtivo e processamento financeiro continuam bloqueados até confirmação das URLs, webhooks, contrato e autorização final.

## Atualização final — MEI, enquadramento e governança contratual

A pesquisa oficial do Portal do Empreendedor e do STJ foi registrada em `docs/mei-and-legal-structure-findings.md`. O projeto não afirma que a KingsTech é MEI nem incorpora incentivos tributários à oferta: a atividade tecnológica, o CNAE, o limite de receita, as obrigações e a elegibilidade devem ser confirmados por contador. A documentação também registra que relações entre pessoas jurídicas podem receber proteção consumerista conforme destinação final e vulnerabilidade concreta, reforçando transparência, aceite versionado, preços explícitos, limites do serviço e ausência de garantia absoluta.

## Atualização jurídica complementar — evidência digital e limites contratuais

O dossiê `docs/jurisprudence-contract-review-dossier.md` consolida fontes oficiais do STJ, da MP nº 2.200-2/2001 e da LGPD. Ele reforça três requisitos de projeto: preservar prova proporcional de aceite eletrônico; separar consentimentos e finalidades de dados; e manter cláusulas de manutenção, incidentes e limitação de responsabilidade claras, equilibradas e sujeitas à análise do caso concreto. O material não aprova o contrato nem habilita `KT_SHIELD_LEGAL_REVIEW_APPROVED`; essa flag só poderá ser acionada após revisão profissional documentada.
