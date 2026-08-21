# Dossiê de ferramentas do KT‑Shield 2026

> **Documento de apresentação funcional.** Este dossiê descreve o que cada ferramenta propõe, para que serve, como participa da operação, sua relação com chargeback, dependências, estado e limites. Ele não expõe código proprietário, pesos internos, regras secretas, tokens ou credenciais. Também não transforma sinais de risco em acusações, condenações ou decisões policiais.

**Empresa:** KingsTech Technology & Security  
**Produto:** KT‑Shield 2026  
**CNPJ informado:** 67.122.880/0001‑40  
**Versão:** 1.0 — 16 de agosto de 2026  

## 1. Como interpretar o estado de cada ferramenta

| Estado | Significado |
|---|---|
| **Implementada e testada** | Existe no projeto e possui cobertura técnica ou validação compatível com o escopo descrito. |
| **Preparada para ativação** | A estrutura técnica existe, mas depende de credenciais, autorização do provedor, configuração produtiva ou aprovação formal. |
| **Contratação assistida** | O cliente manifesta interesse e o proprietário autoriza manualmente o envio da cobrança; não há ativação automática sem confirmação. |
| **Planejada** | A capacidade foi definida como expansão, mas ainda requer desenvolvimento, integração, validação e revisão própria. |
| **Bloqueada por gate** | O código preserva a capacidade, porém impede a operação até que uma condição jurídica, financeira, técnica ou administrativa seja atendida. |

## 2. Resumo geral das ferramentas

| Nº | Ferramenta | Finalidade principal | Chargeback? | Estado atual |
|---:|---|---|:---:|---|
| 1 | Contexto de risco transacional | Reunir sinais permitidos para apoiar a análise de uma operação | Indiretamente | Implementada/preparada |
| 2 | Detecção de anomalias | Identificar divergências e comportamentos fora do padrão | Sim, como prevenção | Implementada como apoio |
| 3 | Alerta e classificação de risco | Priorizar transações para revisão humana | Sim | Implementada como apoio |
| 4 | Verificação de pagamento | Confirmar o estado oficial de um pagamento | Diretamente | Implementada/preparada |
| 5 | Gestão de chargeback | Registrar, correlacionar e organizar evidências de disputa | Sim, diretamente | Preparada |
| 6 | Assinaturas recorrentes | Controlar adesões e ciclos mensais | Indiretamente | Preparada e bloqueada |
| 7 | Webhook seguro | Receber eventos assinados do provedor | Sim | Implementada e testada |
| 8 | Deduplicação e idempotência | Impedir processamento duplo de eventos | Sim | Implementada e testada |
| 9 | Promoção de lançamento | Controlar as 100 primeiras adesões e descontos posteriores | Não diretamente | Implementada, cobrança bloqueada |
| 10 | Teste de Stress | Oferecer diagnóstico gratuito por duas horas | Não | Implementada e testada |
| 11 | Contratação assistida | Permitir autorização manual antes da cobrança | Não diretamente | Implementada e publicada |
| 12 | Integração Mercado Livre | Conectar operações autorizadas de marketplace | Indiretamente | Preparada, OAuth pendente |
| 13 | Integração Meta/WhatsApp | Receber eventos e apoiar atendimento autorizado | Indiretamente | Preparada, ativação pendente |
| 14 | Cadastro e aceite | Registrar contratante, versão e consentimentos | Não | Implementada/preparada |
| 15 | Identidade e KYC | Confirmar identidade para finalidade contratual específica | Indiretamente | Planejada/condicionada |
| 16 | Cooperação institucional | Encaminhar alerta oficial às autoridades por canal autorizado | Não é ferramenta de chargeback | Planejada e separada |
| 17 | KingsTech Control | Administrar integrações, pedidos, gates e auditoria | Indiretamente | Estrutura administrativa preparada |
| 18 | Secure Showcase | Divulgar produtos autorizados de clientes | Não | Implementada como módulo |
| 19 | Privacidade e consentimentos | Controlar finalidades, autorizações e direitos | Não | Implementada como requisito |
| 20 | Auditoria e segurança | Preservar rastreabilidade, segredos e acessos | Apoia todos os fluxos | Implementada/testada |
| 21 | KT‑Shield Lite | Oferecer acesso móvel opcional ao cliente | Não diretamente | Planejada |
| 22 | KingsTech Control móvel | Oferecer gestão privada pelo celular do proprietário | Indiretamente | Planejada/demonstrativa |

