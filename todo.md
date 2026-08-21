# Próximas tarefas — KingsTech

- [x] Revisar perguntas e respostas do FAQ com a equipe comercial; confirmação do proprietário registrada em 16/08/2026.
- [x] Remover o CTA público “Entender o método” do cabeçalho/hero e os links “Como funciona”, mantendo apenas comunicação comercial de alto nível.
- [x] Reescrever a seção pública como `id="beneficios"`, sem detalhar regras, sinais, pesos ou arquitetura proprietária.
- [x] Adicionar teste de contrato frontend garantindo ausência de CTA, links e conteúdo público que explique o método proprietário; 23 testes e build aprovados.
- [x] Fortalecer o contrato frontend para verificar ausência explícita de `id="metodo"`, `#metodo` e CTAs residuais.
- [x] Adicionar checagem de contrato da navegação e seção Benefícios sem conteúdo operacional detalhado; 23 testes e build aprovados.
- [x] Confirmar oficialmente com a frente comercial se PAC significa Plano de Ação Comercial e registrar a decisão final no projeto; confirmado em 16/08/2026.
- [x] Definir e versionar o conteúdo final do PAC — objetivos, etapas, métricas e uso comercial — substituindo o rascunho preliminar; versão de trabalho confirmada e documentada.
- [x] Atualizar a Home e a documentação para refletir a versão de trabalho do PAC após confirmação comercial; revisão jurídica e efeito contratual permanecem bloqueados.
- [x] Substituir telefone, WhatsApp, Facebook, Threads e Telegram pelos dados oficiais fornecidos; atualização validada na Home e política.
- [x] Definir o destino real do formulário como conversa no WhatsApp oficial, com contexto codificado e revisão manual antes do envio; o CTA do Teste de Stress permanece direcionado ao contato.
- [x] Separar formalmente Mercado Livre/chargeback, Meta/WhatsApp/atendimento e camada de cobrança.
- [x] Verificar requisitos oficiais de Meta WhatsApp, Mercado Livre OAuth e provedor de pagamentos; habilitação específica das contas ainda depende do proprietário.
- [x] Definir fluxo seguro para atendimento, Teste de Stress de 2 horas, assinatura e confirmação de pagamento.
- [x] Avaliar a campanha de 100 assinaturas a R$ 50 no primeiro mês e os limites de lançamento.
- [x] Criar checklist de prontidão e recomendar uma janela de lançamento somente após validação das integrações.
- [ ] Publicar a política de privacidade definitiva após confirmar controlador, contatos, retenção e revisão jurídica; rascunho ampliado e promessas técnicas revisadas com TypeScript, 21 testes e build aprovados.
- [x] Substituir a marca provisória do site pelas logos oficiais do material revisado.
- [x] Confirmar versões finais de logo para cabeçalho, rodapé e favicon.
- [x] Integrar o logo oficial KT-Shield 2026 no cartão do produto/hero, mantendo a logo KingsTech no cabeçalho e rodapé conforme a arquitetura de marca.
- [x] Reforçar a comunicação visual de segurança e tecnologia com painéis de evidência.
- [x] Adicionar sinais de monitoramento, métricas demonstrativas claramente identificadas e microinterações.
- [x] Revisar o CTA do Teste de Stress e os caminhos de conversão.
- [x] Verificar desktop e mobile antes do próximo checkpoint.
- [x] Usar a marca KingsTech como identidade principal da empresa.
- [x] Apresentar KT-Shield 2026 exclusivamente como produto da KingsTech.
- [x] Corrigir textos, alt texts e assinatura do cabeçalho, hero e rodapé.
- [x] Atualizar a assinatura institucional para “KingsTech / Technology & Security / Technology, security, and cost-efficiency for your company!”.
- [x] Corrigir a infraestrutura full-stack e manter o site institucional premium intacto.
- [x] Preparar endpoint HTTPS de webhook Meta em `/api/meta/webhook`.
- [x] Validar desafio Meta e assinatura X-Hub-Signature-256.
- [x] Criar testes Vitest para o webhook e rejeição sem credenciais.
- [x] Solicitar e configurar secrets Meta somente na ativação oficial.
- [x] Implementar persistência, idempotência distribuída e processamento somente após revisão do Control Plane.
- [x] Adicionar radar editorial com notícias tecnológicas verificadas ao site.
- [x] Substituir o Radar tecnológico por entradas editoriais noticiosas, datadas e com fonte verificável.
- [x] Adicionar estrutura de curadoria manual ou backend para atualizar o radar editorial.
- [x] Criar estado vazio/fallback quando não houver notícias novas.
- [x] Validar a nova seção editorial no navegador em desktop e mobile.
- [x] Configurar e validar o favicon oficial KingsTech em client/index.html.
- [x] Documentar a arquitetura correta: logo KingsTech no cabeçalho/rodapé e logo KT-Shield 2026 no bloco do produto.
- [x] Executar nova checagem visual desktop/mobile após o ajuste de favicon e marcas.
- [x] Registrar barreiras que dependam de credenciais ou decisões do proprietário.
- [x] Avançar para outro tópico autorizado quando uma etapa externa ficar bloqueada.
- [x] Salvar checkpoint antes de encerrar qualquer bloco significativo.
- [x] Corrigir indisponibilidade do banco para não ser confundida com evento duplicado.
- [x] Testar primeira entrega, duplicata e falha de persistência do webhook Meta.
- [x] Implementar flag explícita de processamento liberado somente após revisão do Control Plane.
- [x] Conectar as flags de liberação Meta à configuração real do servidor com default seguro desabilitado.
- [x] Bloquear operacionalmente qualquer processamento quando o Control Plane não estiver aprovado.
- [x] Cobrir o bloqueio configurado com teste Vitest end-to-end do endpoint.
- [x] Adicionar teste integrado HTTP/Express do endpoint `/api/meta/webhook` com flags de runtime desabilitadas.
- [x] Pesquisar necessidades de proteção virtual e priorizar hipótese para o segundo produto KingsTech.
- [x] Adicionar seção provisória do PAC como “Plano de Ação Comercial em preparação”, sem promessa contratual antes da confirmação final.
- [x] Criar a primeira demo Expo KingsTech com identidade KT-Shield 2026; APK nativo permanece pendente.
- [x] Adicionar navegação móvel demonstrativa para KT-Shield 2026, Control Plane, Secure Showcase e site.
- [x] Implementar autenticação e autorização por função sem credenciais embutidas; `protectedProcedure` e `adminProcedure` exigem sessão e função administrativa, com testes de acesso.
- [x] Proteger rotas comprovadas do Control Plane: `integrations.status`, `launchCampaign.adminSummary` e mutações administrativas do Showcase usam `adminProcedure` e não expõem segredos.
- [x] Validar assinatura dos webhooks já implementados de Mercado Pago e Meta e manter as flags produtivas desabilitadas por padrão; rotas administrativas específicas dessas integrações continuam pendentes até a implementação oficial.
- [x] Testar preview web, export de produção e canal de distribuição da demo; APK instalável ainda não foi prometido.
- [x] Definir o programa comercial “Clientes Seguros KT-Shield” como benefício opcional da assinatura anual de 12 meses.
- [x] Projetar consentimento explícito para divulgação de produtos, links, imagens, categorias e uso de dados.
- [x] Criar catálogo público separado do painel privado, sem expor suspeitas, percentuais de risco ou dados de compradores.
- [x] Definir fluxo de publicação, revisão, remoção e expiração das ofertas divulgadas.
- [x] Documentar a distinção entre proteção antifraude privada e vitrine comercial autorizada.
- [x] Criar copy institucional e FAQ da iniciativa sem promessa de vendas, conversão ou segurança absoluta.
- [x] Avaliar implementação futura no site, Control Plane e aplicativo KingsTech.
- [x] Adotar o nome comercial provisório “KT-Shield Secure Showcase”.
- [x] Definir a vitrine como benefício de divulgação gratuita durante os 12 meses do contrato anual.
- [x] Implementar autorização individual por produto e confirmação do vendedor antes da publicação, com solicitação autenticada e consentVersion.
- [x] Garantir que alertas, scores e evidências de risco permaneçam privados no KT-Shield.
- [x] Definir página pública, links oficiais, imagens aprovadas, remoção administrativa e expiração automática das divulgações.
- [x] Adicionar métricas agregadas diárias de visualização/clique sem identificar visitantes nem prometer vendas ou conversão.
- [x] Conectar trackView à visibilidade dos itens públicos uma vez por anúncio e carregamento, sem contagens duplicadas indevidas.
- [x] Exibir viewCount/clickCount agregados na área administrativa do Control Plane.
- [x] Validar TypeScript, Vitest e build após criar registro agregado e bloquear métricas para anúncios não públicos; teste de banco isolado permanece separado.
- [x] Adicionar teste Vitest específico de recordShowcaseMetric para incrementos agregados de view/click e rejeição de anúncios não públicos.
- [x] Adicionar teste do router para trackView/trackClick e proteger a leitura administrativa de métricas; a validação de vigência permanece no helper de banco coberto.
- [x] Preparar o benefício para o site, aplicativo KingsTech e Control Plane; a integração móvel permanece conceitual até a conexão com API interna.
- [x] Implementar workflow administrativo de aprovação do Showcase gravando approvedAt e revisão da imagem.
- [x] Adicionar procedimento backend protegido de aprovação, publicação, pausa e remoção de listings e interface visual autenticada do Control Plane.
- [x] Criar tela autenticada do Control Plane para revisar, aprovar, publicar, pausar e remover anúncios do Showcase; rota validada com bloqueio de login sem sessão.
- [x] Cobrir o fluxo solicitação -> aprovação -> publicação -> expiração/pausa com testes de rota, sanitização e regra de visibilidade pública.
- [x] Adicionar cobertura integrada de procedures requestPublication, approve, publish e listPublished com contexto autenticado e contrato público.
- [ ] Executar o teste de integração sem mocks já preparado em `server/launchEnrollment.database.integration.test.ts` usando dados temporários e `TEST_DATABASE_URL` isolada; a suíte nunca usará a `DATABASE_URL` principal para semear ou apagar dados.
- [x] Preparar e validar em modo opt-in o teste de integração isolada de adesões; sem `TEST_DATABASE_URL`, ele é ignorado e não toca na base principal.
- [x] Cobrir por teste de contrato a retirada da superfície pública em pausa e expiração; remoção/estado não publicado segue a mesma regra de visibilidade e permanece sem dados públicos.
- [x] Pesquisar necessidades atuais de segurança digital e e-commerce para orientar novos produtos KingsTech, usando fontes ITA, FTC, NIST, CISA e BigCommerce.
- [x] Enumerar produtos futuros complementares ao KT-Shield 2026.
- [x] Ordenar produtos por aderência à marca, custo inicial, complexidade e potencial de expansão.
- [x] Documentar roadmap de portfólio e posicionamento comercial sem promessas de mercado.
- [x] Definir público-alvo, posicionamento e objetivos da divulgação do KT-Shield 2026.
- [x] Criar funil de divulgação do Teste de Stress, planos anuais e Secure Showcase.
- [x] Planejar canais, calendário editorial e formatos de conteúdo para lançamento.
- [x] Definir métricas de campanha, orçamento incremental e salvaguardas de comunicação.
- [x] Definir formatos, públicos e mensagens para vídeos de marketing do KT-Shield 2026.
- [x] Criar roteiros e storyboards para peças de descoberta, demonstração, Teste de Stress e Secure Showcase.
- [x] Produzir o primeiro ativo audiovisual vertical e validar sua integridade; registrar que as demais gerações ficaram limitadas pela cota diária do ambiente.
- [x] Validar roteiros e storyboards contra promessas indevidas, dados simulados, depoimentos inventados e integrações ainda bloqueadas; peças 2–4 aguardam geração audiovisual por limite de cota.
- [x] Criar pacote de legendas, CTAs e avisos de publicação para os vídeos de marketing.
- [x] Inserir o primeiro vídeo conceitual na Home com controles acessíveis, legenda e aviso explícito de demonstração; TypeScript, 21 testes e build aprovados.
- [x] Entregar o primeiro pacote audiovisual com vídeo disponível, roteiros, storyboards, legendas, CTAs e validação comercial.
- [x] Garantir que o teste frontend Home.showcase.test.ts seja descoberto e executado pelo Vitest.
- [x] Adicionar cobertura de regra de visibilidade confirmando que pausa, remoção/estado não publicado e expiração ocultam o item da superfície pública.
- [x] Adicionar teste de contrato frontend confirmando estado sem dados simulados e ausência de campos privados no Showcase.
- [x] Implementar modelo de dados separado para catálogo público, sem score, evidência de risco, comprador ou eventos privados.
- [x] Criar rota pública consumindo somente registros explicitamente aprovados para divulgação, com consentimento e aprovação obrigatórios.
- [x] Adicionar testes da rota, sanitizador e contrato frontend garantindo que respostas/componentes públicos não exponham dados privados do KT-Shield.

