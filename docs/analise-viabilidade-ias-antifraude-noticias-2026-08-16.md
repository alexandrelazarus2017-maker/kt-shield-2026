# Análise de viabilidade — IAs antifraude e monitoramento de notícias

**Projeto:** KT-Shield 2026  
**Data:** 16 de agosto de 2026  
**Autor:** Manus AI  
**Status:** análise preliminar; nenhuma IA nova foi ativada em produção.

## Hipótese confirmada pelo proprietário

O sistema terá três camadas de inteligência. A primeira e a terceira serão responsáveis por analisar sinais de vendas, chargebacks e evidências recebidas. A segunda será uma coletora de inteligência de ameaças: ela buscará arquivos, alertas e descrições públicas de possíveis novos golpes e encaminhará artefatos normalizados para as duas analistas.

As duas IAs analistas poderão transformar esses artefatos em indicadores, regras de detecção e recomendações defensivas testáveis. O termo correto para o resultado é **detectar e orientar a prevenção**: o sistema pode informar “possível fraude detectada” e sugerir uma proteção, mas não promete impedir a fraude, não executa arquivos suspeitos e não aplica bloqueios ou mudanças produtivas automaticamente.

As novas IAs não terão autoridade para aprovar ou recusar pagamentos, bloquear pessoas, cancelar serviços, acusar fraude ou enviar comunicações coercitivas. A finalidade é comparar análises, manter o sistema atualizado sobre padrões públicos de fraude, facilitar rastreamento de eventos e oferecer ao cliente uma resposta mais rápida, explicável e assertiva para revisão humana.

Os critérios de sucesso do piloto serão qualidade e clareza dos sinais, cobertura de padrões, tempo de resposta, divergência entre analisadores, taxa de encaminhamento para revisão e atualização verificável das fontes. Nenhum desses indicadores será usado, sozinho, para criar uma decisão financeira automática.

## Conclusão executiva

A proposta é **tecnicamente viável**, mas deve ser implementada como um sistema de apoio à decisão, e não como um mecanismo autônomo de recusa de pagamentos, acusação de pessoas ou ativação financeira. A arquitetura atual já possui uma camada server-side para chamadas LLM, autenticação administrativa, webhooks seguros, estados de pagamento e flags de lançamento. Contudo, ainda não possui tabelas para veredictos de IA, comparação de analistas, casos antifraude, fontes de notícias, itens monitorados ou estado de atualização.

A primeira capacidade pode combinar um analisador determinístico, baseado em regras e sinais já disponíveis, com um segundo analisador de IA que produz uma avaliação estruturada. Os dois resultados devem ser armazenados separadamente, comparados e enviados para revisão humana. A competição não deve significar que o sistema escolha automaticamente o modelo “vencedor” e cobre, bloqueie ou acuse alguém; o resultado final deve ser uma recomendação auditável.

A segunda capacidade pode ingerir fontes públicas e permitidas, normalizar artigos e alertas, eliminar duplicatas, classificar o tema e sugerir atualização de regras. O monitoramento não deve alterar regras produtivas automaticamente. Fontes adequadas incluem alertas do Governo Digital/CISC, estatísticas e notificações do CERT.br e alertas da CISA. O CISC publica alertas sobre campanhas de phishing e pagamentos fraudulentos, o CERT.br publica estatísticas mensais de incidentes notificados voluntariamente e a CISA mantém uma área de alertas e advisories com filtros por tema, setor e técnica.[1] [2] [3]

## Capacidade 1 — Dupla análise antifraude e chargeback