## 3. Ferramentas de risco e prevenção

### 1. Contexto de risco transacional

| Campo | Descrição |
|---|---|
| **O que propõe** | Transformar dados permitidos da operação em um contexto organizado para decisão do comerciante. |
| **Para que serve** | Ajudar a entender se uma transação merece aprovação direta, verificação adicional ou revisão manual. |
| **Como funciona** | Reúne sinais como valor, frequência, histórico autorizado, dados da operação, resposta do provedor e divergências observáveis. |
| **Relação com chargeback** | Ajuda a identificar operações que merecem atenção antes da confirmação e a organizar evidências depois de uma disputa. |
| **Resultado** | Contexto e alerta de risco, não sentença de fraude. |
| **Revisão humana** | Recomendável e obrigatória para decisões sensíveis ou irreversíveis. |
| **Limite** | Não prova má-fé, não identifica caráter e não substitui o provedor de pagamento ou a autoridade pública. |
| **Estado** | Implementada/preparada, com processamento produtivo sujeito aos gates. |

### 2. Detecção de anomalias

| Campo | Descrição |
|---|---|
| **O que propõe** | Encontrar divergências em relação ao padrão esperado de uma operação ou conjunto de operações. |
| **Para que serve** | Priorizar verificações quando valor, frequência, dispositivo, endereço ou comportamento destoarem do histórico permitido. |
| **Relação com chargeback** | Pode reduzir exposição antes da autorização e apoiar a preparação de evidências após uma contestação. |
| **Saída** | Sinal de anomalia com explicação operacional suficiente para revisão. |
| **Revisão humana** | Sim, especialmente quando o alerta pode causar recusa ou suspensão. |
| **Limite** | Uma anomalia também pode representar cliente legítimo, viagem, compra empresarial ou mudança normal de comportamento. |
| **Estado** | Implementada como capacidade de apoio; a lógica proprietária detalhada não é pública. |

### 3. Alerta e classificação de risco

| Campo | Descrição |
|---|---|
| **O que propõe** | Organizar operações por prioridade de análise, sem afirmar que uma pessoa é criminosa ou fraudadora. |
| **Para que serve** | Permitir que a equipe veja primeiro os casos que exigem confirmação, documentação ou contato adicional. |
| **Relação com chargeback** | Pode sinalizar exposição potencial a contestação, mas não substitui a análise do caso concreto. |
| **Saída** | Nível ou categoria de risco, acompanhada dos sinais relevantes e da opção de revisão. |
| **Limite jurídico** | Não deve produzir score de caráter, lista negra, classificação racial, acusação pública ou bloqueio definitivo por uma única ocorrência. |
| **Estado** | Implementada como apoio, com ativação operacional condicionada à governança e à revisão jurídica. |

## 4. Ferramentas de pagamentos e chargeback

### 4. Verificação de pagamento

| Campo | Descrição |
|---|---|
| **O que propõe** | Usar o provedor oficial como fonte de verdade para o estado da operação. |
| **Para que serve** | Distinguir pagamento pendente, aprovado, recusado, cancelado, estornado e em disputa. |
| **Relação com chargeback** | Permite reconhecer que uma transação entrou em disputa ou teve alteração posterior de status. |
| **Como funciona** | Consulta o recurso oficial e correlaciona seu identificador com a intenção registrada na KingsTech. |
| **Ativação** | O acesso não deve ser liberado apenas por mensagem do cliente ou captura de tela. |
| **Limite** | O provedor decide o status financeiro; o KT‑Shield organiza e reage ao evento autorizado. |
| **Estado** | Implementada/preparada para Mercado Pago, com produção condicionada aos gates. |

### 5. Gestão de chargeback

