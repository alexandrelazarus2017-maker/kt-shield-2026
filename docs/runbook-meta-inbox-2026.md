# Runbook de confirmação — Caixa de entrada Meta

**Escopo:** KT-Shield 2026, recebimento assistido de perguntas e respostas.  
**Estado desta versão:** o endpoint, a persistência e a caixa de entrada administrativa estão preparados e validados localmente. Nenhuma cobrança, assinatura ou resposta automática foi habilitada.

**Verificação concluída em 18 de agosto de 2026:** o domínio publicado respondeu corretamente ao desafio de callback com o token seguro do ambiente. A etapa pendente é a configuração da assinatura `messages` no painel Meta e a entrega de um evento real ou de teste.

## Arquitetura implantada

O KT-Shield expõe `GET` e `POST` em `/api/meta/webhook`. A solicitação `GET` devolve o desafio somente se o token de verificação configurado no painel Meta corresponder ao segredo do ambiente. As notificações `POST` exigem `X-Hub-Signature-256` válido, calculado a partir do corpo bruto recebido. Apenas eventos assinados podem entrar na fila administrativa.

As mensagens capturadas retêm o texto necessário ao atendimento, horário, canal, direção e identificadores hash de remetente e conversa. O sistema não grava o payload bruto, tokens de acesso, segredos da aplicação ou perfis completos. A área `/control-plane/meta-inbox` é protegida no servidor e não possui mecanismo de envio automático.

> A Meta requer um endpoint HTTPS com certificado válido, assinatura de eventos de mensagens e uma aplicação instalada na Página ou na conta profissional conectada. Para mensagens de clientes que não tenham função na aplicação, é necessário o acesso compatível e, em regra, a revisão da aplicação.[1]

## Configuração a realizar no painel Meta

| Etapa | Ação no painel Meta | Resultado esperado |
| --- | --- | --- |
| 1. Callback | Em **Webhooks** do produto de mensagens, informar `https://kingstech-cfufadje.manus.space/api/meta/webhook`. | A Meta executa a verificação `GET`. |
| 2. Verify Token | Copiar o valor já cadastrado de `META_WEBHOOK_VERIFY_TOKEN` para o campo **Verify Token**. Não registrar esse valor em documentos ou mensagens. | O painel confirma o desafio com sucesso. |
| 3. Inscrição | Assinar o campo `messages` do objeto correspondente a Messenger ou Instagram. | Perguntas recebidas passam a gerar eventos. |
| 4. Vínculo | Instalar a aplicação de mensagens na Página do Facebook ou na conta profissional do Instagram associada ao negócio. | A aplicação fica apta a receber os eventos configurados. |
| 5. Acesso | Concluir o acesso padrão/avançado e a revisão de aplicação aplicável ao público real. | Eventos de clientes não vinculados à equipe podem ser recebidos. |

## Sinais de ambiente para captura controlada

As configurações abaixo devem ser fornecidas pelo armazenamento seguro. Elas não devem ser incluídas no código-fonte ou no navegador.

| Variável | Valor para validação da caixa de entrada | Efeito |
| --- | --- | --- |
| `META_PERSIST_EVENTS` | `true` | Permite registrar entregas verificadas. |
| `META_CONTROL_PLANE_APPROVED` | `true` | Autoriza a captura assistida após aprovação operacional. |
| `META_PROCESSING_ENABLED` | `false` | Mantém qualquer processamento adicional desligado. |
| `MERCADO_PAGO_PROCESSING_ENABLED` | `false` | Mantém recebimentos e cobranças reais desligados. |
| `KT_SHIELD_PROCESSING_ENABLED` | `false` | Mantém o gate comercial global desligado. |

## Critério de confirmação da integração

A integração Meta será considerada confirmada somente quando todos os itens abaixo forem verdadeiros.

1. O painel Meta aceitar a URL de callback e o Verify Token.
2. Um evento de teste assinado for enviado pela Meta e retornar `200`.
3. Uma pergunta real ou de teste chegar à rota protegida `/control-plane/meta-inbox` para uma conta administradora.
4. A mensagem mostrar canal, horário e estado **Nova**, sem exposição de segredo ou payload bruto.
5. O responsável revisar a política de privacidade e o prazo de retenção de mensagens antes de receber conteúdo de clientes em escala.

## Liberação comercial posterior

A confirmação acima **não ativa cobranças**. Depois de confirmada a Meta, ainda será necessária uma decisão explícita do responsável para habilitar processamento comercial. Essa etapa exige revisão jurídica da oferta, validação promocional e a alteração deliberada dos gates de processamento do Mercado Pago e do lançamento.

## Referências

[1] [Meta for Developers — Webhooks for Messenger Platform](https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks)
