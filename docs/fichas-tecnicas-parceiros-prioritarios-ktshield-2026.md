# Fichas técnicas exploratórias — parceiros prioritários do KT-Shield 2026

**Status:** material interno para revisão. Não é candidatura, contato, proposta vinculante, certificação, parceria ou autorização de integração. Nenhum envio externo está autorizado por este documento.

## 1. Ficha Shopify — app ou serviço de segurança para lojistas

### Hipótese

Avaliar se o KT-Shield pode ser apresentado como app ou serviço de apoio à análise de risco para operações de comércio eletrônico, começando por um piloto não financeiro. O escopo inicial não deve bloquear pedidos, classificar pessoas como criminosas ou tomar decisões automáticas de aprovação/recusa.

### Escopo técnico possível

A integração exploratória poderia receber somente sinais mínimos e autorizados, produzir eventos de análise e devolver evidências agregadas para revisão humana. O primeiro protótipo deve evitar dados pessoais reais sempre que possível, não armazenar tokens em código, separar teste e produção, registrar auditoria e aplicar permissões mínimas.

### Requisitos a preparar

| Área | Preparação interna necessária |
|---|---|
| Utilidade | Caso de uso claro para lojistas, fluxo demonstrável e métricas reais, sem depoimentos fabricados |
| Segurança | Arquitetura, gestão de segredos, criptografia, RBAC, logs, resposta a vulnerabilidades e separação de ambientes |
| Privacidade | Inventário de dados, finalidade, base legal, retenção, eliminação/anonymização e atendimento a direitos |
| Suporte | Canal de suporte, status operacional e plano de resposta; não prometer atendimento 24/7 sem capacidade real |
| Plataforma | Plano de versões de API, limites de uso, escopos mínimos e estratégia de migração |
| Legal | Termos, política de privacidade, DPA quando aplicável e revisão jurídica antes de qualquer submissão |

### Gate de decisão

Não submeter app, não solicitar acesso a dados protegidos e não aceitar programa de certificação sem revisão jurídica, confirmação do proprietário, capacidade operacional e orçamento explicitamente aprovado. A prioridade é preparar uma demonstração isolada, não publicar ou vender.

## 2. Ficha AWS — Security Partner ou AWS Marketplace

### Hipótese

Avaliar uma futura distribuição como SaaS ou integração de segurança no ecossistema AWS. O Marketplace pode oferecer mecanismos de descoberta, teste, contratação e faturamento, mas isso não deve ser ativado no KT-Shield enquanto a política do projeto exigir contratação assistida e ausência de cobrança autônoma.

### Escopo técnico possível

Preparar uma arquitetura de referência com componentes substituíveis, dados sintéticos, telemetria agregada, logs de auditoria e encerramento simples. A ficha deve explicar que o produto está em piloto, possui revisão humana e não promete eliminação de fraude ou chargeback.

### Requisitos a preparar

| Área | Preparação interna necessária |
|---|---|
| Produto | Definir se a entrega seria SaaS, contêiner, AMI ou outro formato; documentar dependências e limites |
| Segurança | Threat model, IAM mínimo, criptografia, rotação de segredos, backup e resposta a incidentes |
| Operação | SLO experimental, observabilidade, suporte, recuperação, custo estimado e processo de desligamento |
| Comercial | Modelo de preço, teste gratuito e contratação assistida, sempre separados da cobrança automática |
| Governança | Matriz de responsabilidades, residência de dados, subprocessadores e aprovação de alterações |
| Financeiro | Qualquer medição, faturamento, cobrança, repasse ou marketplace checkout exige gate financeiro e autorização do proprietário |

### Gate de decisão

A KingsTech pode estudar a documentação e montar uma arquitetura sem publicar oferta. Registro de vendedor, publicação, cobrança, teste comercial com clientes reais ou habilitação de repasse ficam bloqueados até parecer jurídico, aprovação do proprietário e validação das condições de custo zero ou orçamento expressamente autorizado.

## 3. Ficha Alibaba Cloud — Technology Partner

### Hipótese

Avaliar integração e distribuição na Ásia por meio do programa de Technology Partner, inicialmente com ambiente separado e dados sintéticos. A fonte oficial descreve revisão técnica, possível migração, integração, publicação no Marketplace, plano de go-to-market e co-sell; esses são caminhos potenciais, não etapas já autorizadas.

### Diligência específica

Antes de qualquer aplicação, mapear jurisdição, residência e transferência de dados, suboperadores, suporte, idioma, contratos, custos de infraestrutura, requisitos de conta empresarial, certificações, sanções aplicáveis, segregação de ambientes e compatibilidade com LGPD. O piloto deve permitir encerramento sem dependência irreversível.

### Gate de decisão

Nenhuma conta empresarial, migração, publicação, co-sell ou contratação deve ser iniciada automaticamente. A etapa segura é montar um diagrama de alto nível e uma lista de perguntas para o canal oficial, sem enviar dados pessoais, credenciais ou segredos.

## 4. Ficha Tencent Cloud — Partner Network

### Hipótese

Investigar uma parceria técnica ou de distribuição com a rede de parceiros da Tencent Cloud, especialmente para cloud, treinamento, certificação, pré-venda, pós-venda e co-marketing. “Apply Now” ou a existência de uma rede não comprova elegibilidade, aceite ou interesse no KT-Shield.

### Diligência específica

Confirmar requisitos de certificação, suporte, localização de dados, jurisdição, subprocessadores, termos de marketing, integração técnica, SLA, custos, idioma, canal de saída e responsabilidades por incidentes. O desenho inicial deve ser não financeiro e não produtivo.

### Gate de decisão

Não enviar aplicação, não aceitar termos, não conceder acesso e não iniciar co-marketing sem seleção expressa da empresa-alvo, revisão jurídica, aprovação do proprietário e confirmação de que a iniciativa não cria custo nem compromisso comercial.

## Perguntas comuns para eventual canal oficial

A KingsTech deverá perguntar qual programa é adequado para uma empresa brasileira em piloto técnico, quais requisitos são obrigatórios, quais dados seriam necessários, onde seriam processados, quais custos surgem antes da venda, se há ambiente de avaliação sem cobrança, quais responsabilidades existem em incidente, como ocorre a saída e se o programa exige exclusividade, certificação ou atendimento contínuo.

## Mensagem exploratória aprovada para revisão interna

> A KingsTech Technology & Security está estruturando o KT-Shield 2026, uma plataforma brasileira de apoio à análise e gestão de risco em operações digitais. Estamos avaliando, sem compromisso, se existe um canal adequado para integração técnica, distribuição ou piloto não financeiro. O produto está em contratação assistida, utiliza revisão humana e não realiza decisões financeiras autônomas nem bloqueios automáticos de pessoas. Gostaríamos de conhecer requisitos de elegibilidade, segurança, privacidade, dados, suporte e custo para uma eventual avaliação técnica. Não estamos afirmando parceria, certificação ou integração existente.

## Controle de envio

O proprietário deverá selecionar o alvo, o representante, o canal, a versão da mensagem e os anexos permitidos. Qualquer envio, inscrição, NDA, integração, acesso a dados, publicação em marketplace, co-venda, pagamento ou ativação financeira é uma etapa separada e permanece pendente de autorização específica.
