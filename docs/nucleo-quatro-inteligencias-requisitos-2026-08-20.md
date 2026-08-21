# Núcleo das quatro inteligências — requisitos para operação supervisionada

## Objetivo

O KT-Shield 2026 só pode ser apresentado como produto de segurança quando o fluxo completo produzir retorno verificável: o **coletor** encontra evidências públicas autorizadas, a **análise A** aplica critérios determinísticos, a **análise B** faz revisão independente estruturada e a **execução editorial** recebe exclusivamente um brief sanitizado. Nenhum papel decide, bloqueia ou altera uma transação de cliente.

## Papéis e contratos mínimos

| Papel | Entrada permitida | Saída persistida | Proibido |
|---|---|---|---|
| Coletor de evidências públicas | Fontes públicas permitidas, título, URL, data e resumo. | Artefato normalizado, categoria, impressão digital e origem. | Dados de cliente, credenciais, scraping de área privada ou ação externa. |
| Análise A | Evento minimizado ou artefato público normalizado. | Veredito determinístico, sinais permitidos, contrassinais, incertezas e recomendação de revisão. | Cobrança, bloqueio, publicação ou decisão pelo cliente. |
| Análise B | A mesma visão minimizada, sem acesso a segredos ou dados desnecessários. | Veredito independente estruturado e comparação com análise A. | Reaproveitar dados identificáveis, alterar A ou ocultar divergências. |
| Execução editorial | Brief aprovado e sanitizado, sem payload de risco. | Rascunho interno ou bloqueio justificado. | Acesso a registros de risco, contas sociais, pagamentos ou publicação automática. |

## Implementações que já existem

O projeto contém os contratos de `ThreatArtifact`, evento minimizado, análise determinística, comparação de analistas, classificação de categoria e persistência separada para registros restritos, briefs e trabalhos editoriais. Também existem gates de aprovação humana, autenticação de proprietário e retenção de conteúdo.

O coletor público, as análises A/B e a persistência do ciclo estão conectados a um callback autenticado em `/api/scheduled/threat-intelligence`. A operação usa uma chave própria, persiste somente contagens operacionais e exige que o `taskUid` recebido pelo callback corresponda ao vínculo durável. Ela nasce **desabilitada**, sem tarefa associada, e retorna 4xx para tarefas não registradas; portanto, nenhuma coleta é iniciada apenas pela existência do endpoint.

O console proprietário exibe o estado somente leitura da operação, inclusive vínculo cron, última execução e contagens. Essa visão não revela payload de risco, não cria brief, não cria pacote e não pode habilitar execução editorial. Em paralelo, o teste de estresse passa a manter um relatório por conta com escopo, evidências processadas, achados, incertezas e recomendações. Na ausência de fonte autorizada do ambiente do cliente, o resultado explícito é **inconclusivo**, nunca uma alegação de detecção ou prevenção.

O teste de estresse também possui um contrato interno de recibos de evidência autorizada. Ele aceita somente metadados operacionais minimizados — origem autorizada, classe, estado e data observada — e rejeita payloads de cliente, identificadores, transações, mensagens e credenciais. O ponto de registro não está exposto como rota pública: ele foi preparado exclusivamente para uma futura fonte previamente autorizada e vinculada a uma sessão ativa.

## Matriz de prontidão em 20 de agosto de 2026

| Componente | Infraestrutura atual | Evidência ainda obrigatória | Estado para lançamento |
|---|---|---|---|
| Coletor público | Contratos, fontes permitidas, persistência de operação e callback autenticado implementados. | Tarefa cron vinculada e uma execução real deduplicada contra fonte pública permitida. | **Não validado.** |
| Análise A | Contrato determinístico e veredito estruturado implementados. | Veredito persistido a partir de artefato real do coletor, com sinais e incertezas auditáveis. | **Não validado.** |
| Análise B | Contrato independente e comparação A/B implementados. | Comparação persistida de uma mesma evidência e divergência visível ao proprietário. | **Não validado.** |
| Execução editorial | Separação entre risco restrito, brief sanitizado e trabalho editorial; publicação permanece retida. | Passagem educacional autorizada de registro de teste sem vazamento de sinal, seguida de revisão humana de rascunho interno. | **Isolado, porém não validado em ciclo real.** |
| Teste de Stress | Janela de duas horas, relatório por conta e recibos minimizados implementados. | Fonte de evidência explicitamente autorizada, execução controlada de duas horas e relatório revisado pelo cliente sem decisão automática. | **Inconclusivo até validação real.** |

