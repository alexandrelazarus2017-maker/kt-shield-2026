# Matriz de revisão jurídica automatizada — KT-Shield 2026

> **Finalidade:** organizar uma análise documental por IA com fontes verificáveis. **Não é parecer jurídico, não substitui consultoria/assessoria jurídica e não autoriza lançamento financeiro.** A Lei nº 8.906/1994 inclui consultoria e assessoria jurídicas entre as atividades privativas de advocacia. [1]

## 1. Regra de uso da análise automatizada

A análise de IA deve procurar **inconsistências, omissões, exigências legais e fontes primárias**, e não produzir uma “aprovação positiva” predeterminada. Todo achado precisa indicar: dispositivo legal ou precedente, link da fonte primária, trecho aplicável, impacto no texto e correção sugerida. Resposta sem fonte verificável deve ser marcada como **não confirmada**.

Antes do upload, usar apenas a versão pública/redigida do dossiê. Não enviar tokens, chaves de API, segredos de webhook, dados de clientes, documentos pessoais, registros de pagamentos ou dados de autenticação. A LGPD exige finalidade, necessidade, transparência, segurança e prestação de contas no tratamento de dados. [2]

## 2. Matriz de controles do lançamento

| Controle | Evidência atual | Revisão por IA | Estado para lançamento financeiro |
|---|---|---|---|
| Identificação do fornecedor | CNPJ, endereço, e-mail e canais informados no dossiê | Conferir redação, destaque e consistência com a oferta | **Pendente de validação jurídica** |
| Informações da oferta | Planos, recorrência, promoção, limite e data de cobrança documentados | Conferir clareza, preço por ciclo e ausência de ambiguidade | **Pendente de validação jurídica** |
| 100 vagas a R$ 50,00 | Reserva somente após pagamento oficialmente aprovado; trilha idempotente implementada | Conferir publicidade, elegibilidade e comunicação de esgotamento | **Pendente de validação jurídica e teste do provedor** |
| Desconto após a 100ª adesão | Primeiro ciclo: R$ 100/R$ 150/R$ 200; recorrência normal documentada | Conferir transparência de cada valor e momento de cobrança | **Pendente de validação jurídica** |
| Fidelidade de 12 meses | Proposta documentada; multa/compensação não implementada | Examinar cabimento, arrependimento, rescisão e inadimplência | **Bloqueado até parecer profissional** |
| Arrependimento/cancelamento | Rascunho de fluxo e canal; sem redação final aprovada | Verificar conformidade com CDC/Decreto e estorno pelo meio de pagamento | **Bloqueado até parecer profissional** |
| Aceite digital | Versão, plano, data/hora e referência externa preparados | Conferir suficiência da prova e preservação da cópia contratual | **Pendente de validação jurídica** |
| Privacidade/LGPD | Separação de consentimentos prevista; política definitiva pendente | Mapear controlador, bases legais, retenção, compartilhamentos e direitos | **Bloqueado até texto final** |
| Secure Showcase | Consentimento individual e separação de dados privados projetados | Conferir autorização de divulgação, revogação e responsabilidade publicitária | **Pendente de validação jurídica** |
| Manutenção e incidentes | Cláusula equilibrada em rascunho, sem exclusão absoluta de responsabilidade | Verificar proporcionalidade e direitos indisponíveis | **Pendente de validação jurídica** |
| Pagamentos e webhooks | HMAC, anti-replay, correlação e idempotência implementados | Não é substituído por IA: validar evento real de aprovação, duplicidade, cancelamento e estorno | **Bloqueado até teste reversível oficial** |

O Decreto nº 7.962/2013 exige, nas contratações eletrônicas de consumo, identificação e contato do fornecedor, condições integrais da oferta, resumo contratual, correção de erros, confirmação de aceite, cópia conservável, atendimento eletrônico e meio eficaz de arrependimento. [3] A matriz deve ser lida em conjunto com esses requisitos, sem presumir automaticamente que qualquer contratação se enquadra de forma idêntica; o advogado deve definir o regime aplicável ao público concreto.

## 3. Prompt de revisão para plataforma jurídica de IA

Copie o texto abaixo junto com a versão redigida do dossiê. Não anexe credenciais nem dados de terceiros.