| Elemento | Proposta | Limite obrigatório |
|---|---|---|
| Analisador A | Motor determinístico de regras, sinais de pagamento, histórico permitido, idempotência, estado do provedor e contexto transacional. | Não deve tratar uma regra isolada como prova de fraude. |
| Analisador B | Modelo LLM server-side produzindo JSON estruturado com sinais observados, incertezas, fatores de risco, fatores que reduzem o risco e recomendação de revisão. | Não deve receber tokens, CVV, senha, número completo de cartão ou dados desnecessários. |
| Competição | Os dois analisadores recebem o mesmo pacote minimizado de sinais e geram resultados independentes. O sistema compara divergências, confiança calibrada e justificativas. | “Vencedor” não pode autorizar cobrança, bloquear conta ou acusar pessoa automaticamente. |
| Saída | `low_review`, `manual_review`, `high_review` ou `insufficient_data`, acompanhados dos sinais e da versão de cada analisador. | A saída é recomendação operacional, não sentença, score de caráter ou declaração de que alguém é golpista. |
| Chargeback | Correlacionar disputa/chargeback com a transação, preservar evidências e orientar resposta do comerciante. | Chargeback pode decorrer de fraude, desacordo, erro ou uso não autorizado; não prova má-fé do comprador. |
| Aprovação | O proprietário ou operador autorizado decide o próximo passo, especialmente em pagamentos e cancelamentos. | Nenhuma IA recebe permissão para gastar, transferir, cobrar ou ativar assinatura sozinha. |

### Dados mínimos de entrada

O pacote de análise deve usar somente dados necessários à finalidade: identificador opaco do evento, comerciante, valor/faixa de valor, moeda, método genérico de pagamento, estado do provedor, histórico de eventos permitido, sinais técnicos minimizados e informações de entrega estritamente necessárias. Dados completos de cartão, segredos, credenciais e conteúdo não relacionado devem ficar fora do prompt.

### Dados de saída recomendados

A resposta deve ser validada por JSON Schema e conter: `risk_band`, `review_recommendation`, `signals`, `counter_signals`, `uncertainties`, `analyst_version`, `model_id`, `created_at` e `human_review_required`. A competição deve ser avaliada com métricas como precisão, recall, taxa de falso positivo, taxa de falso negativo, cobertura e tempo de decisão. Sem uma base histórica rotulada, os resultados devem ser tratados como experimento controlado, não como prova de superioridade.

## Capacidade 2 — IA de monitoramento preventivo de notícias sobre novas fraudes

Nesta primeira etapa, esta IA não analisa compradores nem decide o destino de uma venda. Sua função é acompanhar o ambiente virtual em fontes públicas e permitidas, identificar novas formas descritas de fraude antes que se tornem comuns para o cliente, preparar um alerta e encaminhá-lo para curadoria. O alerta pode ser usado para atualização de orientação, treinamento e preparação de regras; não representa previsão certa de uma fraude futura.

| Etapa | O que faz | Controle necessário |
|---|---|---|
| Coleta | Consulta fontes públicas, RSS ou APIs permitidas em intervalos definidos. | Respeitar termos de uso, robots, limites de requisição e atribuição. |
| Normalização | Extrai título, resumo, data, URL, entidade, país, vetor e categoria. | Conservar a fonte original e o horário da coleta. |
| Deduplicação | Agrupa cópias e atualizações do mesmo alerta. | Não apagar a fonte; manter histórico de versões. |
| Classificação | Classifica phishing, Pix, boleto, cartão, conta, malware, engenharia social, chargeback ou outro tema. | Classificação não é confirmação independente de que o fato ocorreu. |
| Síntese | Produz resumo operacional e possíveis sinais a estudar. | Não copiar integralmente conteúdo protegido; não gerar instruções ofensivas. |
| Curadoria | Um administrador aprova, arquiva ou rejeita a entrada e decide se há regra candidata. | Nenhuma notícia altera regra produtiva automaticamente. |
| Atualização | Registra uma proposta de atualização para revisão e teste offline. | Mudança produtiva exige teste, versão, aprovação e rollback. |
| Publicação | Exibe apenas resumos e links aprovados, sem dados privados de compradores. | Atribuir a fonte e a data; indicar incertezas. |

### Fontes preliminarmente adequadas

O Centro Integrado de Segurança Cibernética do Governo Digital publicou alerta sobre campanhas que usam WhatsApp, dados pessoais e páginas falsas para induzir pagamentos via boleto ou Pix; o conteúdo recomenda consultar portais oficiais e não pagar links recebidos por mensagens.[1] O CERT.br informa que suas estatísticas são notificações voluntárias, atualizadas mensalmente, e separa categorias como fraude, phishing e malware; essa característica deve ser registrada para não interpretar os números como censo completo.[2] A CISA mantém alertas e advisories com filtros por tipo, setor, técnica MITRE ATT&CK e ano, o que é útil para classificação de ameaças, embora o conteúdo seja principalmente internacional.[3]

