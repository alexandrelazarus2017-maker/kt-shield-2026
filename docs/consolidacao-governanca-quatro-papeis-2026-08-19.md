# Consolidação de governança dos quatro papéis — KT-Shield 2026

## Escopo e estado da revisão

Esta consolidação separa **controles já verificáveis no código atual** de decisões arquiteturais documentadas, mas ainda sem integração produtiva. O objetivo é impedir que uma previsão, um sinal técnico ou um texto de divulgação seja tratado como autorização para agir externamente. Nenhuma conclusão deste documento habilita publicação, cobrança, alteração de domínio, callback, perfil social ou integração de terceiros.

> A decisão sobre uma transação, alerta comercial, publicação ou ação financeira permanece humana e contextual. Os componentes técnicos somente produzem registros, recomendações ou rascunhos.

## Arquitetura alvo e evidência atual

| Papel isolado | Responsabilidade permitida | Evidência atual | Limite invariável |
|---|---|---|---|
| Coletor de sinais | Ingerir fontes públicas permitidas, normalizar e deduplicar artefatos defensivos. | O esquema contém `threat_artifacts`; o desenho do pipeline restringe fontes, execução de arquivos e ações externas. | Não decide, bloqueia, acusa, cobra ou modifica regras de produção. |
| Análise A | Produzir uma leitura estruturada e determinística de sinais minimizados. | `shared/aiPilot.ts` limita campos, normaliza sinais e exige revisão humana para risco médio, alto ou desconhecido. | Não é autoridade decisória e não publica conteúdo. |
| Análise B | Produzir avaliação independente com incertezas e recomendação. | O contrato prevê saída LLM e `compareAnalysts` transforma divergência em revisão manual. | Não recebe poder de alterar pagamentos, integrações ou perfis. |
| Execução editorial | Criar somente rascunho institucional com ativos, legenda e texto alternativo. | A agenda autenticada registra pacote interno; a política exige três imagens e vídeo real; o callback rejeita URLs demonstrativas. | Não recebe dados técnicos, não publica automaticamente e não pode gerar permalink. |

## Separação entre risco e comunicação institucional

O registro de risco conserva somente a informação necessária à curadoria defensiva. A ponte persistida entre análise e comunicação foi implementada em três domínios separados: `restricted_risk_records`, `editorial_scenario_briefs` e `editorial_execution_jobs`. A rota de execução seleciona somente as colunas editoriais permitidas do brief sanitizado; por isso, a execução editorial não recebe saídas brutas de análise, limiares, regras, fontes sensíveis, dados de clientes ou detalhes do algoritmo.

O único material admissível à execução editorial futura é um **brief sanitizado**. Ele conterá tema educativo amplo, objetivo institucional, cenário inteiramente fictício de e-commerce, tom, elementos visuais permitidos e proibições de linguagem. Esse brief não poderá citar vítima real, cliente, transação, dado identificável, método de detecção, percentual de risco ou alegação de que o KT-Shield impede fraude.

| Campo do sistema de risco | Pode chegar ao brief editorial? | Tratamento obrigatório |
|---|---:|---|
| Identificadores, eventos, clientes, sinais técnicos e fontes operacionais | Não | Mantidos no domínio restrito. |
| Regras, limiares, pesos, prompts e lógica de comparação | Não | Mantidos no domínio restrito. |
| Tema preventivo amplo e categoria educativa | Sim | Reescrito sem indicar a origem específica. |
| Objetivo, tom e metáfora institucional fictícia | Sim | Revisados para não simularem caso real. |
| Limites de linguagem, texto alternativo e elementos proibidos | Sim | Aplicados no pacote antes de revisão. |

## Regras de comunicação fictícia

Todo cenário de e-commerce deve ser reconhecível como composição institucional, sem depoimento, avaliação, cliente, prejuízo ou sucesso atribuídos a pessoa real. A marca correta é **KT-Shield 2026**. A mensagem pode apresentar a solução como apoio à atenção, à organização e a decisões mais cautelosas; não pode prometer prevenção, bloqueio, recuperação, resultado ou ausência de perda.

O pacote deve permanecer sem URL, preço, pagamento, QR code e chamada comercial. O escudo tecnológico pode aparecer somente como recurso visual institucional. Alterar ativos, legenda, canais ou informações essenciais depois da aprovação invalida a aprovação anterior.

## Aprovação e estado operacional

O código permite a transição de `ready_for_review` para `approved` e somente permite início de publicação depois de uma aprovação ainda válida. A tarefa recorrente, porém, está deliberadamente limitada a criar rascunho e reportar ativos reais para revisão. O parâmetro operacional de publicação automática permanece desabilitado. Não há autorização técnica ou editorial para transformar uma janela da agenda em publicação externa.