```text
Atue como ferramenta de pesquisa e revisão documental do Direito brasileiro. Não emita parecer jurídico, não declare que a operação está “legalizada” e não gere conclusão positiva sem evidência.

Analise o dossiê do produto digital KT-Shield 2026 sob estes temas: contratação eletrônica, oferta e publicidade, promoção de primeiro ciclo, fidelidade de 12 meses, arrependimento/cancelamento, aceite eletrônico, LGPD, consentimentos opcionais, responsabilidade por manutenção/incidentes e comunicação de cobrança.

Para cada tema, entregue uma tabela com: (1) exigência ou risco; (2) fonte primária verificável; (3) link direto; (4) trecho ou tese relevante; (5) confronto com o texto do dossiê; (6) redação ou ação corretiva; (7) classificação: adequado, incompleto, crítico ou não confirmado.

Use prioritariamente Planalto, STJ, STF, ANPD e atos oficiais. Não invente precedentes nem citações. Marque “não confirmado” quando não houver fonte primária. Diferencie requisito legal, interpretação jurisprudencial e boa prática. No final, liste apenas bloqueios objetivos que precisam de revisão por advogado e testes técnicos que uma IA não pode substituir.
```

## 4. Protocolo comparativo

| Etapa | Ação | Critério de aprovação interna |
|---|---|---|
| A | Rodar a matriz em uma plataforma com fontes verificáveis | A saída possui URL primária para todos os pontos críticos. |
| B | Rodar a mesma matriz em uma segunda plataforma | Convergência de fontes ou explicação documentada para divergências. |
| C | Conferir manualmente as URLs do Planalto/STJ | Nenhuma citação essencial é inexistente, desatualizada ou fora de contexto. |
| D | Atualizar o dossiê com correções factuais | Alterações têm versão e trilha de revisão. |
| E | Encaminhar resultado e documentos a advogado | O profissional aprova, ajusta ou rejeita por escrito. |
| F | Fazer teste reversível de pagamento no provedor | Eventos aprovados, duplicados, cancelados e estornados são comprovados sem cliente real. |

> Nenhuma etapa A–D autoriza abrir `KT_SHIELD_LEGAL_REVIEW_APPROVED`, `KT_SHIELD_PROCESSING_ENABLED` ou o checkout público. Esses gates só podem ser avaliados depois das etapas E e F.

## 5. Plataformas que podem apoiar a etapa A ou B

Jus IA declara análise de arquivos, pesquisa jurídica e validação de citações em sua base; sua documentação de privacidade informa armazenamento separado das interações e uso de dados para análise de qualidade, o que reforça a necessidade de enviar apenas cópia redigida. [4] [5]

Jurídico AI declara apoio à pesquisa de jurisprudência e revisão documental brasileira; sua página de privacidade informa que o envio de documentos é opcional e descreve retenção pós-contratual que pode variar de seis meses a cinco anos. [6] [7]

Vincent/vLex declara pesquisa com fontes, análise de contratos e controles empresariais de segurança; a página de segurança declara SOC 2, ISO 27001 e acordos de retenção zero com provedores de modelos. A aplicabilidade à conta, ao Brasil e aos documentos da KingsTech deve ser confirmada antes da contratação. [8] [9]

## 6. Referências

[1] [Planalto — Lei nº 8.906/1994, Estatuto da Advocacia](https://www.planalto.gov.br/ccivil_03/leis/l8906.htm)

[2] [Planalto — Lei nº 13.709/2018, arts. 6º a 10](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)

[3] [Planalto — Decreto nº 7.962/2013](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm)

[4] [Jus IA — plataforma](https://ia.jusbrasil.com.br/)

[5] [Jus IA — Proteção de dados](https://privacidade-jusbrasil.zendesk.com/hc/pt-br/articles/35456583647252-Prote%C3%A7%C3%A3o-de-dados-no-Jus-IA)

[6] [Jurídico AI — plataforma](https://juridico.ai/)

[7] [Jurídico AI — LGPD e proteção de dados](https://juridico.ai/juridico/lgpd-juridico-ai-protecao-dados/)

[8] [Vincent AI by vLex](https://vlex.com/vincent-ai)

[9] [vLex — Segurança](https://vlex.com/security)
