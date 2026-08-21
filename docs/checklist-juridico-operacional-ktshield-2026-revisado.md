# Checklist jurídico-operacional do KT-Shield 2026

**Versão revisada — rascunho para revisão por advogado habilitado antes de publicação, contratação ou uso como parecer.**

> Sou uma IA, não um advogado. Este documento é uma minuta de trabalho baseada no material fornecido e não constitui parecer jurídico formal. Um profissional habilitado deve revisar a redação, a base legal, a aplicabilidade ao caso concreto e a versão final antes de qualquer uso comercial.

## 1. Contratos, termos e oferta — prioridade alta

A cláusula de permanência mínima de 12 meses deve prever regimes distintos para pessoa física e pessoa jurídica, observar a legislação aplicável ao consumidor quando cabível, evitar penalidades desproporcionais e estabelecer eventual compensação de forma clara, proporcional e juridicamente justificável. A versão final não deve tratar a permanência como autorização para cobrança indefinida ou ativação automática.

A política de arrependimento e cancelamento deve informar o canal de solicitação, o prazo, o protocolo, os efeitos sobre a ativação, a restituição aplicável, as exceções legalmente admitidas e os prazos de processamento. Os efeitos financeiros precisam ser compreensíveis antes da contratação.

A oferta e a promoção devem apresentar, de maneira ostensiva, o preço do primeiro ciclo, os preços dos ciclos seguintes, a data e a regra de cobrança, a duração mínima proposta, o critério de elegibilidade, a quantidade disponível e as condições de encerramento. A vaga promocional somente deve ser considerada consumida após a confirmação oficial do pagamento pelo provedor; visita, cadastro, geração de link ou intenção de compra não consomem vaga.

## 2. Fluxo de cobrança e ativação — prioridade alta

A cobrança e a ativação devem depender de evento comprovado do provedor autorizado. O sistema deve bloquear ativações baseadas apenas em visita, cadastro, geração de link, retorno visual de checkout ou declaração manual.

A ativação deve ocorrer somente após evento oficial, autenticado, validado, deduplicado e compatível com o estado esperado. O fluxo deve distinguir, no mínimo, pagamento pendente, aprovado, recusado, cancelado, estornado, em disputa, chargeback e falha técnica.

A política de vagas promocionais deve usar uma reserva temporária somente se isso estiver documentado e, no estado definitivo, consumir a vaga apenas após confirmação de pagamento. Expiração, falha ou cancelamento devem liberar a reserva conforme regra previamente publicada.

## 3. Evidências e provas eletrônicas — prioridade alta

Para cada contratação ou alteração financeira, definir o conjunto mínimo de evidências: evento do provedor com assinatura validada, identificador de idempotência, timestamp em UTC, identificador da intenção, referência externa, estado recebido, resposta processada e hash da versão do documento ou dos termos apresentados.

Quando forem tratados dados técnicos como IP, agente de usuário ou identificadores de dispositivo, documentar finalidade, necessidade, retenção, controle de acesso e base legal. Esses dados não devem ser coletados por padrão sem finalidade definida.

A integridade das evidências deve ser protegida por armazenamento imutável ou mecanismo de evidência de adulteração, com controle de acesso, trilha de auditoria, retenção definida e capacidade de exportação para revisão. Logs não devem conter tokens, credenciais, CVV, número completo de cartão ou segredos.

## 4. Proteção de dados e governança — prioridade muito alta

Mapear, por fluxo, quem atua como controlador, operador ou eventual suboperador. O mapa deve abranger cadastro, contratação, pagamento, webhook, atendimento, marketing, Secure Showcase, suporte, auditoria e integrações.

Justificar a base legal e a finalidade de cada tratamento, atualizar o registro das operações de tratamento (RPA) e avaliar a necessidade de relatório de impacto à proteção de dados (DPIA/RIPD), especialmente em tratamentos de maior risco, perfilização ou uso de dados sensíveis.

É proibida a coleta ou o armazenamento, em formulários públicos do KT-Shield, de CVV, número completo do cartão, credenciais, senhas, tokens privados ou outros dados de autenticação. O pagamento deve ocorrer no ambiente oficial do provedor ou por integração que não exponha esses dados ao site KingsTech.

Definir política de retenção, eliminação, anonimização ou pseudonimização, controle de acesso e fluxo de contestação. O titular deve ter canal e procedimento para questionar dados, alertas ou decisões de revisão que lhe digam respeito, conforme aplicável.

## 5. Integrações e segurança operacional — prioridade alta

Webhooks devem usar HTTPS, validação de assinatura, proteção contra replay, deduplicação, idempotência, validação de origem quando suportada, limites de tamanho, tratamento de falhas e registro de correlação sem exposição de segredos.

Segredos devem permanecer em armazenamento apropriado e fora do código, contratos, capturas de tela, respostas públicas e logs. Ambientes de teste e produção devem ser segregados, com credenciais, endpoints, bancos e dados de teste próprios.

Operações financeiras críticas devem exigir autorização manual formalizada, com identificação do responsável, escopo, versão da configuração, data e hora, motivo, evidência e possibilidade de revogação. A autorização manual não deve ser confundida com aprovação jurídica ou confirmação do provedor.

## 6. Testes e evidências técnicas — prioridade alta

Para cada funcionalidade do Mercado Pago ou de outro provedor, documentar separadamente o que foi testado em sandbox e o que foi comprovado em produção. Nenhum recurso deve ser descrito como operacional sem evidência correspondente.