## Arquitetura existente e lacunas

| Componente | Situação observada | Implicação |
|---|---|---|
| LLM server-side | Disponível por helper interno, com seleção de modelo, JSON Schema, retry e ferramentas. | Permite prototipar a IA B com credencial protegida no servidor. |
| Regras e pagamentos | Estados, webhooks HMAC e deduplicação já existem. | Permite alimentar a análise sem abrir cobrança automática. |
| Banco de dados | Há tabelas de checkout, promoção e receipts de eventos, mas não há tabelas específicas para analistas, veredictos, casos ou notícias. | Será necessário migration/schema antes da implementação persistente. |
| Agendamento | O projeto possui Heartbeat; callbacks devem usar `/api/scheduled/*`, autenticar a tarefa e ser idempotentes. | O monitor de notícias pode rodar como tarefa periódica, sem `setInterval` ou `node-cron`. |
| Interface | Existe Control Plane administrativo e fronteira público/privado. | Comparações, curadoria e auditoria devem ficar no painel administrativo. |
| Secrets | Credenciais do LLM são injetadas no servidor. | Não chamar LLM do cliente e não incluir segredo nos prompts. |

## Alternativas de implementação

| Abordagem | Trade-offs | Custo | Complexidade |
|---|---|---:|---:|
| Regras + dois analisadores server-side + atualização de notícias algumas vezes por dia | Melhor equilíbrio para o projeto atual; exige schema, fila/cron, curadoria e testes. A frequência limitada reduz custo e ruído. | Chamadas LLM consomem créditos do projeto; HTTP/RSS públicos normalmente não têm custo de uso. | Média |
| Regras determinísticas + um LLM somente para classificação e resumo | Mais barato e simples; não implementa competição real entre dois analisadores e oferece menos diversidade de opinião. | Menor consumo de LLM. | Baixa |
| Dois modelos LLM fortes em paralelo + monitoramento quase em tempo real | Mais diversidade e latência menor para notícias, mas aumenta custo, complexidade, falsos positivos e necessidade de avaliação. | Maior consumo de LLM; hospedagem persistente pode ser necessária para baixa latência. | Alta |

A primeira opção é a mais adequada para um piloto controlado, mas a escolha definitiva deve considerar volume de transações, frequência desejada, orçamento de chamadas LLM, disponibilidade de dados rotulados e exigência de latência.

## Governança e segurança

A IA não deve tomar decisões de cobrança, transferência, cancelamento, suspensão definitiva ou comunicação policial. Divergências entre os dois analisadores devem elevar o caso para revisão humana. Cada resultado precisa conservar versão do prompt/política, modelo, sinais de entrada minimizados, horário, decisão humana e motivo de eventual override.

O monitor de notícias deve produzir inteligência defensiva. Ele não deve visitar comunidades criminosas, coletar credenciais, testar sistemas, executar código encontrado em artigos, publicar acusações ou transformar uma notícia em regra de bloqueio. A atualização automática deve parar em uma proposta revisável.

## Veredito de viabilidade

A capacidade antifraude é **viável como piloto server-side**, desde que comece com dados minimizados, saída estruturada, comparação auditável e revisão humana. A capacidade de notícias é **viável como monitor periódico curado**, começando com fontes públicas confiáveis e sem promessa de cobertura total da internet. Nenhuma das duas deve ser habilitada como mecanismo autônomo de cobrança, bloqueio irreversível ou identificação criminal.

## Referências

[1]: https://www.gov.br/cisc/pt-br/alertas-de-golpes-digitais/golpistas-enviam-mensagens-no-whatsapp-se-passando-por-entidades-do-governo "CISC — Golpistas enviam mensagens no WhatsApp se passando por entidades do governo"
[2]: https://stats.cert.br/incidentes/ "CERT.br — Incidentes Notificados ao CERT.br"
[3]: https://www.cisa.gov/news-events/cybersecurity-advisories "CISA — Cybersecurity Alerts & Advisories"
