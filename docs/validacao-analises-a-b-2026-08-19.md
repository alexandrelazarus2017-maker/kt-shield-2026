# Validação técnica das análises A e B — KT-Shield 2026

## Resultado da validação

As duas análises foram verificadas com entrada sintética e não financeira. A **Análise A** executa regras determinísticas sobre evento minimizado. A **Análise B** executa o contrato estruturado server-side com o modelo interno `gpt-5-mini`. A validação única da Análise B retornou JSON válido, com `riskBand=low`, `reviewRecommendation=low_review` e `humanReviewRequired=false` para o cenário sintético de baixo risco.

| Componente | Validação executada | Resultado | Limite preservado |
|---|---|---|---|
| Análise A | Testes unitários de normalização, pontuação e recomendação. | Passou; risco médio, alto ou desconhecido exige revisão humana. | Não aprova, recusa, bloqueia ou altera pagamento. |
| Análise B | Uma chamada server-side estruturada com entrada sintética mínima. | Passou; contrato JSON foi retornado pelo modelo configurado. | Não recebe dados reais, não identifica pessoas e não toma decisão financeira. |
| Comparação A/B | Teste unitário de divergência entre os dois vereditos. | Passou; divergência vira risco `unknown` e recomendação `manual_review`. | Discordância não é resolvida automaticamente. |
| Coleta pública | Teste com respostas simuladas e indisponibilidade de uma fonte. | Passou; falha de fonte não interrompe o piloto. | Nenhuma fonte pública foi acessada nesta validação. |

## Controles verificados

Os contratos aceitam apenas campos minimizados, limitam sinais técnicos a valores normalizados e transportam incertezas explicitamente. A Análise B usa schema JSON estrito, e a comparação eleva divergências a revisão manual. Esses comportamentos impedem que a ausência de certeza seja tratada como confirmação de fraude.

> A validação confirma a conectividade técnica e o formato dos dois componentes de análise. Ela não confirma desempenho em produção, cobertura de fraude, precisão estatística, adequação jurídica de dados, capacidade de operar continuamente ou autorização para qualquer ação externa.

## Condições que continuam bloqueadas

O piloto continua classificado como **não financeiro**. A coleta de fontes permitidas, a persistência de resultados e a curadoria existem como capacidades separadas, mas não formam uma autorização para executar varredura permanente, alertar clientes, alterar regras, publicar conteúdo ou iniciar cobrança. O uso com dados reais depende de definição de fonte, base legal, retenção, métricas de erro, controle de acesso e revisão humana.

Toda integração futura deve preservar o fluxo: dado minimizado → Análise A e Análise B independentes → comparação → revisão humana → saída contextual. Nenhum caminho pode pular a comparação ou transformar um veredito em decisão automática.