| Campo | Descrição |
|---|---|
| **O que propõe** | Registrar a disputa, relacioná-la à operação e reunir evidências para a resposta do comerciante. |
| **Para que serve** | Reduzir desorganização após uma contestação e preservar dados úteis sobre autorização, entrega, aceite e comunicação. |
| **Relação com chargeback** | É a ferramenta diretamente dedicada ao chargeback. |
| **Evidências possíveis** | Identificador do pagamento, evento do provedor, versão aceita, data/hora, comprovantes operacionais, comunicações autorizadas e confirmação de entrega quando aplicável. |
| **Revisão humana** | Sim. A resposta ao chargeback deve ser revisada pelo comerciante. |
| **Limite** | Não garante vitória na disputa, não prova que o comprador agiu de má-fé e não deve expor o comprador publicamente. |
| **Estado** | Estrutura preparada; a resposta produtiva depende dos eventos e regras do provedor. |

### 6. Assinaturas recorrentes

| Campo | Descrição |
|---|---|
| **O que propõe** | Gerenciar uma adesão mensal e seus ciclos de cobrança depois de contratação válida. |
| **Para que serve** | Controlar plano, periodicidade, estado, cancelamento, estorno e correspondência entre adesão e provedor. |
| **Relação com chargeback** | Ajuda a localizar o ciclo contestado e a interromper novas tentativas conforme a regra aprovada. |
| **Teste realizado** | Pré‑aprovação sandbox criada como `pending` com token próprio do vendedor de teste e depois cancelada sem cobrança. |
| **O que não foi provado** | A aprovação `approved` de uma assinatura recorrente não foi confirmada nesse teste. |
| **Estado** | Preparada e bloqueada para produção até validação completa e gates jurídicos/financeiros. |

### 7. Webhook seguro

| Campo | Descrição |
|---|---|
| **O que propõe** | Receber notificações do provedor de forma autenticada. |
| **Para que serve** | Atualizar o estado de pagamentos, assinaturas, cancelamentos, estornos e disputas. |
| **Proteções** | HTTPS, assinatura HMAC, rejeição sem assinatura, proteção contra replay, deduplicação e logs sem segredos. |
| **Relação com chargeback** | Recebe ou apoia a atualização de eventos de disputa e mudanças de estado. |
| **Teste** | Requisição sem assinatura rejeitada; prova sintética com HMAC aceita; nenhum evento financeiro real foi criado pelo teste. |
| **Estado** | Implementada e testada no domínio publicado. |

### 8. Deduplicação e idempotência

| Campo | Descrição |
|---|---|
| **O que propõe** | Garantir que o mesmo evento não crie duas ativações, duas vagas promocionais ou dois registros financeiros. |
| **Para que serve** | Evitar efeitos duplicados quando o provedor reenvia uma notificação ou quando há repetição de requisição. |
| **Relação com chargeback** | Evita duplicar estornos, bloqueios, alertas ou registros de uma disputa. |
| **Estado** | Implementada e coberta por testes. |
| **Limite** | Não corrige um evento errado do provedor; apenas evita processamento repetido do mesmo evento. |

### 9. Controle da promoção de lançamento

| Campo | Descrição |
|---|---|
| **O que propõe** | Controlar as 100 primeiras adesões com primeiro ciclo de R$ 50,00 e o desconto posterior de R$ 49,99. |
| **Para que serve** | Impedir contagem por visita, cadastro, link gerado ou tentativa recusada. |
| **Relação com chargeback** | Uma adesão contestada não deve ser tratada como pagamento aprovado definitivo para contagem da campanha. |
| **Regra técnica** | A reserva deve depender de pagamento oficial aprovado, vínculo único e processamento idempotente. |
| **Estado** | Interface e regras preparadas; cobrança promocional automática permanece bloqueada. |
| **Limite** | Texto comercial, fidelidade e consequências precisam de revisão jurídica. |

## 5. Ferramentas de contratação e relacionamento

### 10. Teste de Stress de duas horas