O relatório deve conter ambiente, credencial de teste ou produção sem revelar o segredo, endpoint, request sanitizado, response sanitizado, identificadores de correlação, estado obtido, horário UTC, resultado, limitações e eventual cancelamento ou reversão.

Documentar as diferenças entre link de pagamento, pré-aprovação recorrente, assinatura, checkout hospedado e outros produtos do provedor. A existência de um fluxo `pending` em teste não comprova, por si só, a liberação de cobrança recorrente aprovada em produção.

## 7. Comunicação ao cliente e marketing — prioridade média

Padronizar avisos claros de que o KT-Shield é uma ferramenta de apoio à decisão e organização de evidências. O produto não garante ausência de fraude, chargeback, prejuízo, aprovação de transação ou recuperação financeira.

Toda demonstração, métrica, screenshot, mock, vídeo ou ambiente de teste deve ser identificado como demonstração quando não representar dado real. É proibida a criação ou apresentação de depoimentos, avaliações, testemunhos ou resultados de clientes que não tenham origem verificável e autorização adequada.

As peças publicitárias devem separar recursos implementados, recursos em piloto, recursos preparados e recursos planejados. Não devem prometer integração, bloqueio, reconhecimento, decisão automática ou proteção que ainda dependa de gate externo.

## 8. Inadimplência e reativação — prioridade média

Definir uma política de inadimplência que diferencie claramente os estados pendente, recusado, cancelado, estornado, chargeback, falha técnica e vencido. A comunicação deve explicar o motivo operacional, os efeitos sobre o acesso, o prazo para regularização e os canais de suporte.

Quando aplicável, deve haver comunicação prévia antes de suspensão, sem impedir medidas necessárias para segurança ou cumprimento de obrigação. O fluxo de regularização deve registrar a solicitação e preservar a versão dos termos aplicáveis.

A reativação somente deve ocorrer após confirmação oficial do provedor e validação das regras de acesso. Não reativar por declaração manual, screenshot isolado ou alteração direta no banco sem evento correspondente.

## 9. Decisões automatizadas e score de risco — prioridade alta

Limitar os efeitos automáticos do histórico de risco. O sistema não deve rotular automaticamente uma pessoa como “fraudadora”, “golpista” ou equivalente sem revisão humana, base adequada, finalidade legítima, evidências proporcionais e procedimento de contestação.

O histórico deve ser pseudonimizado e limitado ao ambiente, finalidade e escopo autorizados. Não criar lista global de reputação nem compartilhar dados de risco entre comerciantes ou setores sem base legal, governança, transparência e autorização específicas.

Alertas e classificações devem mostrar sinais, fontes, incertezas e divergências. A saída deve orientar investigação e revisão, não determinar caráter, criminalidade, prisão, recusa universal de serviço ou comunicação automática às autoridades.

## 10. Documentação e auditoria para o parecer final — prioridade alta

Compilar, em versão controlada, os Termos de Uso, contrato de adesão, oferta, promoção, política de privacidade, RPA, política de retenção, contratos com provedores e operadores, diagramas de fluxo, evidências de testes, logs sanitizados, relatório de segurança e matriz de gates.

O checklist mínimo de homologação deve conter os textos aprovados, screenshots ou mocks das mensagens, logs de webhook assinado e deduplicado, prova de ativação somente após evento do provedor, RPA atualizado, contratos de operadores, política de retenção e contestação, auditoria de segurança, segregação de ambientes e relatório de testes do Mercado Pago.

## 11. Validação e evidências exigidas antes da liberação

A liberação comercial definitiva exige documentação contratual revisada e aprovada pelo advogado responsável, com versão publicada somente após essa revisão. O parecer deve identificar o escopo examinado, os documentos analisados, as ressalvas, as condições de uso e os pontos ainda pendentes.

Também devem estar disponíveis screenshots ou mocks das páginas com as mensagens revisadas, logs de teste que provem assinatura, deduplicação e ativação condicionada ao provedor, RPA atualizado, contratos de operadores, política de retenção e contestação, auditoria de segurança e relatório de testes com identificadores sanitizados.

Nenhum desses itens deve ser tratado como concluído apenas porque foi redigido. A redação, implementação, teste técnico, revisão jurídica e autorização de produção são etapas distintas.

## Matriz de gates

| Gate | Evidência necessária | Estado conhecido |
|---|---|---|
| Contratos e oferta | Texto final revisado e parecer jurídico escrito | Pendente |
| Privacidade e RPA | Controladores, operadores, bases legais, retenção e contestação | Pendente de revisão final |
| Cobrança | Evento oficial do provedor, webhook validado e idempotência | Sandbox validado; produção bloqueada |
| Promoção | Critério de elegibilidade e consumo de vaga após pagamento | Rascunho documentado |
| Integrações | Credenciais, escopos, ambiente e finalidade confirmados | Parcialmente preparado |
| Segurança | Auditoria, segregação e ausência de segredos em logs | Evidências técnicas parciais |
| Domínio | Hostname provisionado e associado à aplicação correta | `techsec.manus.space` não provisionado na última verificação |
| Produção financeira | Autorização manual do proprietário e gates anteriores concluídos | Bloqueado |

## Observação final

Este documento corrige a redação fragmentada do material anexado, completa a frase interrompida sobre as limitações do produto, substitui o termo em inglês “steps” por “etapas”, diferencia teste de produção e explicita que ativação financeira, aprovação jurídica e funcionamento do provedor são gates independentes. A versão deve ser encaminhada a profissional habilitado para revisão formal antes de publicação ou uso comercial.