- [x] Adicionar CTA separado “Assine agora — proteja sua operação antes do próximo prejuízo”.
- [x] Criar seção/fluxo de contratação direta independente do Teste de Stress, direcionado ao contato provisório.
- [x] Implementar destino configurável do CTA de assinatura direta por `VITE_DIRECT_SIGNUP_URL`, com fallback seguro para contato enquanto o provedor não estiver ativo.
- [x] Exibir no fluxo “Assine agora” os três planos, preços informados, fidelidade mínima, condição promocional proposta e ausência de garantia de prejuízo zero.
- [x] Adicionar teste/contrato frontend do CTA com `buildDirectSignupUrl(selectedPlan)`, seleção de plano e métodos previstos; TypeScript, 22 testes e build aprovados.

- [x] Confirmar o CNPJ `67.122.880/0001-40` como ATIVO por comprovante oficial; exibição planejada limitada ao CNPJ e identificação empresarial, sem endereço, e-mail ou telefone pessoal.
- [x] Conectar a seleção interativa de Standard, Professional e Advanced ao destino de assinatura direta via `buildDirectSignupUrl(selectedPlan)` e parâmetro `plan` em checkout configurado.
- [x] Exibir opções de checkout previstas: crédito, débito, Pix e boleto, sem coletar dados de cartão no site KingsTech.
- [x] Configurar destino técnico por `VITE_DIRECT_SIGNUP_URL` com fallback seguro enquanto o provedor oficial não estiver ativo; URL real do Mercado Pago ainda pendente.
- [x] Criar estados de pagamento pendente, aprovado, recusado, estornado e cancelado sem ativar plano por declaração manual; processamento produtivo aguarda webhook oficial.
- [x] Definir no rascunho contrato de adesão com vigência mínima proposta de 12 meses e duração limitada, sujeito à revisão jurídica antes do uso comercial.
- [x] Estruturar em rascunho as regras de cancelamento, arrependimento, inadimplência, suspensão e eventual multa de saída, sempre sujeitas à revisão jurídica antes do uso.
- [x] Definir em rascunho os dados mínimos do contratante e os consentimentos separados para contrato, privacidade, integrações, marketing e Secure Showcase; versão definitiva depende de revisão jurídica.
- [x] Alinhar no rascunho a duração mínima proposta, cobrança na data da matrícula efetiva e ativação somente após pagamento aprovado; integração produtiva ainda pendente.
- [x] Produzir rascunho contratual identificado como documento para revisão jurídica em `ktshield-review/contrato-adesao-ktshield-2026-rascunho.md`, com referências oficiais e checklist de pendências.
- [x] Adicionar teste de contrato confirmando que o CTA usa `buildDirectSignupUrl(selectedPlan)` e métodos previstos; TypeScript, 22 testes e build aprovados.
- [x] Implementar a interface da campanha temporária das primeiras 100 adesões com preço promocional claramente identificado; integração de cobrança permanece pendente.
- [x] Preparar contador real de adesões confirmadas, sem números simulados ou incremento por visualização; consulta pública conta apenas estados aprovados no banco.
- [ ] Integrar o contador ao webhook oficial e estados reais do Mercado Pago; a ativação continua bloqueada até validação do provedor e não deve usar a base principal para testes.
- [x] Completar testes de estado esgotado, ausência de dados, limite de 100 e validade temporal da campanha; a data oficial continua configurável por ambiente.
- [x] Implementar a interface temporária da campanha das primeiras 100 adesões por R$ 50,00 no primeiro mês, com limite visual, barra de progresso e texto de condições.
- [x] Adicionar contador inicial conservador em 0/100, limitado a 100 e sem incremento por visualização; enquanto o checkout não está conectado, o site informa que a contagem aguarda confirmação oficial.
- [x] Cobrir a campanha com contrato frontend, acessibilidade básica (`role="progressbar"`, `aria-valuenow`) e regras puras de expiração/esgotamento; 31 testes e build aprovados.
- [x] Preparar configuração técnica do Mercado Pago sem inventar URL, credencial ou dados bancários; requisitos documentados em `ktshield-review/mercado-pago-checkout-requisitos.md`.
- [ ] Confirmar URLs dos planos, conta empresarial, moeda, recorrência e política de cancelamento no provedor.
- [ ] Conectar checkout oficial somente após confirmação da conta e validar retorno, webhook e assinatura.
- [ ] Alimentar contador de 100 vagas exclusivamente com pagamentos aprovados e idempotentes.
- [x] Definir a arquitetura do painel privado móvel com sessão oficial, autorização server-side, ausência de credenciais no bundle e ações críticas auditáveis em `docs/mobile-admin-security.md`; integração móvel produtiva permanece pendente.
- [x] Documentar o modelo existente de adesões, planos, estados e métricas mensais reais em `docs/subscription-metrics-model.md`, sem inventar clientes; dados produtivos ainda dependem do provedor oficial.
- [x] Criar consulta administrativa agregada por Standard, Professional e Advanced, com evolução mensal somente de adesões aprovadas.
- [x] Exibir no aplicativo KingsTech a área de clientes por plano, evolução mensal e estado das integrações em modo seguro, sem números simulados enquanto a API móvel não estiver autenticada.
- [ ] Proteger ações críticas de Mercado Pago, Mercado Livre e Meta por autorização administrativa; o resumo de clientes já está protegido, mas as integrações específicas ainda não estão implementadas.
- [x] Testar dados vazios, limites, isolamento do proprietário e ausência de números simulados; público e usuário comum recebem FORBIDDEN no `adminSummary`, enquanto admin acessa o resumo.
- [x] Expor `integrations.status` somente para admin, retornando flags de configuração sem tokens, segredos ou credenciais; 27 testes e build aprovados.
- [ ] Configurar promoção real de R$ 50,00 somente no primeiro ciclo para as 100 primeiras matrículas aprovadas.
- [ ] Garantir transição automática para a mensalidade recorrente normal do plano após o primeiro pagamento promocional.
- [x] Não criar planos recorrentes com R$ 50,00 permanente nem com preço normal cobrado no primeiro ciclo promocional; criação no Mercado Pago permanece bloqueada até solução oficial.
- [x] Separar no modelo de dados `firstMonthPriceCents` e `recurringPriceCents`, com migração aplicada sem dados existentes.
- [x] Criar contrato compartilhado de preços: R$ 50,00 no primeiro ciclo e R$ 149,99/R$ 199,99/R$ 249,99 na recorrência; 27 testes e build aprovados. Divergência histórica R$ 149,90 documentada em `docs/auditoria-consistencia-precos-2026-08-16.md`.
- [x] Bloquear no código a criação interna de adesões com preço comercial arbitrário: o helper aplica R$ 50,00 no primeiro ciclo e a recorrência oficial de cada plano; 27 testes e build aprovados.
- [x] Registrar a data da matrícula como data fixa de renovação mensal, sem deslocamento para o quinto dia útil; `enrolledAt` é preenchido após aprovação.
- [x] Exigir estado `approved` antes de ativar o KT-Shield e suspender estados recusado, estornado ou cancelado; a confirmação oficial de cada meio de pagamento ainda depende do webhook produtivo.
- [x] Modelar o primeiro ciclo de R$ 50,00 limitado a 100 adesões e separar a mensalidade recorrente normal; a aplicação efetiva depende do checkout produtivo e da aprovação do provedor.
- [x] Documentar estados pendente, aprovado, recusado, estornado e cancelado para ativação, suspensão e renovação; máquina compartilhada criada e testada.
- [x] Modelar `enrolledAt` como data efetiva da matrícula, preenchida somente após aprovação do primeiro pagamento; renovação fica ancorada nessa data.
- [x] Preparar atualização idempotente de adesão pendente para aprovado, sem ativação por declaração manual; TypeScript, 27 testes e build aprovados.
- [x] Exibir o contrato de prestação de serviços antes do checkout e bloquear o pagamento sem aceite expresso; página integral e resumo validados.
- [x] Modelar versão do contrato, plano, timestamp do aceite e identificador externo da adesão sem armazenar dados desnecessários; persistência efetiva aguarda checkout oficial.
- [x] Garantir que recusa ou ausência de aceite não gere URL de pagamento nem ativação de plano; guard compartilhado exige plano, aceite e destino oficial configurado.
- [ ] Revisar juridicamente a versão contratual final antes de uso comercial.
- [x] Exibir resumo do contrato de prestação de serviços antes do checkout e bloquear o botão sem seleção de plano e aceite explícito; versão 0.1 e condições comerciais visíveis.
- [x] Cobrir o bloqueio de aceite no contrato frontend; TypeScript, 27 testes Vitest e build aprovados.
- [ ] Registrar o aceite em persistência vinculada à adesão quando o checkout oficial estiver integrado; a interface atual não envia pagamento sem concordância.
- [x] Incluir no rascunho contratual cláusula equilibrada sobre manutenção programada, indisponibilidade e incidentes cibernéticos.
- [x] Descrever comunicação, mitigação, contingência e limites técnicos sem excluir responsabilidades legais não afastáveis.
- [x] Definir plano mínimo de continuidade e comunicação antes de prometer disponibilidade comercial.
- [x] Incluir no rascunho contratual cláusula equilibrada sobre manutenção, indisponibilidade e incidentes cibernéticos, sem exclusão absoluta de responsabilidade.
- [x] Descrever comunicação, mitigação, contingência e limites técnicos em `ktshield-review/plano-minimo-de-continuidade-ktshield.md`; 27 testes e build aprovados.
- [ ] Submeter a cláusula e o plano a revisão jurídica brasileira antes de usar comercialmente.
- [x] Refinar a cláusula para reconhecer pausas técnicas necessárias, manutenção e suspensão preventiva por ataque cibernético sem tratá-las automaticamente como falha própria; revisão jurídica permanece pendente.
- [x] Versionar o aceite contratual com `CURRENT_CONTRACT_VERSION` e cobrir a separação entre preço promocional e versão do contrato; TypeScript, 27 testes e build aprovados.
- [x] Criar página pública integral do contrato KT-Shield 2026, com versão, data, condições comerciais e aviso de revisão jurídica.
- [x] Vincular o aceite do checkout à página integral e manter o bloqueio sem concordância.
- [x] Criar página pública integral do contrato KT-Shield 2026 em `/contrato-ktshield`, com versão, data, condições comerciais e aviso de revisão jurídica.
- [x] Vincular o resumo da contratação à página integral e manter o bloqueio do checkout sem concordância; 27 testes e build aprovados.
- [x] Documentar estados `pending`, `approved`, `rejected`, `refunded` e `cancelled` com transições permitidas e ativação somente em `approved`; 30 testes e build aprovados.
- [x] Preparar endpoint `/api/mercado-pago/webhook` com verificação de assinatura, flags de runtime desabilitadas por padrão e resposta somente leitura; 30 testes e build aprovados.
- [ ] Implementar processamento idempotente real de pagamentos somente após credenciais, mapeamento de eventos e conta oficial do provedor.
- [x] Substituir placeholders por Facebook `https://www.facebook.com/KingstechTechnologyAndSecurity`, Threads `@kingstech_alexandreis`, WhatsApp e Telegram `(37) 9 9838-9993`.
- [x] Atualizar links de contato, rodapé, CTA e canais sociais sem expor dados além dos fornecidos.
- [x] Testar os links e a formatação do número em desktop e mobile.
- [x] Substituir placeholders por Facebook `https://www.facebook.com/KingstechTechnologyAndSecurity`, Threads `@kingstech_alexandreis`, WhatsApp e Telegram `(37) 9 9838-9993`.
- [x] Atualizar links de contato, rodapé e copy da Home sem expor dados além dos fornecidos.
- [x] Validar TypeScript, 31 testes Vitest, build de produção e validação visual responsiva.
- [x] Validar visualmente Home e política em desktop e mobile após a atualização dos canais oficiais; links e textos permanecem legíveis sem quebra crítica.
- [x] Ampliar o rodapé com links oficiais para WhatsApp, Telegram, Facebook e Threads, mantendo navegação responsiva; TypeScript, 31 testes e build aprovados.
- [x] Definir explicitamente a exibição do CNPJ confirmado no rodapé e na página integral do contrato, sem publicar dados pessoais do comprovante.
- [x] Implementar o CNPJ `67.122.880/0001-40` no rodapé e na página integral do contrato; teste cobre presença do CNPJ e ausência de nome, endereço, e-mail e telefone pessoais; 45 testes e build aprovados.
- [x] Produzir catálogo funcional do KT-Shield 2026 com ferramenta, finalidade, nível de automação, evidência de teste e dependências em `ktshield-review/catalogo-funcional-ktshield-2026.md`.
- [x] Não classificar integrações desativadas ou recursos conceituais como 100% automatizados ou 100% testados; o documento separa MVP testado, preparação e planejamento.
- [x] Entregar o catálogo em Markdown para revisão do proprietário e uso comercial responsável.