| Campo | Descrição |
|---|---|
| **O que propõe** | Permitir que o cliente experimente um diagnóstico inicial gratuito por duas horas. |
| **Para que serve** | Demonstrar o fluxo e gerar aprendizado comercial sem transformar o teste em assinatura paga. |
| **Relação com chargeback** | Não é uma ferramenta de chargeback e não deve gerar cobrança automática ao terminar o período. |
| **Encerramento** | O período termina ao fim das duas horas; qualquer contratação posterior exige aceite e cobrança separados. |
| **Estado** | Implementada e testada. |

### 11. Contratação assistida e autorização manual

| Campo | Descrição |
|---|---|
| **O que propõe** | Permitir contratação real com revisão manual antes do envio da cobrança. |
| **Para que serve** | Oferecer uma alternativa enquanto o checkout automático permanece protegido. |
| **Fluxo** | O cliente seleciona o plano, registra a intenção, o proprietário revisa e autoriza, o link oficial é enviado e a ativação depende do pagamento confirmado. |
| **Relação com chargeback** | Permite que o proprietário faça uma verificação adicional antes de cobrar e mantenha evidências da autorização. |
| **Estado** | Implementada na Home como `ASSISTED ACCESS / OWNER REVIEW`, com testes e build aprovados. |
| **Limite** | Não substitui revisão jurídica, não permite cobrança silenciosa e não torna a assinatura recorrente automaticamente válida. |

### 12. Cadastro, aceite e consentimentos

| Campo | Descrição |
|---|---|
| **O que propõe** | Registrar quem contratou, qual plano foi escolhido, qual documento foi apresentado e quais consentimentos foram concedidos. |
| **Para que serve** | Formar evidência de aceite e separar contrato, privacidade, integrações, marketing e divulgação opcional. |
| **Relação com chargeback** | Pode ajudar a demonstrar o que foi apresentado e aceito, sem garantir resultado da disputa. |
| **Estado** | Estrutura implementada/preparada. |
| **Limite** | A versão definitiva depende de revisão jurídica, definição de controlador, retenção e canais de atendimento. |

## 6. Ferramentas de integração

### 13. Integração Mercado Livre

| Campo | Descrição |
|---|---|
| **O que propõe** | Conectar operações autorizadas de vendedores do Mercado Livre ao contexto de análise. |
| **Para que serve** | Apoiar leitura de dados necessários, correlação de operação e recebimento de eventos permitidos. |
| **Relação com chargeback** | Pode contribuir com contexto de venda e entrega, mas não decide a disputa do marketplace. |
| **Dependência** | OAuth, autorização do vendedor, escopos corretos e configuração produtiva. |
| **Estado** | Estrutura preparada; habilitação produtiva específica permanece pendente. |
| **Limite** | Não compartilhar credenciais, não ler dados além da finalidade e não expor dados do comprador. |

### 14. Integração Meta/WhatsApp

| Campo | Descrição |
|---|---|
| **O que propõe** | Receber eventos autorizados e apoiar atendimento operacional por canais da Meta. |
| **Para que serve** | Encaminhar mensagens, notificações e fluxos de suporte, com validação de desafio e assinatura. |
| **Relação com chargeback** | Pode apoiar comunicação sobre uma disputa, mas não decide o chargeback nem substitui o provedor. |
| **Proteções** | HTTPS, `X-Hub-Signature-256`, idempotência e processamento condicionado ao Control Plane. |
| **Estado** | Webhook e testes preparados; ativação oficial depende de credenciais e aprovação. |

### 15. Integração com autoridades por canal oficial

| Campo | Descrição |
|---|---|
| **O que propõe** | Em projeto futuro, enviar alerta reservado sobre possível correspondência oficial por canal autorizado. |
| **Para que serve** | Apoiar cooperação institucional quando houver fonte oficial, convênio, base legal e procedimento definido. |
| **Relação com chargeback** | Não é uma ferramenta de chargeback; é uma expansão separada de cooperação institucional. |
| **Limite** | Não cria score de caráter, não acusa alguém de ser criminoso, não faz reconhecimento facial autônomo e não permite que hotel ou vendedor faça prisão ou perseguição. |
| **Estado** | Planejada, não faz parte da liberação atual. |

## 7. Ferramentas de identidade e dados

### 16. Verificação de identidade e KYC