> A expressão **infraestrutura implementada** significa que o contrato, a persistência, os controles de acesso e os testes internos existem. Ela não equivale a uma operação real validada nem autoriza oferta comercial de segurança.

## Evidência operacional inicial

Em 20 de agosto de 2026, uma execução controlada do ciclo público coletou três fontes permitidas, persistiu três artefatos e concluiu três análises sem falhas. A operação ficou vinculada à tarefa Heartbeat `GakQtrKiertTeMZvf2oaaU`, em frequência horária, e seu próximo disparo foi recalculado para 05:00 UTC após uma pausa e retomada. A evidência demonstra que o coletor e as análises A/B podem percorrer o fluxo público não financeiro; ela **não** valida evidência de cliente, alerta ao cliente, publicação editorial ou lançamento comercial.

No mesmo ponto de controle, não havia eventos nem mensagens no webhook Meta, e não havia recibos ou relatórios de Teste de Stress associados a ambiente de cliente. A confirmação de segurança exigida pelo painel de desenvolvedor Meta impede o disparo real até que o titular conclua a verificação da conta. Por isso, os gates de evidência de cliente, Meta e cobrança permanecem bloqueados.

## Lacunas para o mínimo produtivo

1. Vincular uma tarefa cron autenticada ao coletor após decisão explícita do proprietário e validar uma execução contra fontes públicas permitidas.
2. Revisar um ciclo real de ponta a ponta: artefato deduplicado, A/B persistidos, divergência visível e contagens auditáveis.
3. Validar a política de passagem educacional com registros de teste autorizados: somente conclusão aprovada pode gerar brief sanitizado; nenhum registro de risco cru atravessa essa fronteira.
4. Conectar uma fonte autorizada de evidências do ambiente do cliente ao teste de estresse e demonstrar, em até duas horas, coleta, análise explicável, alerta seguro e relatório. Até isso ocorrer, o relatório permanece corretamente inconclusivo.
5. Manter a rotina editorial em retenção total. Mesmo após a coleta ser validada, a execução editorial só pode receber brief aprovado e jamais terá publicação automática.

## Fontes públicas verificadas para o piloto

O piloto pode começar com fontes públicas oficiais, sempre como **evidência externa contextual**. A página de alertas da CISA disponibiliza alertas, avisos de cibersegurança e relatórios de malware; o CERT.br informa estatísticas públicas sobre incidentes, sistemas mal configurados, ataques observados em sensores e reclamações de spam. Nenhuma dessas fontes comprova risco em uma operação específica de cliente. Elas devem alimentar a coleta, a classificação e a análise educacional, não decisões automáticas sobre transações ou pessoas.[1] [2]

Em nova verificação de 20 de agosto de 2026, o catálogo público da CISA apresentava alertas e advisories recentes, inclusive itens do catálogo de vulnerabilidades exploradas conhecidas e avisos de ransomware. O CERT.br informava que suas estatísticas são notificações voluntárias, atualizadas mensalmente, e explicitava categorias como fraude, phishing e malware. O CISC do Governo Digital também mantinha alertas públicos sobre falsos sites, boletos ou PIX fraudulentos e uso de WhatsApp comprometido. Esses materiais são adequados somente para o coletor de contexto público; não são sinais de cliente e não devem alimentar uma decisão automatizada.[1] [2] [3]

## Referências

[1] [CISA — Cybersecurity Alerts & Advisories](https://www.cisa.gov/news-events/cybersecurity-advisories)

[2] [CERT.br — Brazilian National CERT of Last Resort](https://cert.br/en/)

[3] [CISC — Alertas de Golpes Digitais](https://www.gov.br/cisc/pt-br/alertas-de-golpes-digitais)

## Critérios de prontidão

O núcleo só estará pronto para um lançamento supervisionado quando um ciclo completo demonstrar: origem permitida, deduplicação, análise A, análise B, divergência visível, alerta ou relatório explicável, isolamento de dados e trilha de auditoria. A existência da interface, do domínio ou de pagamentos não substitui esses critérios.

Como defesa adicional, a ativação comercial agora também depende de quatro gates técnicos independentes: tarefa do coletor público vinculada, análises A/B validadas, execução editorial isolada validada e ciclo de evidências do teste de estresse validado. Os quatro gates permanecem desligados até as evidências correspondentes existirem e forem revisadas.