- [x] Implementar aviso bilíngue de direitos reservados (PT/EN) no rodapé, contrato, documentação pública e superfícies autorizadas do produto.
- [x] Validar visualmente e testar a consistência do aviso bilíngue sem expor lógica proprietária.
- [x] Documentar roadmap inicial de aproximação e eventual parceria institucional com a Meta, distinguindo integração técnica, programa de parceiros e parceria comercial.

- [x] Auditar prontidão atual do KT-Shield 2026 para lançamento e separar bloqueadores reais de melhorias posteriores.
- [x] Revisar contrato, privacidade, cancelamento, arrependimento, inadimplência, dados obrigatórios e prova de aceite como rascunho para revisão jurídica.
- [x] Verificar requisitos oficiais e estado de configuração de Mercado Livre, Meta/WhatsApp e Mercado Pago sem inventar URLs, credenciais ou aprovação.
- [x] Consolidar checklist de pré-lançamento, operação segura, suporte, monitoramento e plano inicial de divulgação.
- [x] Validar testes/build e entregar diagnóstico de prontidão com próximos passos objetivos.

- [x] Reorganizar a configuração das integrações em modo guiado, separando campos técnicos, credenciais e decisões que somente o proprietário pode confirmar.
- [x] Criar guia simples para obter as contas e valores oficiais do Mercado Livre, Meta/WhatsApp e Mercado Pago sem compartilhar segredos no chat.
- [x] Validar que o modo de pré-lançamento não cobra, não ativa planos e não envia mensagens produtivas enquanto as credenciais oficiais não forem configuradas.

- [x] Definir escopo do assistente de IA server-side para atendimento, relatórios e apoio operacional, sem substituir decisões críticas antifraude.
- [x] Documentar permissões, proteção de dados, limites de autonomia, supervisão humana, fallback e controle de custos da IA.
- [x] Avaliar a integração opcional do assistente sem ativar chamadas produtivas ou prometer custo zero permanente.

- [x] Documentar reserva interna de custos operacionais financiada pela receita, sem taxa adicional explícita ao cliente.
- [x] Definir registro de despesas, aprovação do proprietário e limites para pagamentos por Pix ou outros meios.
- [x] Validar que a plataforma não executa transferências, pagamentos ou retenções automáticas em nome da KingsTech.

- [x] Registrar como regra operacional que nenhum pagamento, investimento, transferência ou contratação será executado sem autorização explícita do proprietário.
- [x] Revisar bloqueios técnicos e segurança do lançamento dentro do escopo que pode ser concluído sem credenciais externas.
- [x] Validar novamente testes, build e operação em modo seguro antes do próximo checkpoint.

- [x] Registrar limites de acesso: usar somente credenciais oficiais em campos seguros, sem assumir acesso irrestrito a contas, pagamentos ou documentos jurídicos.
- [x] Manter ativação produtiva condicionada à validação de conta, webhook, retorno de pagamento e testes reversíveis.
- [x] Manter contrato e política como rascunhos até revisão por profissional jurídico habilitado.

- [x] Adotar como princípio de trabalho avançar autonomamente no que for seguro, deixando ao proprietário apenas autorizações, credenciais, pagamentos e validações jurídicas que não podem ser assumidos.
- [x] Usar um aviso textual de conclusão ao finalizar etapas; não reproduzir música protegida por direitos autorais como sinal automático.

- [x] Criar checklist versionado das autorizações do proprietário para Mercado Pago, Mercado Livre, Meta/WhatsApp, jurídico, financeiro e operação.

- [x] Reorientar o aplicativo Android KingsTech como painel administrativo privado exclusivo do proprietário, sem distribuição para clientes; nome padronizado como KingsTech Control.
- [x] Definir módulos de gestão do KingsTech Control — clientes/planos, métricas, integrações, Secure Showcase, alertas e estado seguro — em `docs/kings-tech-control-scope.md`.
- [x] Preparar pacote fonte reproduzível do KingsTech Control e documentar opções de distribuição controlada em `docs/mobile-private-build.md`, sem prometer APK ou link antes da validação em aparelho.
- [ ] Gerar e validar APK/AAB privado em aparelho Android; o ambiente atual não possui Android SDK/adb nem credencial de build remoto.
- [x] Validar na arquitetura e no bundle Expo a ausência de segredos, o bloqueio de ações críticas e a necessidade de autenticação server-side; autenticação móvel produtiva permanece pendente.

- [x] Definir o KT-Shield 2026 Lite como aplicativo opcional para clientes, mantendo o KingsTech Control exclusivo do gestor.
- [x] Projetar isolamento por vendedor, autenticação do cliente, permissões mínimas e acesso somente aos próprios dados no documento do KT-Shield Lite.
- [x] Definir telas Lite para alertas autorizados, status da operação, verificações e orientações, sem expor lógica proprietária ou controles críticos.
- [x] Documentar arquitetura de notificações, privacidade, retenção e fallback do Lite sem dados reais.
- [x] Preparar protótipo visual isolado do KT-Shield 2026 Lite em `LitePrototype.tsx`, validar TypeScript e manter o site como canal principal; distribuição móvel e backend produtivos permanecem opcionais e pendentes.

- [x] Corrigir a documentação para chamar o app administrativo de KingsTech Control, exclusivo do gestor; a grafia “King Stack” foi corrigida após confirmação do proprietário.
- [x] Corrigir a documentação para definir o KT-Shield 2026 Lite como app móvel exclusivo para clientes, sem funções administrativas.
- [x] Validar a matriz de permissões separando KingsTech Control do gestor, KT-Shield Lite do cliente e acesso web do cliente.

- [x] Corrigir a solicitação anterior de grafia: a forma oficial é “KingsTech Control”, com KingsTech junto e K/T maiúsculos.
- [x] Confirmar em documentação que o KT-Shield 2026 Lite é separado e exclusivo dos clientes, sem acesso ao KingsTech Control.

- [x] Padronizar a grafia oficial como “KingsTech”, tudo junto, com K e T maiúsculos.
- [x] Nomear o app administrativo como “KingsTech Control” e manter o KT-Shield 2026 Lite como app separado para clientes.
- [x] Validar que nenhuma documentação use “King Stack”, “KingStack” ou outra separação indevida da marca; somente “KingsTech” e “KingsTech Control” permanecem.

- [x] Priorizar o lançamento produtivo do KT-Shield 2026 antes da conclusão/distribuição dos aplicativos complementares.
- [x] Confirmar identidade visual dos apps: logo KT-Shield 2026 para clientes e coroa KingsTech para KingsTech Control do gestor.
- [x] Consolidar pendências finais de Mercado Pago, Mercado Livre, Meta/WhatsApp e revisão jurídica como bloqueadores separados do trabalho dos aplicativos.

- [x] Preparar o logo oficial KT-Shield 2026 enviado pelo proprietário como ativo do app do cliente; a implementação do Lite permanece em projeto separado.
- [x] Aplicar o logo oficial da coroa KingsTech enviado pelo proprietário no app administrativo KingsTech Control.
- [x] Registrar que os novos logos são a identidade oficial e que o escudo anterior deve permanecer apenas como imagem de fundo, não como logotipo.

- [x] Corrigir o quadro visual vazio da Home que exibia apenas “Visual abstrato de monitoramento de segurança”.
- [x] Substituir o placeholder por vídeo/painel visual de monitoramento coerente com KT-Shield, sem dados fictícios, sem promessa de operação real e sem usar o escudo incorreto como logotipo.
- [x] Validar a correção em desktop e mobile, garantindo legibilidade e ausência de exposição da lógica proprietária.

- [x] Corrigir o vídeo quebrado/placeholder vazio da Home antes do lançamento.
- [x] Criar e preparar vídeo institucional premium do KT-Shield 2026, sem usar o escudo incorreto como logotipo e sem promessas indevidas.
- [x] Implementar fallback visual acessível para a seção de vídeo quando o arquivo não carregar.
- [x] Validar reprodução e responsividade do bloco de vídeo em desktop e mobile.

- [x] Criar `docs/commercial-review-queue.md` com as perguntas pendentes para revisão comercial do FAQ, PAC, CTAs e mensagens de lançamento.

- [x] Priorizar configuração segura do Mercado Pago antes das demais integrações externas.
- [x] Confirmar conta empresarial, configuração do webhook, credenciais e assinatura do Mercado Pago somente por canais seguros; URLs comerciais dos planos permanecem pendentes.
- [ ] Validar aprovação, cancelamento, estorno, idempotência e ativação de assinatura antes de liberar cobrança produtiva.

- [x] Resolver o bloqueio de autenticação do Mercado Pago por caminho oficial — navegador compatível, aplicativo ou suporte — sem contornar o reCAPTCHA.
- [x] Retomar a configuração de aplicação, checkout e webhooks somente após autenticação válida na conta correta.

- [x] Concluir criação da aplicação Mercado Pago “KT-Shield 2026 KingsTech” após CAPTCHA e confirmação no navegador.
- [x] Inspecionar a aplicação criada sem copiar ou expor Access Token, Client Secret ou dados financeiros.

- [x] Criar a aplicação oficial “KT-Shield 2026 KingsTech” com pagamentos online, desenvolvimento próprio e assinaturas.
- [x] Configurar o webhook oficial no painel do Mercado Pago usando o endpoint público preparado, sem expor segredos.
- [x] Localizar e inserir credenciais de produção apenas em campos protegidos; não compartilhar tokens no chat.

- [x] Configurar no painel do Mercado Pago a URL produtiva do webhook e selecionar somente Planos e assinaturas, sem expor a assinatura secreta.
- [x] Confirmar que o webhook foi salvo em produção antes de solicitar credenciais de produção.

- [x] Revisar a seleção de eventos do webhook: manter Planos e assinaturas e remover Pagamentos (legacy) salvo se houver necessidade confirmada de cobrança avulsa.
- [x] Salvar a configuração produtiva do webhook somente após confirmar modo de produção, URL correta e assinatura secreta mascarada.

- [x] Salvar o webhook produtivo mantendo a assinatura secreta mascarada e sem compartilhá-la no chat.
- [x] Inserir a assinatura secreta e credenciais de produção apenas por campos protegidos após o salvamento do webhook.

- [x] Confirmar visualmente a configuração produtiva do webhook: URL correta, Planos e assinaturas selecionado e assinatura mascarada; botão de salvar sem alterações pendentes.
- [x] Abrir Credenciais de produção e identificar os campos necessários sem expor Access Token, Public Key ou Client Secret.

- [x] Selecionar Serviços de TI como setor mais coerente com KingsTech/KT-Shield, confirmando compatibilidade com a atividade oficial do CNPJ.
- [x] Revisar a categoria de negócio e o site exibido antes de ativar credenciais de produção; setor selecionado: Serviços de TI.

- [x] Confirmar visualmente a ativação das credenciais de produção do Mercado Pago; Access Token e Client Secret permanecem mascarados.
- [x] Solicitar e configurar Access Token de produção, Public Key e Webhook Secret usando campos protegidos, sem exposição no chat.
- [x] Validar a configuração do Mercado Pago por testes controlados e reversíveis, sem cobrança ou transferência automática.

- [x] Configurar em campos protegidos o Access Token, Public Key e Webhook Secret do Mercado Pago sem expor valores no chat.
- [x] Validar o Access Token com chamada somente de leitura a `/v1/payment_methods`; teste passou.
- [x] Validar a função de assinatura do webhook Mercado Pago e confirmar modo somente leitura; quatro testes passaram.
- [ ] Ativar processamento produtivo de pagamentos somente após revisão final do proprietário, teste controlado reversível e confirmação das regras comerciais/jurídicas.