| Campo | Descrição |
|---|---|
| **O que propõe** | Confirmar identidade para uma finalidade contratual ou de pagamento definida. |
| **Para que serve** | Reduzir erro cadastral, uso indevido de identidade e inconsistência entre contratante e pagamento. |
| **Relação com chargeback** | Pode reduzir risco de transações não autorizadas, mas não elimina contestação. |
| **Dados possíveis** | Documento, prova de vida ou dados de provedor especializado, somente quando necessários e autorizados. |
| **Estado** | Planejada/condicionada a base legal, fornecedor, segurança e revisão jurídica. |
| **Limite** | Não deve inferir caráter, criminalidade ou boa-fé; biometria exige cautela reforçada. |

### 17. Histórico pseudonimizado por comerciante

| Campo | Descrição |
|---|---|
| **O que propõe** | Reutilizar sinais anteriores do mesmo comprador dentro do ambiente autorizado do próprio comerciante. |
| **Para que serve** | Permitir reavaliação de uma segunda tentativa sem depender de aplicativo do comprador. |
| **Relação com chargeback** | Pode sinalizar que uma operação anterior teve disputa, mas não transforma isso em prova de golpe. |
| **Estado** | Conceito e limites definidos; implementação específica ainda não solicitada. |
| **Limite** | Não deve formar lista global entre lojas sem base legal, transparência, governança e correção de falsos positivos. |

## 8. Administração, catálogo e governança

### 18. KingsTech Control / Control Plane

| Campo | Descrição |
|---|---|
| **O que propõe** | Painel privado para gestão do produto, integrações, intenções, pagamentos, campanhas e permissões. |
| **Para que serve** | Permitir ao proprietário revisar solicitações, autorizar cobranças, acompanhar estados e controlar gates. |
| **Funções** | Autenticação, `adminProcedure`, status de integrações, resumo de campanha, revisão de Showcase, auditoria e controle de ativação. |
| **Relação com chargeback** | Exibe estados, alertas e evidências para revisão do comerciante. |
| **Estado** | Estrutura administrativa preparada e protegida por autenticação. |
| **Limite** | Não deve permitir ativação financeira sem as aprovações e credenciais exigidas. |

### 19. Secure Showcase

| Campo | Descrição |
|---|---|
| **O que propõe** | Vitrine pública para produtos autorizados por clientes durante a vigência contratual. |
| **Para que serve** | Divulgar ofertas, imagens e links aprovados sem expor scores, compradores ou evidências privadas. |
| **Relação com chargeback** | Não é ferramenta de chargeback; pode preservar links e dados públicos da oferta. |
| **Funções** | Solicitação, consentimento, aprovação, publicação, pausa, remoção, expiração e métricas agregadas. |
| **Estado** | Implementada e coberta por testes de visibilidade e autorização. |
| **Limite** | Não promete venda, conversão, segurança absoluta ou aprovação de qualquer produto. |

### 20. Privacidade, consentimento e direitos

| Campo | Descrição |
|---|---|
| **O que propõe** | Organizar finalidades, bases legais, consentimentos, retenção, acesso e direitos dos titulares. |
| **Para que serve** | Evitar que marketing, Showcase, integração e contrato sejam tratados como uma autorização única. |
| **Relação com chargeback** | Ajuda a preservar evidências de tratamento e comunicação, mas não decide a disputa. |
| **Estado** | Requisitos e rascunhos implementados; política definitiva depende de revisão jurídica. |
| **Limite** | Não autoriza automaticamente compartilhamento entre empresas ou consulta a dados criminais. |

### 21. Auditoria e segurança operacional

| Campo | Descrição |
|---|---|
| **O que propõe** | Registrar ações, versões, transições e autorizações sem expor segredos. |
| **Para que serve** | Investigar eventos, comprovar sequência operacional e reduzir alterações não autorizadas. |
| **Funções** | Logs sem tokens, controle de acesso, segregação sandbox/produção, HMAC, anti‑replay, idempotência e gates seguros por padrão. |
| **Relação com chargeback** | Preserva a linha do tempo útil para análise e resposta do comerciante. |
| **Estado** | Implementada/testada em diferentes módulos. |
| **Limite** | Auditoria não substitui decisão jurídica, financeira ou do provedor. |