| Situação | Resultado exigido |
|---|---|
| Faltam uma ou mais mídias reais | Pacote permanece em `draft`. |
| Um ativo aponta para origem demonstrativa ou não aprovada | Relatório é recusado. |
| Há três imagens e vídeo em origem aprovada | Pacote pode ir para `ready_for_review`, sem publicar. |
| Proprietário não aprovou ou aprovação expirou | Qualquer tentativa de publicação é bloqueada. |
| Recuperação de conta está ativa | Ações críticas devem permanecer bloqueadas. |

## Comparações operacionais já decididas

| Decisão avaliada | Alternativas consideradas | Diretriz segura atual |
|---|---|---|
| Execução multicanal | Execução especializada isolada, processamento determinístico no servidor ou conector externo com poder de publicação. | Manter a execução especializada somente para preparação interna; qualquer entrega externa continua separada, autenticada e dependente de aprovação. |
| Ciclo de coleta de sinais | Coleta horária, quatro ciclos diários ou processamento apenas diante de nova evidência permitida. | Priorizar quatro ciclos previsíveis e deduplicação, sem espera contínua; uma fonte orientada a eventos poderá ser avaliada futuramente, sem alterar o dever de revisão humana. |
| Persistência e publicação | Central única de conteúdos ou estado espalhado por contas externas. | Persistir pacote, ativos e entregas internamente; URLs externas, permalinks e estado de publicação só são aceitos após ação autorizada e verificável. |
| Custos e capacidade | Execução agente, processamento interno ou serviço dedicado. | Não foi feita estimativa comercial. A escolha futura deve considerar somente capacidade comprovada, limites de provedor e custo informado oficialmente, sem transformar isso em autorização de publicar. |

## Console proprietário e produtos segregados

O painel web responsivo do proprietário e o futuro aplicativo móvel privado formam um único domínio administrativo. Eles são distintos do aplicativo do cliente, cuja finalidade futura é receber alertas ligados à própria conta. O domínio administrativo não oferece cadastro público, não expõe chaves de API no navegador ou no aplicativo e não concede ao cliente comandos de integração, cobrança, domínio ou publicação.

| Comando | Domínio permitido | Controle requerido |
|---|---|---|
| Consultar fila, estado de integrações e registros sanitizados | Console proprietário | Sessão proprietária válida e autorização no servidor. |
| Aprovar ou recusar pacote | Console proprietário | Sessão reforçada, validade curta, trilha de auditoria e escopo por pacote. |
| Vincular, substituir ou revogar autenticador físico | Console proprietário | Reautenticação forte, manutenção de fator alternativo e registro auditável. |
| Alterar cobrança, domínio, callback ou integração externa | Console proprietário, em fase futura | Confirmação contextual, segundo fator e verificação do gate externo correspondente. |
| Receber alerta de risco | Aplicativo de cliente futuro | Escopo limitado à conta do cliente; sem comando administrativo. |

O modelo de recuperação compara dispositivo vinculado, chave física, códigos offline e dois e-mails independentes. Os e-mails servem como canais de desafio de curta duração, mas não devem liberar isoladamente uma ação crítica. Durante recuperação, a conta entra em bloqueio: não pode aprovar publicação, alterar integrações, iniciar cobranças, exportar dados ou modificar fatores até concluir as evidências exigidas e uma nova autenticação forte.

## Matriz de decisão para realocação multicanal

| Alternativa | Isolamento | Persistência e auditoria | Risco de publicação | Critério de custo | Conclusão rastreável |
|---|---|---|---|---|---|
| Execução especializada apenas para rascunho interno | Alto: não compartilha permissão de análise, pagamento ou canal público. | Pacotes e entregas ficam no banco, com estado verificável. | Baixo: a execução não recebe autorização de publicar. | Usa a infraestrutura já existente; não requer contratação adicional nesta etapa. | **Adotada para preparação interna.** |
| Serviço de integração dedicado por canal | Médio a alto, desde que cada canal tenha credencial e escopo próprios. | Exige logs de requisição, idempotência, segredo isolado e conciliação de permalink. | Alto se o serviço puder publicar sem gate de aprovação. | Depende de preço, limites e termos de cada provedor; ainda não há evidência de custo oficial consolidada. | **Não recomendado enquanto não houver gate técnico e orçamento comprovado.** |
| Execução junto ao coletor de sinais | Baixo: mistura dados de risco e comunicação. | Dificulta delimitar finalidade, acesso e auditoria. | Médio: aumenta possibilidade de propagação indevida de contexto técnico. | Pode parecer econômico por reutilizar o mesmo processo, mas não reduz os controles obrigatórios. | **Rejeitada por segregação insuficiente.** |

Essa matriz não estima preços nem autoriza contratação. Ela fixa que custo somente será comparado com valores oficiais e escopo equivalente quando houver proposta de integração concreta. Até então, a alternativa adotada é a única que preserva o menor privilégio e não amplia o risco de publicação.