- [x] Adicionar janela anti-replay de 300 segundos à validação HMAC do webhook Mercado Pago, rejeitando assinaturas antigas ou futuras fora da tolerância.
- [x] Cobrir a janela anti-replay com testes determinísticos; webhook e credenciais passaram em 5 testes.
- [ ] Mapear e validar no provedor os eventos reais de aprovação, cancelamento e estorno antes de liberar processamento produtivo.

- [x] Rejeitar assinaturas HMAC inválidas mesmo quando o webhook está em modo somente leitura, mantendo resposta read-only apenas para notificações autenticadas.
- [x] Cobrir o bloqueio de assinatura inválida em modo read-only; 5 testes do webhook passaram.

- [x] Mapear conservadoramente eventos oficiais de assinatura para aprovação, rejeição, estorno e cancelamento sem aplicar transições automaticamente.
- [x] Cobrir o classificador de eventos do Mercado Pago com 6 testes; eventos desconhecidos permanecem não acionáveis.
- [x] Confirmar entrega de evento de assinatura pelo simulador; o ID observado em execução posterior foi `1234568`, com HTTP 200 read-only. O payload específico de pagamento recorrente ainda não autoriza processamento produtivo.

- [x] Criar `docs/mercado-pago-simulador-checklist.md` com eventos, critérios de segurança, respostas esperadas e referências oficiais.
- [x] Executar o simulador oficial e registrar metadados não sensíveis; o painel confirmou evento de assinatura com HTTP 200 e modo read-only.

- [x] Fazer o endpoint produtivo falhar fechado com HTTP 503 quando o segredo do webhook não estiver disponível, em vez de aceitar notificações sem autenticação.
- [x] Cobrir o fail-closed com teste HTTP; suíte completa passou com 58 testes e build aprovado.
- [x] Confirmar no endpoint publicado, após o checkpoint, que chamadas sem assinatura não são aceitas.

- [x] Confirmar no domínio publicado que uma chamada sem assinatura ao webhook Mercado Pago é rejeitada; resposta observada: HTTP 401.

- [x] Confirmar no endpoint publicado uma notificação sintética com assinatura HMAC válida; resposta HTTP 200, `processingEnabled: false` e `readOnly: true`, sem cobrança ou alteração de dados.

- [x] Executar no simulador oficial o evento `subscription_preapproval` com ID sintético `123456`; Mercado Pago retornou HTTP 200 OK e o endpoint permaneceu read-only.
- [ ] Confirmar especificamente o tópico `subscription_authorized_payment`; o resultado exibido `1234568` foi tratado como entrega de assinatura, não como aprovação de pagamento.

- [x] Registrar o primeiro teste confirmado de `subscription_preapproval` com HTTP 200 OK e modo read-only.
- [ ] Confirmar separadamente o tópico de pagamento recorrente autorizado; o painel exibiu `1234568`, mas isso não comprova sozinho o estado `approved`.

- [x] Criar `docs/retomada-apos-reinicio.md` com checkpoint, estado seguro, conclusões e próximo ponto de retomada para facilitar a localização na biblioteca do projeto.

- [x] Consolidar o resultado correto do simulador com o ID observado `1234568`, distinguindo-o do teste anterior `123456`.
- [x] Revisar tecnicamente checkout, URLs, planos, recorrência, promoção inicial e estados; a ativação produtiva continua bloqueada quando faltam destino oficial, configuração comercial ou autorização.
- [x] Executar validação completa: 18 arquivos e 60 testes aprovados, build de produção aprovado; bloqueios externos permanecem documentados.

- [x] Criar `docs/launch-readiness-final.md` com estado verificado, evidências, regras de segurança e bloqueios de lançamento.

- [x] Atualizar a promoção de lançamento para os 100 primeiros cadastros efetivados: primeiro mês de R$ 50,00; validação de testes concluída.
- [x] Atualizar os preços pós-limite: Standard R$ 99,99 no primeiro mês e R$ 149,99 nos seguintes; Professional R$ 149,99 e R$ 199,99; Advantage R$ 199,99 e R$ 249,99; suíte completa com 60 testes e build aprovados.
- [x] Registrar carência mínima contratual de 12 meses, mantendo a cláusula como pendente de revisão jurídica.

- [x] Analisar a tela e a documentação oficial dos planos de assinatura; não presumir troca automática do preço após o primeiro ciclo.
- [x] Escolher e validar em código uma arquitetura segura para a promoção monetária de R$ 50,00 seguida da recorrência normal, antes de criar ou publicar os planos; `api_preapproval_after_eligibility` e o gate `KT_SHIELD_PROMOTION_FLOW_VALIDATED` bloqueiam produção até teste reversível oficial.

- [x] Inspecionar as configurações avançadas do plano no Mercado Pago com autorização do proprietário; não existe preço inicial promocional monetário separado da recorrência.
- [x] Decidir não criar nem publicar plano fixo de R$ 50,00 enquanto a configuração não representar corretamente a promoção dos 100 primeiros; nenhum plano incorreto foi criado.

- [x] Concluir a inspeção de “Mais configurações” do Mercado Pago: a tela oferece data, duração, trial, código e redirecionamento, mas não preço inicial monetário separado.
- [x] Finalizar o projeto em pré-lançamento seguro sem criar plano fixo de R$ 50,00; manter pendente a arquitetura que limita a promoção aos 100 primeiros e troca para a recorrência normal.

- [ ] Revisar os controles jurídicos operacionais da promoção: elegibilidade, transparência do preço de R$ 50,00, preços posteriores, duração mínima, cancelamento, arrependimento e inadimplência, mantendo o texto como rascunho até revisão profissional.
- [x] Preparar a regra técnica de elegibilidade para os 100 primeiros cadastros efetivados e aprovados, com idempotência e sem liberar cobrança até a transição de preço ser validada; implementação pura e cobertura de testes concluídas, persistência oficial ainda pendente.

- [x] Implementar função pura de elegibilidade: somente contagens inteiras de pagamentos aprovados abaixo de 100 recebem R$ 50,00; contagem 100+, valores inválidos ou adesão já reivindicada usam o preço normal. Validação concluída com 61 testes e build aprovado.

- [x] Incorporar ao rascunho contratual a regra da promoção, definição de cadastro efetivado, preços posteriores, transparência, carência e bloqueio de transição automática; a revisão jurídica profissional continua pendente.

- [x] Separar no modelo puro a mensalidade recorrente normal do preço promocional e cobrir a transição com cinco testes de faturamento aprovados; a criação efetiva da assinatura permanece dependente do provedor e da revisão final.

- [x] Preparar chave determinística de idempotência para futura reserva de vaga promocional; a unicidade persistente no banco e o processamento real continuam pendentes.

- [x] Auditar todas as pendências restantes e separar conclusões técnicas de dependências externas, sem marcar como concluídas etapas que exigem revisão jurídica, URLs do provedor, banco de testes isolado ou dispositivo Android.
- [x] Consolidar um checklist final de liberação segura com critérios objetivos para promoção, recorrência, webhook, cancelamento, estorno e autorização financeira.

- [x] Criar `docs/final-release-checklist.md` com critérios de liberação, bloqueios jurídicos/comerciais, regra de autorização financeira e sequência segura de ativação.

- [x] Tornar a validação de credenciais determinística por padrão: o teste live do Mercado Pago agora é opt-in via `RUN_LIVE_MP_TESTS=1`; suíte padrão passou com 63 testes e 1 teste live omitido por depender de rede externa.

- [x] Manter a arquitetura em custo inicial zero, sem upgrades, contratação de serviços, transferências ou gastos automáticos; tarifas transacionais do provedor somente poderão ocorrer após autorização e liberação consciente do checkout.

- [x] Não definir taxa fixa ao cliente: a reserva interna será estimada caso a caso pelo proprietário após o recebimento, com finalidade e autorização manual de cada gasto.
- [x] Encerrar a hipótese de taxa futura cobrada do cliente; ela foi substituída por reserva operacional interna após recebimento, sem desconto, repasse ou alteração de preço.

- [x] Incorporar ao rascunho uma cláusula preliminar sobre eventual taxa futura, sem valor definido, sem desconto automático e condicionada a aceite e revisão jurídica.

- [x] Reclassificar a futura taxa de implementação/atualização como reserva operacional interna da KingsTech, sem repasse ou cobrança ao cliente, com estimativa e autorização manual do proprietário.
- [x] Remover do rascunho contratual a linguagem de taxa do cliente e manter apenas a ressalva de transparência caso qualquer retenção afete preço, repasse ou checkout.

- [x] Pesquisar padrões públicos e oficiais de promoções de primeiro ciclo, recorrência e reservas internas para comparar com a regra da KingsTech, sem transformar referências em aconselhamento jurídico.
- [x] Salvar fontes e conclusões comparativas em `docs/market-patterns-findings.md`, recomendando fluxo programado em vez de plano fixo de R$ 50,00.

- [x] Executar etapa final de pesquisa, consolidação e validação do KT-Shield 2026 sem publicar ou ativar produção antes de avisar o proprietário; documentação e validações concluídas, gates produtivos mantidos fechados.
- [x] Pesquisar documentação oficial atualizada sobre integração de vendedores, OAuth, notificações e segurança da API do Mercado Livre para orientar a integração produtiva sem inventar permissões ou eventos; conclusões registradas em `docs/mercado-livre-integration-findings.md`.
- [x] Consolidar no relatório final a distinção entre código hospedado, integração Mercado Livre preparada e detector antifraude produtivo ainda não ativado.

- [x] Pesquisar requisitos oficiais da Meta para WhatsApp Cloud API, uso de marca e programas de parceiros antes de publicar qualquer menção institucional; fontes e limites registrados em `docs/meta-public-presence.md`.
- [x] Adicionar comunicação pública discreta e verdadeira sobre a integração Meta planejada, sem afirmar parceria, certificação ou aprovação não confirmada; comunicação limitada a metadados institucionais mínimos.
- [x] Criar teste de contrato para impedir copy que alegue parceria oficial da Meta sem confirmação documental; 65 testes passaram após a inclusão.

- [x] Tornar a existência da KingsTech e do KT-Shield 2026 encontrável por conteúdo institucional público mínimo, sem publicar lógica antifraude, código, pesos, regras internas ou detalhes proprietários; metadados SEO e JSON-LD institucionais adicionados.
- [x] Não alegar parceria, certificação, aprovação ou contato da Meta; registrar apenas a integração técnica em preparação e aguardar eventual contato espontâneo sem garantia.

- [x] Auditar as especificações iniciais de autonomia, Mercado Livre, Meta, alertas, cobrança, Control Plane, Lite, promoção e fidelidade contra o que está realmente implementado; resultado em `docs/final-specification-audit.md`.
- [x] Consolidar automações executáveis em modo seguro e separar claramente recursos alojados, preparados, simulados e dependentes de credenciais externas; matriz registrada em `docs/final-specification-audit.md`.
- [x] Validar que nenhuma automação financeira, mensagem produtiva ou decisão antifraude irreversível seja executada sem autorização e evidência suficiente; flags produtivas seguem bloqueadas e a suíte passou.

- [x] Corrigir o escopo da integração Mercado Livre: implementar tecnicamente o conector sem declarar conexão real antes do OAuth do vendedor e das credenciais oficiais; conector preparado em modo observação.
- [x] Auditar e concluir a camada técnica de OAuth/PKCE, parsing, deduplicação e modo observação do Mercado Livre em `server/mercadoLivreIntegration.ts`; persistência real de tokens por vendedor continua dependente de configuração externa.
- [x] Validar a integração preparada com testes sem rede real; testes Mercado Livre e gate de lançamento aprovados, com aviso obrigatório antes do checkpoint.

- [x] Consolidar um ponto único de ativação em `server/launchConfig.ts`, reunindo Mercado Livre, Mercado Pago, Meta, webhooks, URLs dos três planos e flags produtivas; documentação em `docs/final-launch-configuration.md`.
- [x] Revisar o contrato e a política como documentos operacionais sujeitos à revisão jurídica, sem apresentar aprovação legal inexistente; o estado e as ressalvas permanecem documentados.
- [x] Validar a sequência final de lançamento e avisar antes do checkpoint que publica alterações; a sequência está em `docs/final-launch-configuration.md` e os gates permanecem fechados.

- [x] Pesquisar padrões legítimos de plataformas antifraude e e-commerce: contratos, consentimento, trilhas de auditoria, revisão humana e ativação gradual; conclusões registradas em `docs/comparable-platform-patterns.md` com fontes oficiais.
- [x] Incorporar padrões de excelência técnica e contratual ao KT-Shield 2026, mantendo o estado como rascunho operacional e sem ativar produção; requisitos de revisão humana, máquina de estados, idempotência, minimização e gates documentados.
- [x] Validar a integridade final do projeto com padrões comparáveis e avisar antes do checkpoint que publica as melhorias; validação concluída, 72 testes e build aprovados, checkpoint `461b5033` publicado.