## 9. Aplicativos móveis planejados

### 22. KingsTech Control móvel

| Campo | Descrição |
|---|---|
| **O que propõe** | Aplicativo privado para o proprietário administrar o produto pelo celular. |
| **Para que serve** | Receber alertas, revisar intenções, autorizar cobranças, acompanhar integrações e visualizar auditoria. |
| **Relação com chargeback** | Pode alertar sobre disputa e permitir revisão, sem autorizar decisões automáticas irreversíveis. |
| **Estado** | Conceito/demonstração; ainda depende de API móvel, autenticação reforçada e distribuição privada. |

### 23. KT‑Shield Lite

| Campo | Descrição |
|---|---|
| **O que propõe** | Versão móvel opcional para clientes receberem alertas e consultarem o próprio ambiente. |
| **Para que serve** | Dar ao cliente uma alternativa ao site, sem substituir o produto web. |
| **Relação com chargeback** | Pode exibir o estado de uma ocorrência para o cliente autorizado, mas não decide a disputa. |
| **Estado** | Planejada; depende de API, segurança, testes e distribuição. |

## 10. Separação por finalidade

| Finalidade | Ferramentas relacionadas | O que elas não fazem |
|---|---|---|
| Prevenir fraude | Contexto de risco, anomalias, classificação e identidade | Não garantem ausência de fraude nem declaram culpa. |
| Tratar chargeback | Verificação de pagamento, gestão de disputa, webhook, idempotência e auditoria | Não garantem vitória nem substituem o provedor. |
| Cobrar e ativar | Assinaturas, promoção, contratação assistida e confirmação de pagamento | Não devem cobrar ou ativar sem autorização e evento oficial. |
| Integrar comércio | Mercado Livre, Mercado Pago e Meta/WhatsApp | Não autorizam acesso além do escopo concedido. |
| Administrar | KingsTech Control, gates e auditoria | Não permitem burlar revisão jurídica ou controles financeiros. |
| Divulgar | Secure Showcase e canais de contato | Não prometem vendas ou conversão. |
| Cooperar institucionalmente | Possível integração oficial futura | Não cria policiamento privado nem lista global de criminosos. |

## 11. Condições para a funcionalidade plena

A expressão **“totalmente funcional”** só deve ser usada quando os testes técnicos, a revisão jurídica, os provedores e os gates produtivos estiverem concluídos. Ainda são necessários, conforme o módulo, a aprovação formal do contrato e da política de privacidade, a validação produtiva do fluxo recorrente, a configuração oficial de OAuth/Meta, testes isolados de banco, regras de retenção, procedimento de atendimento e confirmação manual do proprietário.

O KT‑Shield deve ser apresentado como sistema de apoio à decisão, prevenção e gestão de risco. Ele não é autoridade pública, seguradora, tribunal, garantia de recebimento ou mecanismo automático para acusar, bloquear ou localizar pessoas.

## 12. Referências internas de implementação

| Documento | Conteúdo |
|---|---|
| `docs/contract-controls-draft.md` | Controles contratuais preliminares. |
| `docs/dossie-encaminhamento-advogado-ktshield-2026.md` | Dossiê jurídico ampliado. |
| `docs/mercado-pago-validacao-reversivel-2026-08-15.md` | Evidências do teste sandbox. |
| `docs/validacao-produtiva-mercado-pago-2026-08-15.md` | Validação somente leitura e webhook produtivo. |
| `docs/kings-tech-control-scope.md` | Escopo do painel administrativo. |
| `docs/ktshield-lite-client.md` | Conceito do aplicativo do cliente. |
| `docs/mobile-admin-security.md` | Segurança do aplicativo administrativo. |

> **Conclusão:** o conjunto acima descreve as ferramentas que o KT‑Shield poderá utilizar quando os módulos estiverem integrados e autorizados. Cada ferramenta tem finalidade limitada, deve operar com revisão proporcional e não pode ser usada para transformar um alerta de risco em acusação automática.
