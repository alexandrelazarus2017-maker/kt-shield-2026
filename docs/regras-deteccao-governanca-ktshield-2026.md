# Governança das regras de detecção — KT-Shield 2026

## Princípio

As três inteligências produzem conhecimento e sinais defensivos. Nenhuma delas pode transformar uma notícia, arquivo ou previsão em bloqueio automático, acusação de fraude, cobrança, cancelamento ou alteração produtiva sem revisão e autorização do responsável definido.

## Estados de uma regra

| Estado | Significado | Pode afetar produção? |
|---|---|---:|
| `candidate` | Indicador sugerido pelas duas IAs a partir de artefato coletado ou sinal transacional. | Não |
| `offline_tested` | Regra testada com dados históricos autorizados ou casos sintéticos seguros, com métricas registradas. | Não |
| `approved_for_review` | Pacote pronto para análise do operador, com fonte, versão, escopo e riscos. | Não |
| `published` | Regra aprovada pelo responsável e disponível como sinal de detecção. | Somente como alerta/recomendação |
| `expired` | Regra retirada por prazo, desatualização ou mudança do padrão. | Não |
| `rolled_back` | Regra revertida por erro, falso positivo ou incidente operacional. | Não |

## Conteúdo mínimo da regra

Cada regra deve conter identificador, versão, fonte, data de descoberta, categoria, padrão observado, indicadores permitidos, contexto de aplicação, nível de confiança, limitações, métricas de teste, validade, responsável pela revisão e histórico de alterações. O pacote não deve conter tokens, CVV, senhas, dados completos de cartão, dados pessoais desnecessários ou instruções ofensivas.

## Fluxo entre as três IAs

A IA coletora entrega um artefato com fonte e metadados. As duas IAs analistas recebem uma versão minimizada, geram propostas independentes e registram concordâncias, divergências e incertezas. Se houver divergência relevante, o caso é encaminhado para revisão humana. A saída final é uma regra candidata ou um alerta, nunca uma decisão irrevogável.

## Testes

A regra deve ser testada contra casos positivos e negativos autorizados, verificando taxa de falso positivo, taxa de falso negativo, cobertura, estabilidade, explicabilidade e impacto por segmento. Quando não houver conjunto histórico rotulado, o resultado deve ser declarado exploratório. Nenhum teste pode usar dados de clientes sem base legal e controle de acesso.

## Publicação e rollback

A publicação exige responsável identificado, justificativa, revisão do escopo, prazo de expiração, registro de data/hora e plano de rollback. A regra publicada apenas acrescenta um sinal ou alerta à análise. Para removê-la, basta marcar como `expired` ou `rolled_back`, preservando o histórico para auditoria. A criação de uma regra não altera planos, preços, promoções, webhooks ou gates financeiros.

## Comunicação ao cliente

O alerta deve informar que existe um padrão compatível com possível fraude, indicar a fonte e a data, apresentar sinais observáveis e recomendar verificação. Não deve afirmar que uma pessoa é criminosa, que uma transação é definitivamente fraudulenta ou que o sistema garantirá impedimento do golpe.