- [x] Pesquisar incentivos, condições, obrigações e ocupações permitidas do MEI em fontes oficiais; registrar que o enquadramento da KingsTech depende do CNAE e validação contábil.
- [x] Pesquisar orientação jurisprudencial do STJ sobre pessoa jurídica, vulnerabilidade e transparência contratual; registrar limites em `docs/mei-and-legal-structure-findings.md`.
- [x] Validar a integridade final com padrões comparáveis e registrar os requisitos de governança, revisão humana, trilha de auditoria e ativação gradual.

- [x] Consolidar o roteiro único de ativação externa com campos oficiais de Mercado Pago, Mercado Livre e Meta, sem inserir segredos ou ativar processamento; roteiro criado em `docs/activation-runbook-owner.md`.
- [x] Validar novamente a configuração central, URLs individuais, callbacks e gates fechados com testes, TypeScript e build; 72 testes aprovados, TypeScript sem erros e build de produção aprovado.
- [x] Publicar somente a documentação de fechamento operacional após aviso ao proprietário, preservando o modo seguro; checkpoints `13489c15`, `feeb4f09`, `29bb46a8` e `bdfdc388` publicados sem ativação produtiva.

- [x] Pesquisar jurisprudência e fontes oficiais sobre contrato de adesão, aceite eletrônico, transparência comercial, proteção de dados, manutenção e limitação de responsabilidade aplicáveis ao rascunho KT-Shield; fontes STJ, Planalto e LGPD consolidadas em `docs/jurisprudence-contract-review-dossier.md`.
- [x] Incorporar referências verificáveis ao dossiê de revisão jurídica, sem apresentar o texto como parecer ou aprovação profissional; rascunho de controles vinculado ao dossiê.
- [x] Validar que a pesquisa jurídica não altera preços, ativa checkout ou remove gates de produção; 72 testes aprovados, TypeScript sem erros e build de produção aprovado.

- [x] Restringir o CTA de assinatura a URLs HTTP/HTTPS válidas por plano, tratando destinos inválidos como checkout não configurado; 72 testes, TypeScript e build aprovados.

- [x] Preparar persistência server-side isolada para state OAuth e notificações Mercado Livre, sem armazenar tokens reais até a autorização de vendedor; migração não destrutiva aplicada e verificada.
- [x] Implementar callbacks OAuth e deduplicação de notificações apenas em modo observação, sem troca de token ou processamento de pedidos.
- [x] Validar a nova camada Mercado Livre com testes sem rede e manter todos os gates produtivos fechados; 73 testes aprovados e 2 testes opt-in omitidos.

- [x] Criar no Mercado Pago os planos recorrentes mensais Standard R$ 149,90, Professional R$ 199,90 e Advantage R$ 249,99, sem criar plano recorrente de R$ 50,00; API oficial confirmou os três planos ativos.
- [x] Registrar as URLs públicas oficiais emitidas pelo Mercado Pago no ponto único de configuração, sem ativar promoção ou processamento produtivo; URLs foram validadas por leitura da API oficial.
- [x] Validar os valores, frequência e gates após registrar as URLs, antes de qualquer publicação da integração comercial; três planos mensais validados, promoção R$ 50,00 segue bloqueada por gate próprio.

- [x] Atualizar a regra comercial: 100 primeiras ativações aprovadas pagam R$ 50,00 somente no primeiro mês; após o limite, Standard R$ 99,90/R$ 149,90, Professional R$ 149,90/R$ 199,90 e Advantage R$ 199,90/R$ 249,99.
- [x] Atualizar testes, documentação, contrato operacional e ponto único de configuração com os preços comerciais corrigidos, sem ativar cobrança ou checkout; 73 testes, TypeScript e build aprovados.

- [x] Bloquear o redirecionamento público aos planos recorrentes enquanto a promoção de primeiro ciclo não estiver validada, evitando cobrança normal indevida no primeiro mês; 73 testes aprovados, TypeScript e build aprovados.

- [x] Atualizar a regra comercial: as 100 primeiras adesões aprovadas pagam R$ 50,00 somente no primeiro mês; da 101ª em diante, aplicar desconto único de R$ 49,99 na primeira mensalidade e cobrar o preço recorrente normal a partir do segundo mês.
- [x] Atualizar valores derivados, interface, rascunho contratual, documentação e testes para o desconto único de R$ 49,99 pós-limite, mantendo checkout e processamento produtivo bloqueados até validação oficial; 73 testes aprovados, TypeScript e build aprovados.

- [x] Exigir no frontend a estratégia pública `api_preapproval_after_eligibility` além da flag de validação, alinhando o bloqueio de checkout ao gate central do servidor; 73 testes aprovados, TypeScript e build aprovados.

- [x] Atualizar o roteiro de ativação com a estratégia pública e a flag de validação exigidas para o checkout, sem abrir os gates de produção; 73 testes aprovados.

- [x] Consolidar validação final de pré-lançamento e registrar explicitamente os controles preservados e os bloqueios externos ainda pendentes; 73 testes aprovados, TypeScript e build aprovados, com leitura opt-in das URLs oficiais Mercado Pago confirmando planos recorrentes ativos.

- [x] Registrar a autorização permanente para validações e registros seguros, preservando o bloqueio de cobranças, transferências, ativações produtivas e outras operações irreversíveis até suas validações específicas.

- [x] Concluir a checagem final e publicar hoje o pré-lançamento comercial seguro, preservando o bloqueio de cobrança e ativação automática até validações oficiais pendentes; 73 testes, TypeScript e build aprovados, domínio público confirmado acessível.

- [x] Exibir de forma pública e clara o desconto único de R$ 49,99 no primeiro ciclo a partir da 101ª adesão, sem alterar o bloqueio de checkout; 73 testes, TypeScript e build aprovados.

- [x] Concluir autonomamente todas as pendências técnicas ainda executáveis e registrar separadamente aquelas que permanecem condicionadas a provedor, banco isolado ou revisão profissional; matriz de bloqueios atualizada, 73 testes aprovados e TypeScript validado.

- [x] Converter a ação final de contratação em contato comercial oficial quando o checkout estiver bloqueado, preservando o redirecionamento ao provedor somente após os gates promocionais; 73 testes, TypeScript e build aprovados.

- [x] Realizar auditoria técnica independente e revisão jurídica assistida dos controles de pré-lançamento, aplicando somente correções seguras e registrando os limites que ainda exigem provedor ou profissional habilitado; fontes oficiais e relatório de revisão registrados.
- [x] Unificar os gates globais de lançamento nos webhooks e no painel administrativo, impedindo processamento local se a validação central ainda estiver bloqueada; 74 testes aprovados, TypeScript e build aprovados.
- [x] Impedir permanentemente o checkout externo direto no cliente até que uma integração de elegibilidade promocional seja implementada e validada no servidor; 74 testes aprovados.
- [x] Normalizar o nome público Advantage para o slug interno Advanced em qualquer destino técnico futuro, preservando os rótulos comerciais exibidos ao cliente; 74 testes aprovados e TypeScript validado.

- [x] Registrar e publicar o e-mail eletrônico oficial informado para contato e atendimento do pré-lançamento, sem tratá-lo como substituto do endereço físico empresarial exigido antes da contratação eletrônica; 74 testes, TypeScript e build aprovados.

- [x] Verificar o endereço associado ao CEP 35680-235 e, após confirmação dos dados, publicar a identificação empresarial autorizada nos canais e documentos de pré-lançamento; 74 testes, TypeScript e build aprovados.

- [ ] Auditar os critérios e, se houver confirmação financeira explícita e validações oficiais suficientes, liberar cobrança e ativação automática de forma controlada.

- [x] Atualizar os preços recorrentes para R$ 149,99, R$ 199,99 e R$ 249,99, mantendo desconto único de R$ 49,99 no primeiro ciclo após as 100 primeiras aprovações; Standard R$ 100,00, Professional R$ 150,00 e Advantage R$ 200,00 no primeiro ciclo pós-limite; 74 testes, TypeScript e build aprovados.

- [x] Implementar e validar o controle server-side do Teste de Stress gratuito de duas horas, com início, expiração lazy, isolamento por tenant autenticado e ausência de ativação financeira automática; 80 testes, TypeScript e build aprovados.
- [x] Criar a tela autenticada de Teste de Stress para iniciar e consultar a sessão server-side de duas horas, sem ativação financeira; validação visual concluída.
- [ ] Preparar a ativação financeira produtiva confirmada, mantendo o processamento real condicionado a eventos oficiais idempotentes e a validação reversível dos fluxos do provedor.

- [x] Criar intenções de adesão autenticadas com referência externa opaca antes do checkout, para correlacionar recursos Mercado Pago ao tenant, plano e aceite contratual sem ativação antecipada.

- [x] Reservar de forma idempotente e atômica as 100 vagas promocionais no momento de uma aprovação oficialmente confirmada, evitando que intenções concorrentes recebam o preço de R$ 50,00 indevidamente.

- [x] Consolidar um dossiê jurídico de encaminhamento ao advogado, com contrato, promoção, cancelamento, privacidade, consentimentos e checklist de aprovação para o lançamento do KT-Shield 2026.

- [x] Preparar um modelo de e-mail para encaminhar o dossiê jurídico ao advogado, sem enviar mensagem em nome da KingsTech.

- [x] Reforçar o dossiê com jurisprudência e fontes oficiais aplicáveis à contratação digital, oferta promocional, fidelidade, privacidade e prova de aceite, sem apresentar a análise automatizada como parecer jurídico.
- [x] Pesquisar opções de análise jurídica virtual por IA e registrar limites, critérios de privacidade e necessidade de validação humana para decisão de lançamento.

- [ ] Definir e implementar o fluxo programado de assinatura promocional que preserve R$ 50,00 para as 100 primeiras aprovações, desconto único de R$ 49,99 após o limite e recorrência normal, sem expor credenciais ou abrir cobrança antes de validação reversível.

- [ ] Validar em ambiente de testes Mercado Pago a pré-aprovação promocional, recorrência normal, idempotência, cancelamento e estorno antes de liberar o checkout público.

- [x] Preparar o lançamento legítimo à meia-noite com página pública, Teste de Stress de duas horas, aceites e encaminhamento comercial, mantendo checkout automático e ativação financeira pública bloqueados até a validação oficial.

- [x] Habilitar o CTA de contratação assistida após seleção e aceite, sem redirecionar a checkout público enquanto os gates promocionais estiverem fechados.

- [x] Confirmar a disponibilidade pública do domínio e dos fluxos de Teste de Stress e contratação assistida na abertura comercial de meia-noite, sem abrir cobrança automática.

- [x] Auditar os acessos, sessões e registros técnicos das primeiras horas do Teste de Stress, distinguindo tráfego público de sessões autenticadas e erros operacionais.

- [ ] Comunicar formalmente a abertura comercial, acompanhar o funcionamento inicial do Teste de Stress e preparar a divulgação pública do lançamento mediante confirmação antes da postagem.
- [x] Registrar a decisão do proprietário de manter o KT-Shield 2026 como ativo inegociável da KingsTech, sem análise ou proposta de venda.

- [x] Criar um kit de divulgação nacional do KT-Shield 2026 com peças de imagem, roteiro de vídeo, textos e instruções de publicação, sem promessas de resultado ou checkout automático não validado.
- [ ] Gerar o Reel vertical final da campanha brasileira quando a cota diária de vídeo estiver disponível ou houver autorização para uma ferramenta de vídeo aprovada.

- [x] Persistir e deduplicar eventos autenticados de pagamento antes de qualquer transição de adesão, mantendo o processamento produtivo bloqueado até a validação oficial dos payloads; migração não destrutiva aplicada e 80 testes aprovados.
- [x] Registrar historicamente a tentativa com `X-scope: stage` para credenciais Mercado Pago de testes, cobrir a recusa reversível sem criar cobrança, assinatura ou checkout público; a orientação foi supersedida pelo suporte WCS-45999 e o cliente atual não adiciona esse cabeçalho.
- [x] Preparar um encaminhamento técnico objetivo ao suporte do Mercado Pago sobre a recusa 403 no endpoint de pré-aprovação de testes, sem enviar a solicitação automaticamente; texto seguro disponível em `docs/solicitacao-suporte-mercado-pago-preapproval.md`.
- [x] Consolidar o estado do pré-lançamento, os bloqueadores verificáveis e a sequência objetiva para lançamento oficial e operação normal do KT-Shield 2026; roteiro disponível em `docs/transicao-pre-lancamento-para-lancamento-oficial.md`.
- [x] Preservar códigos de erro estruturados do Mercado Pago nos diagnósticos de assinatura, sem registrar tokens, segredos ou payloads sensíveis; teste de regressão cobre `PA_UNAUTHORIZED_RESULT_FROM_POLICIES`.

