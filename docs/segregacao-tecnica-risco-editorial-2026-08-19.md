# Segregação técnica entre risco e execução editorial — KT-Shield 2026

## Fronteiras implementadas

O projeto mantém três domínios persistentes e independentes. O domínio de risco restrito armazena análise e payload interno. O domínio editorial armazena somente tema educativo, cenário fictício, tom, limites de linguagem e elementos proibidos. O domínio de execução cria um rascunho interno somente a partir de um brief previamente aprovado.

| Domínio | Tabela | Pode conter | Não pode fornecer à etapa seguinte |
|---|---|---|---|
| Risco restrito | `restricted_risk_records` | classificação, confiança e payload de análise. | Payload, sinais técnicos, fontes, limiares e dados de cliente. |
| Brief sanitizado | `editorial_scenario_briefs` | tema, objetivo, cenário ficcional, tom e limites de linguagem. | Campos de risco ou referência direta ao payload restrito. |
| Execução isolada | `editorial_execution_jobs` | cópia do brief aprovado e resumo de rascunho interno. | Consulta ao registro de risco ou capacidade de publicação. |

## Fluxo controlado

1. Um registro de risco nasce como `candidate` e fica restrito.
2. O proprietário, em sessão reforçada, pode aprová-lo somente para finalidade educacional.
3. Um brief estrito é criado sem aceitar chaves como `technicalSignals`, `sourceUrl`, `confidencePercent` ou identificadores de cliente.
4. O brief exige nova aprovação em sessão reforçada antes da execução.
5. A execução seleciona exclusivamente colunas editoriais e cria estado `prepared`; não publica conteúdo nem consulta o payload de risco.

> A separação não representa aprovação de conteúdo público. Ela impede vazamento entre domínios e preserva o trabalho editorial como rascunho interno sujeito à revisão do proprietário.