## Matriz de ciclos de coleta

| Opção | Vantagens | Riscos operacionais | Critério de escolha | Estado |
|---|---|---|---|---|
| Coleta horária | Menor defasagem para fontes atualizadas com frequência. | Repetição, maior consumo de cota, resultados sem novidade e pressão desnecessária sobre fonte. | Usar somente se a fonte comprovar cadência compatível e houver deduplicação eficaz. | Não adotada como padrão inicial. |
| Quatro ciclos diários | Horários previsíveis, janelas de manutenção e fácil auditoria. | Pode não capturar mudança entre ciclos; não substitui integração orientada a evento. | Adequada ao piloto com allowlist, priorizando estabilidade e revisão humana. | Diretriz inicial quando a coleta for aprovada. |
| Coleta por nova evidência | Pode ser mais eficiente e responsiva quando a fonte oferece evento confiável. | Depende de API ou webhook oficialmente suportado e de validação de assinatura. | Exige contrato de fonte, autenticação, idempotência e monitoramento de falha. | Futuro, condicionado à evidência de suporte. |

O critério de escolha combina fonte permitida, limite documentado, deduplicação, capacidade de auditoria e impacto operacional. Nenhuma das opções produz alerta público, bloqueio de cliente, mudança de regra ou conteúdo institucional sem curadoria.

## Fluxo de aprovação educacional

| Etapa | Entrada permitida | Controle | Saída ou bloqueio |
|---|---|---|---|
| Elegibilidade | Registro de risco restrito já revisado. | Categoria educativa, evidência suficiente e ausência de dado pessoal ou instrução ofensiva. | Elegível ou arquivado no domínio restrito. |
| Sanitização | Tema elegível. | Remover fonte operacional, sinal, limiar, identificador, cliente, evento e método interno. | Brief educativo limitado. |
| Redação | Brief limitado. | Cenário fictício de e-commerce, sem relato de cliente, promessa ou alegação factual não verificável. | Pacote em `draft`. |
| Revisão educacional | Pacote e ativos reais. | Conferir linguagem, contexto, acessibilidade, origem dos ativos e aderência ao nicho. | `ready_for_review` ou recusa justificada. |
| Decisão do proprietário | Pacote pronto para revisão. | Sessão válida, aprovação de curta duração, escopo por pacote e trilha auditável. | `approved` ou `rejected`. |
| Invalidação | Alteração de texto, ativos, canais, prazo ou tentativa de ação externa. | Invalidação automática da aprovação e retorno a revisão. | Sem publicação até nova decisão válida. |

O fluxo educacional não converte um registro de risco em post. Ele só admite material sanitizado, e a rejeição preserva o motivo sem divulgar o conteúdo restrito fora do domínio de análise.

## Matriz de controles de ação crítica

| Controle | Objetivo | Limite isolado | Combinação adotada |
|---|---|---|---|
| Autenticação reforçada | Confirmar novamente a identidade antes de ação sensível. | Não recupera um dispositivo perdido por si só. | Exigida antes de aprovar, revogar fator ou alterar integração. |
| Revogação de dispositivo | Retirar o poder de um autenticador comprometido. | Não prova a identidade do solicitante sem sessão válida. | Exige reautenticação e evento auditável. |
| Prévia temporária | Permitir avaliar pacote ou mudança sem ato externo. | Não é aprovação nem autorização de publicação. | Deve apresentar escopo, ativos, canais e prazo. |
| Aprovação de curta duração | Vincular decisão a pacote e instante específicos. | Não pode ser reutilizada após expirar ou quando o pacote muda. | Exigida para iniciar qualquer transição futura de publicação. |

Nenhum desses controles é suficiente sozinho. A conclusão de arquitetura é aplicar **sessão reforçada + aprovação curta por pacote**, somada a revogação auditável quando um fator é comprometido e prévia sem efeito externo. Os fluxos técnicos de todos esses controles ainda precisam ser concluídos e testados antes de qualquer liberação produtiva.

## Lacunas preservadas para implementação futura

A integração técnica do coletor com fontes autorizadas e a segunda análise produtiva continuam fora do escopo de execução externa. Já foram implementados o armazenamento separado de registros de risco, briefs sanitizados e trabalhos editoriais isolados, bem como o bloqueio de ações críticas durante recuperação, sessões reforçadas para operações sensíveis, fatores físicos WebAuthn auditáveis e códigos offline armazenados somente como hash.

Permanecem condicionados a dependências externas verificáveis: o evento Meta real, o provisionamento do domínio pretendido, a validação pública dos callbacks migrados e qualquer entrega em rede social. Nenhuma lacuna pode ser preenchida por atalhos que compartilhem dados de risco com conteúdo, usem contas externas sem revisão, gravem segredos em claro ou convertam automaticamente uma recomendação em ação.