- [x] Pesquisar canais oficiais acessíveis do suporte Mercado Pago, priorizando atendimento autenticado e encaminhamento técnico sobre `PA_UNAUTHORIZED_RESULT_FROM_POLICIES`; canais registrados em `docs/mercado-pago-canais-suporte-2026-08-15.md`.
- [x] Auditar e validar a assinatura pública “Made with Manus”: ela não existe no código controlado, no HTML público nem na renderização do site; nenhum crédito visível foi encontrado para remover e os gates financeiros permaneceram inalterados.
- [x] Identificar e documentar a causa da espera do atendimento, distinguindo fila de suporte externo de processamento interno do projeto; a API recusa de forma síncrona e a espera restante é externa, conforme registrado no guia de canais.

- [x] Avaliar a disponibilidade do prefixo público `techsec`; verificação HTTPS/HTTP concluída com 404/301 e sem provisionamento. A migração permanece em item separado e condicionada ao painel.

- [x] Inventariar as referências a `kingstech-cfufadje.manus.space` e confirmar que elas devem permanecer apontando ao domínio ativo durante a validação; atualização para novo endereço permanece em item separado.

- [x] Registrar como regra operacional: se uma nova aba abrir navegador incompatível ou ficar presa em “Aprenda como”, abandonar essa rota e usar caminho alternativo oficial, sem contornar autenticação, CAPTCHA ou controles de segurança; regra detalhada em `docs/regra-operacional-fallback-navegador.md`.

- [x] Registrar no diagnóstico Mercado Pago o pagamento sandbox manual de R$ 1,00 recusado no Link de pagamento, operação `174018367012`, sem confundir esse resultado com o fluxo de assinatura pendente.

- [x] Registrar no diagnóstico Mercado Pago o pagamento sandbox manual aprovado de R$ 1,00, operação `174018409204`, distinguindo-o da assinatura recorrente e confirmando o recebimento na conta vendedora de teste.

- [x] Registrar a confirmação visual na conta vendedora de teste: operação `174018409204`, status `Aprovado`, R$ 1,00 e cartão sandbox final 3311.

- [x] Acrescentar ao encaminhamento técnico Mercado Pago a evidência de que o Link de pagamento sandbox comum foi aprovado, isolando o bloqueio específico de `POST /preapproval`.

- [x] Consolidar o checkout sandbox validado, documentar seus limites e preparar a verificação segura dos fluxos ainda bloqueados de assinatura; o Link comum foi aprovado e a pré-aprovação pendente retornou HTTP 503 sem criar recurso.

- [x] Executar uma única pré-aprovação pendente reversível com o comprador sandbox confirmado, exigindo URL hospedada e cancelamento automático em caso de criação; a API retornou HTTP 503 antes de criar recurso.

- [x] Registrar a tentativa reversível autorizada com comprador sandbox confirmado, que retornou HTTP 503 sem criar pré-aprovação, cobrança ou checkout.

- [x] Tornar a pré-aprovação reversível um teste explicitamente opt-in para que credenciais configuradas não façam a suíte padrão depender da disponibilidade externa do Mercado Pago; gate coberto por Vitest e TypeScript aprovado.

- [x] Investigar o HTTP 503 de `POST /preapproval` com fontes oficiais, identificar requisito verificável ou indisponibilidade e aplicar somente correção legítima; status operacional, nenhum requisito adicional oficial identificado e captura de `x-request-id` adicionada.

- [x] Capturar `x-request-id` em erros de Assinaturas Mercado Pago para fornecer evidência objetiva ao suporte sem expor credenciais; cobertura Vitest e TypeScript aprovadas.

- [x] Executar a nova tentativa reversível autorizada de pré-aprovação pendente após a captura de `x-request-id`, usando comprador sandbox e cartão Mastercard apenas no checkout hospedado se criado; a API retornou 403 de política antes de criar recurso.

- [x] Registrar a nova recusa 403 `PA_UNAUTHORIZED_RESULT_FROM_POLICIES` com `x-request-id` para encaminhamento técnico, sem repetir a chamada.

- [x] Preparar o envio manual ao suporte Mercado Pago com a recusa de política, o x-request-id e as evidências de sandbox, sem submeter automaticamente; o dossiê também registra a solução posterior com token próprio do vendedor de teste.

- [x] Salvar um recap completo do estado do projeto, da análise da tela de suporte Mercado Pago e do teste somente leitura do GitHub, incluindo limites e próximos passos; documento em `docs/recap-projeto-github-mercado-pago-2026-08-15.md`.

- [x] Criar uma aplicação própria dentro da conta vendedora fictícia do Mercado Pago e usar o Access Token dessa aplicação de teste no fluxo de pré-aprovação pendente; nunca reutilizar token produtivo da conta real com `X-scope: stage`.
- [x] Abrir chamado oficial com a equipe de suporte a desenvolvedores do Mercado Pago, anexando o `x-request-id` do 403 e o diagnóstico técnico sem expor tokens; protocolo oficial `WCS-45999` recebido.
- [x] Reexecutar somente o teste reversível de pré-aprovação após a credencial do vendedor de teste ser configurada; criação `pending`, cancelamento e TypeScript aprovados, mantendo todos os gates produtivos fechados.

- [x] Validar a credencial produtiva e a conta técnica associada do Mercado Pago em modo somente leitura; perfil HTTP 200, conta `3613759567`, BR/MLB, sem cobrança real.
- [x] Conferir URLs produtivas, planos, webhook, contrato e regras comerciais antes da liberação do checkout real; auditoria somente leitura salva em `docs/preflight-liberacao-2026-08-16.md`, sem executar cobrança produtiva de teste.
- [ ] Liberar o checkout produtivo somente após a validação dos pré-requisitos e confirmação manual final do proprietário, mantendo ativação idempotente e auditável.

- [x] Corrigir e revalidar a discrepância da rota pública do webhook Mercado Pago; após reinício, preview e domínio publicado responderam 401 sem assinatura e 200 com HMAC sintético, sem cobrança.
- [x] Confirmar no painel Mercado Pago a URL produtiva do webhook e validar o endpoint publicado sem cobrança real; HMAC sintético aceito e requisições sem assinatura rejeitadas.

- [x] Pesquisar legislação, jurisprudência e orientações oficiais brasileiras aplicáveis ao contrato de SaaS/antifraude, cobrança recorrente, fidelidade de 12 meses, LGPD, consumidor e marketing.
- [x] Consolidar dossiê jurídico de apoio com riscos, cláusulas e fontes verificáveis, identificando explicitamente o que exige validação de advogado habilitado.
- [x] Não marcar `KT_SHIELD_LEGAL_REVIEW_APPROVED` nem liberar checkout automático sem manifestação formal de profissional jurídico responsável; salvaguarda verificada e mantida.

- [x] Pesquisar canais legítimos de orientação jurídica gratuita ou acessível no Brasil, priorizando Defensoria, universidades, OAB e plataformas com advogado identificável.
- [x] Diferenciar orientação inicial, triagem e parecer/revisão contratual formal; não tratar respostas de IA ou fóruns como aprovação jurídica.
- [x] Preparar roteiro de contato e encaminhamento do dossiê para profissional habilitado, sem enviar credenciais, dados de clientes ou segredos comerciais desnecessários.

- [x] Pesquisar programas pro bono, clínicas empresariais e canais OAB que possam revisar contrato empresarial sem custo e com profissional identificável; nenhum programa verificável com parecer empresarial imediato foi encontrado.
- [x] Verificar se cada opção atende simultaneamente a gratuidade, rapidez, escopo empresarial e prova formal; as opções encontradas não atendem simultaneamente a todos os critérios e triagem não foi considerada aprovação.

- [ ] Confirmar com a advogada indicada disponibilidade, independência, escopo cível empresarial e eventual experiência em LGPD/comércio eletrônico/contratos digitais.
- [x] Verificar a inscrição OAB informada no CNA usando apenas nome e número profissional; a busca por Robsom Ferreira da Silva/OAB 94.791 retornou “Nenhum resultado encontrado”, resultado inconclusivo que exige confirmar número/seccional e não substitui parecer.
- [ ] Encaminhar o dossiê e obter manifestação escrita vinculada à versão dos documentos; não marcar o gate jurídico antes dessa evidência.

- [ ] Registrar a confirmação da advogada de que realizará a análise online e delimitar prazo, escopo e formato do parecer.
- [ ] Solicitar o parecer formal online com identificação profissional, versão dos documentos, conclusão por item e eventuais ajustes obrigatórios.

- [x] Criar versão PDF móvel do dossiê jurídico, com conteúdo condensado, aviso de material para revisão profissional e tamanho adequado para envio pelo WhatsApp.
- [x] Verificar integridade, legibilidade em celular e tamanho do PDF antes da entrega; compilação estrita aprovada, verificação textual aprovada, 63,4 KB.

- [x] Definir e documentar modalidade auxiliar de contratação assistida: pré-cadastro, autorização manual do proprietário, envio de cobrança real e ativação somente após confirmação oficial.
- [x] Implementar ou adaptar a interface para separar solicitação de interesse, aprovação manual, envio de link e confirmação de pagamento, sem ativação automática; CTA atualizado para `ASSISTED ACCESS / OWNER REVIEW`.
- [x] Cobrir o fluxo assistido com testes de contrato e manter o checkout recorrente e a fidelidade bloqueados até a revisão jurídica formal; 106 testes passaram, build e validação visual desktop/mobile aprovados.

- [x] Ampliar o dossiê jurídico para descrever detalhadamente contrato, oferta, fidelidade, cobrança, cancelamento, LGPD, assinatura eletrônica, Mercado Pago, webhook e responsabilidades, sem expor segredos ou lógica proprietária.
- [x] Remover do dossiê a seção “Mensagem sugerida para WhatsApp” e substituir redações condicionais por escopo direto de revisão profissional, mantendo a exigência de identificação e manifestação formal.
- [x] Atualizar o PDF móvel com o dossiê ampliado e validar que os resultados Mercado Pago sejam descritos com precisão: Link sandbox aprovado; pré-aprovação recorrente `pending` criada e cancelada, sem aprovação recorrente confirmada; PDF compilado em 4 páginas e 88,3 KB.

- [x] Inventariar e enumerar as ferramentas do KT-Shield 2026 por finalidade e público; 23 ferramentas documentadas.
- [x] Criar tabelas detalhadas com proposta, função, relação com chargeback, entradas, saídas, integrações, revisão humana, estado e limitações; 23 tabelas verificadas.
- [x] Revisar o dossiê para separar ferramentas implementadas, preparadas e futuras, sem promessas ou exposição de lógica proprietária; verificação de padrões sensíveis aprovada.
- [x] Entregar o dossiê em Markdown e versão legível no celular: `docs/dossie-ferramentas-ktshield-2026.md` e `docs/dossie-ferramentas-ktshield-mobile.md`.

- [x] Implementar o núcleo do piloto da IA antifraude/chargeback concorrente, produzindo análise comparativa e recomendação, sem decisão financeira autônoma; procedimento administrativo não financeiro adicionado.
- [x] Definir governança da competição entre analisadores: sinais, divergência força revisão humana, auditoria e proteção contra decisões financeiras; métricas permanecem para a fase de avaliação.
- [x] Implementar o núcleo inicial da IA de monitoramento de notícias com fontes permitidas, classificação, normalização, fingerprint/deduplicação e tolerância a falha de fonte; curadoria persistente permanece pendente.
- [x] Definir atualização controlada do monitoramento de notícias: artefatos candidatos passam por curadoria administrativa, podem ser arquivados e não alteram regras produtivas automaticamente; monitoramento periódico ainda depende de ativação separada.
- [x] Adicionar testes do piloto para análise determinística, divergência, minimização, classificação de fontes e fallback quando uma fonte externa estiver indisponível; teste live do LLM permanece dependente de chamada autorizada ao provedor.

- [x] Fixar como requisito de produto que as duas IAs produzam análise, evidências, incertezas e atualização de conhecimento, sem aprovar/recusar cobrança, bloquear pessoas ou acusar fraude automaticamente.
- [x] Definir critérios de sucesso do piloto: tempo de resposta, qualidade da explicação, cobertura de sinais, divergência entre analisadores, taxa de revisão e atualização de fontes; sem usar o piloto para decisão financeira automática.

- [x] Manter a segunda IA separada da análise transacional: o núcleo coleta somente fontes públicas e permitidas em busca de novos métodos de fraude, phishing, engenharia social, golpes de pagamento e chargebacks; periodicidade ainda pendente.
- [x] Gerar alertas defensivos com fonte, data, descrição, sinais observáveis e recomendação de revisão, sem prometer previsão nem aplicar mudanças automáticas.

- [x] Redefinir a segunda IA como coletora de inteligência de ameaças, entregando arquivos, alertas e evidências às duas IAs analistas.
- [x] Definir pipeline para transformar artefatos recebidos em indicadores e regras de detecção testáveis, sem executar arquivos suspeitos nem aplicar bloqueios automáticos.
- [x] Exibir o resultado como possível fraude detectada, com fonte, data, evidências, confiança e recomendações defensivas, sem prometer impedimento da fraude.

- [x] Não anunciar no lançamento que o KT-Shield trabalha com três IAs em operação produtiva: as três camadas estão implementadas e testadas no piloto, e a Home as identifica como arquitetura em piloto técnico, sem alegar produção, previsão ou decisão automática.
- [x] Após o piloto verificável, atualizar a descrição comercial para refletir exatamente o que as três camadas fazem e seus limites de apoio analítico; aviso público adicionado à seção Soluções como piloto não financeiro.

- [x] Registrar regras operacionais: pular confirmações repetitivas apenas em tarefas reversíveis e não sensíveis; executar o piloto, corrigir erros e repetir testes.
- [x] Manter como limite obrigatório: não contornar CAPTCHA, autenticação ou controles antifraude; não solicitar nem armazenar senhas/códigos privados; usar alternativas seguras quando uma credencial for necessária.
- [x] Após os critérios técnicos do piloto, implementar as duas camadas analíticas e a coletora no modo não financeiro, sem alterar cobrança, bloqueios ou produção automaticamente; ativação produtiva permanece separada.

- [x] Quando surgir autorização obrigatória, ação irreversível, cobrança, publicação produtiva ou credencial privada, registrar o bloqueio e mudar para outra tarefa segura, sem permanecer parado aguardando.
- [x] Após o piloto das três camadas, pesquisar e avaliar ferramentas adicionais para o KT-Shield, priorizando opções gratuitas, reversíveis, auditáveis e não financeiras; redator de dados, pacote de revisão, frescor de fonte e regra offline implementados e testados.

- [x] Registrar que o dossiê jurídico já encaminhado ao advogado é referência única; ferramentas adicionais não devem solicitá-lo ou reenviá-lo, salvo se surgir uma mudança material de finalidade ou tratamento de dados.

- [x] Pesquisar novas ideias de produtos para a KingsTech após concluir a validação do piloto, priorizando segurança digital, antifraude e custo inicial baixo; pesquisa fundamentada em FTC, FCC, NIST e WEF salva em documentação.
- [x] Criar um calendário inicial de conteúdo com roteiros, formatos, legendas e CTAs para divulgação brasileira; primeiro ativo visual Gold on Black solicitado.
- [x] Preparar fluxo de geração de rascunhos recorrentes sem postagem externa, anúncio pago ou gasto automático; núcleo de estados e transições testado.
- [x] Registrar que conteúdo poderá ser preparado continuamente, mas publicação externa, campanha paga e alterações irreversíveis exigem autorização no momento da ação.

- [x] Quando o agendamento persistente exigir frequência ou presença do proprietário, pausar somente essa linha e continuar imediatamente com pesquisa de produtos, novas ferramentas e materiais de divulgação sem postagem ou gasto automático.
- [x] Registrar o bloqueio atual do agendamento como pendência isolada, sem interromper as demais tarefas do projeto.

- [x] Implementar o MVP do KT-Hygiene Check com checklist determinístico, relatório de maturidade não financeiro e plano de ação, sem coletar credenciais.
- [x] Criar testes do KT-Hygiene Check para pontuação explicável, minimização e ausência de decisões automáticas; suíte total com 122 testes aprovados e 4 opt-in ignorados.

- [x] Registrar janela temporária de execução de 00:12 a 07:00 para preparação técnica, pesquisa, implementação e criação de materiais.
- [x] Manter postagens e envios efetivos em Facebook, Instagram e WhatsApp sujeitos a controle de confirmação, sessão legítima, base de contato e ausência de CAPTCHA bloqueante.
- [x] Não realizar envios em massa, campanha paga, cobrança ou alteração financeira durante a janela sem autorização específica da ação correspondente.

- [x] Sondar novas oportunidades para o próximo produto de segurança da KingsTech, usando fontes públicas e oficiais e priorizando baixo custo e implantação reversível; pesquisa atualizada com CISA, ANPD, FTC, CISA e Verizon e três hipóteses novas documentadas.
- [x] Preparar pacote de divulgação para 17 de agosto de 2026 com materiais aprováveis, sem promessas absolutas, depoimentos inventados ou envio em massa; pacote 02 criado e primeiro post educativo publicado no Instagram conectado.
- [x] Validar quais envios externos são tecnicamente permitidos: Instagram conectado e primeiro post publicado com controle da plataforma; Facebook orgânico e WhatsApp sem conector disponível, sem contornar login, CAPTCHA ou controles antispam.

- [x] Continuar imediatamente o trabalho técnico e editorial até onde a sessão e os serviços permitirem, sem prometer execução ininterrupta fora da sessão; pesquisa, ferramentas e divulgação foram avançadas nesta janela.
- [ ] Se o proprietário definir frequência, configurar rotina periódica controlada com expiração na sexta-feira, limitada a rascunhos e relatórios.

- [x] Implementar e testar o KT-IR Drill com cenários de phishing, ransomware e indisponibilidade, mantendo o fluxo educativo, auditável e sem ações externas automáticas.

- [x] Até amanhã às 07:00, concluir as ferramentas seguras priorizadas do KT-Shield e validar testes/build; 134 testes aprovados, TypeScript e build aprovados.
- [x] Pesquisar lacunas atuais de segurança digital e ordenar oportunidades por necessidade, custo, aderência, risco regulatório e potencial comercial, sem prometer lucro; análise documentada com hipóteses KT-Ready, KT-Exposure Brief e módulos associados.
- [x] Iniciar a base técnica do próximo produto KingsTech com escopo reversível, dados minimizados e sem integrações externas obrigatórias; KT-Exposure Brief e três módulos KT-Ready implementados e testados.
- [x] Preparar e validar o pacote de divulgação após os blocos técnicos, mantendo publicações e envios sujeitos às regras legítimas das plataformas; pacote 02 pronto e primeiro post Instagram publicado.

- [x] Implementar e testar o KT-Recovery Readiness com checklist de ativos críticos, backups, restauração, continuidade e responsáveis, sem coletar conteúdo de backup ou credenciais.

- [x] Implementar e testar o KT-Access Review com inventário manual de MFA, privilégios e revisão, sem conectar contas externas ou alterar permissões automaticamente.

- [x] Iniciar o próximo produto com o KT-Exposure Brief, correlacionando inventário informado a sinais públicos HTTPS/KEV sem varredura intrusiva, exploração ou alteração de sistemas; testes e build aprovados.

- [x] Implementar o MVP do KT-Phish Desk para triagem segura de mensagens em texto, sem abrir anexos, acessar links ou confirmar fraude automaticamente.
- [x] Testar o KT-Phish Desk contra dados sensíveis, instruções perigosas e linguagem de certeza indevida; 137 testes aprovados, TypeScript e build aprovados.

- [x] Implementar e testar o MVP do KT-Phish Desk para triagem segura de mensagens em texto, sem abrir anexos, acessar links ou confirmar fraude automaticamente.

- [x] Criar o pacote editorial 03 com peças educativas sobre KT-Ready, KT-Exposure Brief e KT-Phish Desk, mantendo tudo em rascunho e sem promessas indevidas.

- [x] Preparar FAQ comercial preliminar para revisão, sem efeito contratual e sem marcar como definitivos preços, PAC, política ou condições promocionais.

- [x] Solicitar e reservar novo ativo visual vertical KT-Ready em identidade Gold on Black, sem promessas indevidas e sem publicação automática.

- [x] Atualizar a sondagem de oportunidades com CISA, Kaspersky Securelist e Mastercard, registrando KT-Trust Install, KT-SaaS Baseline, KT-Continuity Drill e KT-Ready Scorecard como hipóteses defensivas.

- [x] Implementar o MVP do KT-Trust Install como checklist educativo de origem, permissões e autenticidade aparente, sem instalar software, abrir links ou acessar contas externas.
- [x] Testar o KT-Trust Install contra credenciais, URLs, anexos e linguagem de certeza indevida; 140 testes aprovados, TypeScript e build aprovados.

- [x] Implementar o MVP do KT-SaaS Baseline como checklist manual de MFA, logging, compartilhamento, contas órfãs e responsáveis, sem conectar contas externas.
- [x] Testar o KT-SaaS Baseline contra credenciais, configurações executáveis e promessas de conformidade ou certificação; 143 testes aprovados, TypeScript e build aprovados.

- [x] Implementar o MVP do KT-Continuity Drill para exercícios guiados de continuidade e indisponibilidade, sem executar ações em sistemas externos.
- [x] Testar o KT-Continuity Drill para cenários, responsáveis, evidências e ausência de alterações automáticas; 146 testes aprovados, TypeScript e build aprovados.

- [x] Implementar o MVP do KT-Ready Scorecard como questionário educativo de prontidão, sem coletar credenciais, dados de cartão ou conteúdo de backup.
- [x] Testar o KT-Ready Scorecard para pontuação explicável, plano de ação e ausência de certificação ou decisão financeira; 149 testes aprovados, TypeScript e build aprovados.

- [x] Consolidar um ranking comparativo das próximas oportunidades de produto por necessidade observada, custo de MVP, diferenciação, risco regulatório e potencial comercial, sem prometer lucro; ranking salvo em `docs/ranking-proximos-produtos-kings-tech-2026.md`.

- [x] Registrar e aplicar a decisão comercial confirmada: PAC = Plano de Ação Comercial; Standard R$ 149,99; Professional R$ 199,99; Advantage R$ 249,99; promoção de R$ 50,00 no primeiro mês para os 100 primeiros aprovados e desconto único de R$ 49,99 na primeira mensalidade a partir do 101º; fidelidade proposta de 12 meses e Teste de Stress de 2 horas, ambos sujeitos à revisão jurídica.

- [x] Revisar explicitamente todas as entradas do FAQ com a frente comercial e registrar confirmação item a item, incluindo Secure Showcase, taxas adicionais, canais e limites de promessa; registro salvo em `docs/commercial-review-queue.md`.
- [x] Finalizar documento versionado do PAC v1.0 com objetivos, etapas, métricas, canais, responsáveis e uso comercial, substituindo o rascunho preliminar em `docs/pac-operational-draft.md`.
- [x] Após finalizar o PAC, atualizar de forma consistente a Home e os documentos que o referenciam, incluindo o arquivo de PAC operacional e a fila de revisão comercial.

- [x] Abrir chamado oficial com a equipe de suporte a desenvolvedores do Mercado Pago, anexando o `x-request-id` e o diagnóstico técnico sem expor tokens; protocolo oficial `WCS-45999` recebido, sem liberar checkout produtivo.

- [x] Validar uma pré-aprovação sandbox `pending` usando o `APP_USR` da seção de credenciais de teste, sem `TEST-` e sem `X-scope: stage`, com cancelamento imediato e sem cobrança produtiva; ticket `WCS-45999` registrado; validação concluída após preflight `HTTP 404`, com criação `pending` e cancelamento automático, sem cobrança.

- [x] Executar uma única validação sandbox controlada quando a checagem HTTPS ao provedor estiver disponível, usando `APP_USR` de teste, sem `TEST-` e sem `X-scope: stage`, com cancelamento automático e sem produção; preflight respondeu `HTTP 404` e o teste live passou, criando e cancelando uma pré-aprovação `pending` sem cobrança.

- [x] Manter a validação sandbox do Mercado Pago adiada após `HTTP 000`/timeout SSL; o adiamento foi registrado e, posteriormente, uma tentativa única foi realizada quando o preflight voltou a responder.

- [x] Salvar checkpoint do estado atual após o adiamento deliberado da validação sandbox, sem executar novas tarefas ou chamadas externas; checkpoint registrado antes da nova autorização.

- [x] Executar a validação sandbox autorizada nesta etapa somente se o preflight HTTPS responder, usando `APP_USR` de teste sem `TEST-`/`X-scope: stage`, com cancelamento automático e sem cobrança produtiva; teste passou com pré-aprovação `pending` criada e cancelada automaticamente.

- [x] Validar handlers de webhook e idempotência do Mercado Pago em modo offline/sandbox, sem cobrança produtiva, sem dados reais e sem liberar checkout automático; 9 testes do handler aprovados, incluindo assinatura, replay protection, gates read-only, correlação e rejeição de assinatura inválida.

- [x] Consolidar o pacote final para parecer jurídico formal, com contrato, política de privacidade, oferta comercial, fidelidade, cancelamento, LGPD, cobrança, webhook, Secure Showcase e limites do produto; a entrega e a manifestação escrita permanecem em itens separados.

- [x] Validar o pacote jurídico final quanto à presença das seções obrigatórias e à ausência de segredos, dados de cartão e declaração indevida de aprovação; entrega a profissional habilitada permanece pendente.

- [x] Verificar em fonte pública oficial da OAB a inscrição informada de Robsom Ferreira da Silva, OAB 94.791; o CNA exibiu “Nenhum resultado encontrado”, resultado inconclusivo que exige confirmar número/seccional, sem substituir parecer jurídico.

- [x] Verificar em fonte pública oficial da OAB a inscrição informada de Leonardo Samuel Assis Santana, OAB 200.517; resultado público confirmado como ADVOGADO, inscrição 200517, UF MG; parecer jurídico formal permanece pendente.

- [x] Verificar em fonte pública oficial da OAB a inscrição de Leonardo Samuel Assis Santana, OAB 200.517; o CNA exibiu tipo ADVOGADO, inscrição 200517 e UF MG. A verificação não substitui confirmação de disponibilidade nem parecer jurídico formal.

- [x] Verificar novamente o estado público de `techsec.manus.space` por HTTPS/HTTP, comparar com o domínio ativo e registrar o resultado sem migrar ou alterar DNS; HTTPS retornou 404 e HTTP redirecionou para HTTPS, sem aplicação associada.

- [x] Registrar a janela operacional solicitada até 22h30 de Brasília, limitada à sessão ativa e a tarefas reversíveis, não financeiras e não externas; não ativar agendamento persistente sem frequência e expiração definidas; registro incluído no mapa de gates.

- [ ] Entregar o pacote final de revisão jurídica a profissional habilitado e obter manifestação escrita vinculada à versão dos documentos.
- [ ] Migrar o domínio somente se `techsec.manus.space` aparecer provisionado no painel, preservando o domínio ativo durante a transição.

- [ ] Atualizar as referências do domínio ativo somente depois que `techsec.manus.space` for provisionado e confirmado no painel, preservando links antigos durante a transição.

- [x] Consolidar uma auditoria somente leitura de pré-liberação com URL produtiva, planos, webhook, contrato, regras comerciais, status jurídico e status de provedor, sem executar cobrança; relatório salvo em `docs/preflight-liberacao-2026-08-16.md`.

- [x] Corrigir e documentar a divergência histórica entre R$ 149,90 em um registro antigo do provedor e o preço comercial confirmado de R$ 149,99, sem alterar evidências históricas nem configurar cobrança; auditoria salva em `docs/auditoria-consistencia-precos-2026-08-16.md`.

- [x] Gerar apresentação executiva em português sobre as 23 ferramentas e as 3 camadas de IA do KT-Shield 2026, com limites do piloto e gates externos explícitos; deck de 10 slides apresentado em `manus-slides://AkhHUuq2JbZ9T0GPODPIpi`.

- [x] Verificar a sessão do desktop de casa: a sessão autenticada prefixo 2017 não ficou acessível nesta tarefa; a limitação foi registrada e comunicada, sem alegar acesso ao dispositivo nem executar ações de câmera ou publicação.

- [x] Corrigir e consolidar o checklist jurídico-operacional anexado, incluindo cláusulas, cobrança, evidências, LGPD, integrações, testes, comunicação, inadimplência, score de risco e checklist de homologação; versão revisada salva em `docs/checklist-juridico-operacional-ktshield-2026-revisado.md`.

- [x] Consolidar a papelada jurídico-operacional genérica para revisão por advogado habilitado, sem nome/OAB pré-definidos e sem fabricar aceite, disponibilidade ou parecer; arquivo salvo em `docs/papelada-juridico-operacional-generica-ktshield-2026.md`.

- [x] Reescrever a papelada com os fatos reais confirmados do KT-Shield 2026 e usar (ADV) somente nos campos de credenciais, aceite, conclusão, ressalvas e assinatura profissional; relatório central salvo em `docs/relatorio-central-validacao-ktshield-2026.md`.

- [x] Produzir relatório central e detalhado de validação do KT-Shield 2026, cobrindo arquitetura, ferramentas, IAs, comercial, pagamentos, segurança, LGPD, evidências, testes, integrações, governança, gates e campos (ADV); relatório validado estruturalmente com 19 seções, 23 ferramentas e 96 marcações (ADV).

- [ ] Regenerar o Reel do KT-Shield 2026 sem telefone, WhatsApp, e-mail, URL ou qualquer contato não autorizado inserido visualmente.

- [ ] Preparar pacote de roteiros e prompts para geração dos Reels do KT-Shield 2026 em ferramenta aprovada, sem contatos não autorizados e sem publicação automática.

- [x] Criar uma peça vertical segura do KT-Shield 2026 sem telefone, e-mail, URL ou contato não autorizado, usando uma rota leve que não dependa da GPU do desktop; arquivo `/home/ubuntu/ktshield-reel-safe-text.mp4`, 1080x1920, H.264, 8 segundos.

- [ ] Refazer o Reel oficial com padrão premium de excelência KingStack/KingsTech, descartando o fallback técnico e mantendo direção Gold on Black, movimento refinado e zero contatos não autorizados.

- [x] Gerar documento final de análise e manifestação jurídica do KT-Shield 2026, preenchido com fatos confirmados e campos (ADV) para credenciais, conclusão, ressalvas, aceite e assinatura; arquivo `docs/documento-final-analise-manifestacao-juridica-ktshield-2026.md`, com 22 seções, 75 marcações (ADV), 4 referências oficiais e nenhuma aprovação pré-preenchida.

- [x] Consolidar a cópia do Contrato de Adesão e dos Termos de Uso do KT-Shield 2026 em documento único, identificado como versão para revisão jurídica e sem ativar cobrança ou checkout; arquivo `docs/copia-contrato-e-termos-de-uso-ktshield-2026.md`, com 25 seções, 4 referências oficiais e 15 campos (ADV).

- [x] Executar ciclo inicial de otimizações do KT-Shield 2026: auditoria com 147 testes aprovados e build concluído, code splitting React/tRPC/UI, validação visual da homepage, registro de otimização e estratégia documentada para o Marketplace de Criadores; gates externos permanecem separados.

- [x] Reduzir o bundle inicial do frontend com code splitting seguro para dependências pesadas, mantendo testes e comportamento existentes; chunks React, tRPC e UI separados, 147 testes aprovados, build concluído e homepage validada visualmente; permanece recomendação futura de lazy loading para reduzir o chunk específico da aplicação.

- [x] Habilitar o conector Instagram Creator Marketplace com autorização do proprietário e verificar suas ferramentas, sem enviar convites, publicar conteúdo ou fechar parcerias; ferramentas listadas, mas a consulta retornou nenhuma Página Meta vinculada.

- [ ] Pesquisar criadores alinhados ao KT-Shield, montar shortlist com critérios de valor e preparar convites; envio somente após revisão do lote, sem compromisso comercial automático.

- [x] Avaliar preliminarmente parcerias B2B com empresas globais americanas de segurança, pagamentos, cloud, identidade e e-commerce; teses, complementaridade, riscos e abordagem registrados em `docs/parcerias-globais-ktshield-2026.md`, sem contato automático.

- [x] Preparar one-pager técnico-comercial do KT-Shield 2026 para abordagens exploratórias com parceiros globais, sem alegar certificações, parcerias existentes ou enviar contatos automaticamente; arquivo `docs/one-pager-parcerias-globais-ktshield-2026.md`.

- [x] Pesquisar preliminarmente empresas japonesas e chinesas de segurança, cloud, pagamentos, identidade, e-commerce e fintech; fontes primárias, aderência, riscos e teses registrados em `docs/parcerias-globais-ktshield-2026.md`, sem contato automático.

- [x] Criar adendo do one-pager para parcerias no Japão e na China, com shortlist, tese de valor, perguntas de diligência e roteiro de abordagem sem compromisso; incorporado ao dossiê global e ao documento `docs/pesquisa-global-parcerias-ktshield-2026.md`.

- [x] Consolidar empresas americanas, japonesas e chinesas em uma pesquisa global única, comparando aderência, canais, integração, riscos e próximos passos; arquivo `docs/pesquisa-global-parcerias-ktshield-2026.md` com 10 empresas/ecossistemas e 12 referências oficiais.

- [x] Preparar fichas técnicas exploratórias para Shopify/AWS e Alibaba/Tencent, sem contato automático, sem segredos e sem compromisso financeiro; arquivo `docs/fichas-tecnicas-parceiros-prioritarios-ktshield-2026.md`.

- [x] Transformar a pesquisa global em plano concreto de monetização, com ofertas acessíveis, canais de aquisição, hipótese de receita, custos e gates de autorização; arquivo `docs/plano-concreto-monetizacao-ktshield-2026.md`.

- [x] Ampliar a pesquisa por formas de monetização do KT-Shield, comparando receita recorrente, serviços assistidos, relatórios, treinamento, vitrine e parcerias sem ativação automática; plano atualizado com fontes oficiais e critérios de lançamento.
- [x] Implementar calculadora de ROI interativa na Home com fórmula transparente, entradas editáveis, aviso de estimativa e testes automatizados; `shared/roi.ts`, `shared/roi.test.ts`, navegação e validação desktop/mobile concluídas.

- [x] Avaliar proposta de captação de US$100.000 por 10% do KT-Shield 2026, incluindo valuation implícito, perfis de parceiros, alternativas à cessão direta e proposta não vinculante; arquivo `docs/analise-captacao-parceria-ktshield-2026.md`.

- [x] Preparar roteiro de pitch deck para investidores e aceleradoras, plano de primeiros pilotos sem capital externo e proposta não vinculante de parceria com até 10% condicionado a marcos; arquivo `docs/pitch-pilotos-parceria-ktshield-2026.md`.

- [x] Avaliar caminhos de caixa ou benefícios de até US$1.000 para o KT-Shield sem ultrapassar o teto absoluto de 10% de participação e sem executar transações; análise atualizada com piloto, relatório, oficina e créditos de infraestrutura.

- [x] Auditar pendências para operação comercial assistida, montar orçamento mínimo de R$1.000 e preparar primeira oferta geradora de caixa sem promessa de receita garantida; arquivo `docs/plano-finalizacao-orcamento-1000-ktshield-2026.md`.

- [x] Separar no plano financeiro qualquer reserva de recuperação pessoal do capital de operação do KT-Shield, sem tratar receita futura como garantida; incluído no plano de finalização com recomendação de pausa e recuperação.

- [x] Criar peça visual profissional KingsTech/KT-Shield 2026 inspirada no conteúdo do e-mail exibido, com Gold on Black e símbolos da marca, sem copiar a identidade visual da Cloudflare; arquivo `/home/ubuntu/kingstech-ktshield-cloud-partnership-visual.png`.

- [x] Gerar nova peça visual Gold on Black com símbolos KingsTech; a variação “Shield2026T” foi substituída pela grafia oficial “KT-Shield 2026” no arquivo final.

- [x] Regenerar a peça visual com a grafia oficial exata “KT-Shield 2026”, substituindo qualquer variação anterior; arquivo `/home/ubuntu/kingstech-ktshield-2026-final.png`.

- [x] Corrigir a peça visual para usar os símbolos oficiais reais do site KingsTech e do KT-Shield 2026, substituindo os elementos genéricos da versão anterior; arquivo `/home/ubuntu/kingstech-ktshield-official-symbols-corrected.png`.

- [x] Criar arte institucional com a mensagem de agradecimento em inglês dentro da imagem, usando os logos oficiais KingsTech e KT-Shield 2026, sem copiar a identidade Cloudflare; arquivo `/home/ubuntu/kingstech-cloudflare-thank-you-card.png`.
