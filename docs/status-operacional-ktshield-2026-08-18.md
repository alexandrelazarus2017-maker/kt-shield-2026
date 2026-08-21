# Status operacional — KT-Shield 2026

**Data da revisão:** 18 de agosto de 2026  
**Escopo:** versão web KingsTech / KT-Shield 2026

## Estado atual

O projeto está **executável no ambiente de desenvolvimento**, com interface pública responsiva, persistência de intenções de adesão, controle de campanha, rotas de administração protegidas e processamento de eventos estruturado. A contratação pública permanece intencionalmente no modelo **assistido**: a página cria uma intenção autenticada e direciona o interessado ao canal comercial oficial, sem abrir uma cobrança nem expor uma URL de pagamento no navegador.

> A habilitação comercial de pagamentos e integrações externas não foi ativada nesta revisão. Ela depende das aprovações e credenciais reais listadas abaixo, além de confirmação explícita do responsável pelo projeto antes de alterar o ambiente produtivo.

| Área | Estado verificado | Evidência técnica |
| --- | --- | --- |
| Interface pública | Operacional | Página inicial revisada em desktop e em 375 px, com CTA de contratação assistida, formulário e dados de contato visíveis. |
| Fluxo de adesão | Protegido | `enrollment.createIntent` exige autenticação e aceite; o CTA público não usa URL externa de pagamento. |
| Webhook Mercado Pago | Protegido por design | O webhook valida assinatura, consulta o recurso no provedor, deduplica eventos e só promove pagamento após correlação de referência. |
| Contador da campanha | Baseado em dados persistidos | A contagem considera somente matrículas com `paymentStatus = approved`. |
| Testes automatizados | Aprovados | Vitest: 46 arquivos aprovados, 150 testes aprovados; 5 arquivos e 6 testes de integração ao vivo permanecem opt-in. |
| Tipos TypeScript | Aprovados | `tsc --noEmit` executado sem erros. |
| Build de produção | Aprovado | `pnpm build` executado sem erros, incluindo o bundle do cliente e do servidor. |

## Correções desta revisão

O CTA de contratação deixou de depender de interceptação manual de eventos e de consultas ao DOM. Agora o React controla diretamente o estado de seleção, aceite, carregamento e mensagem de erro. O fluxo preserva a intenção autenticada no servidor e encaminha o cliente para a conversa comercial oficial somente após a preparação bem-sucedida.

Também foram incluídos, na renderização nativa, os dados comerciais de e-mail e endereço. Com isso, a seção de contatos não depende mais de efeitos imperativos após o carregamento da página.

## Pré-requisitos para ativação comercial real

Para permitir cobrança recorrente e processamento ativo em produção, o responsável deve validar simultaneamente os requisitos abaixo. As chaves devem ser cadastradas no ambiente seguro; seus valores não devem ser gravados no código, em documentação pública ou no cliente web.

| Controle necessário | Finalidade | Condição para liberar |
| --- | --- | --- |
| `KT_SHIELD_PROCESSING_ENABLED=true` | Chave geral de processamento | Libera somente depois da aprovação formal do lançamento. |
| `KT_SHIELD_LEGAL_REVIEW_APPROVED=true` | Revisão contratual | Confirma que o contrato e a oferta foram revisados por profissional habilitado. |
| Estratégia promocional validada | Preço do primeiro ciclo | Exige estratégia `api_preapproval_after_eligibility` e `KT_SHIELD_PROMOTION_FLOW_VALIDATED=true`. |
| Mercado Pago configurado | Cobrança e webhooks | Requer credenciais válidas, segredo de webhook e URLs oficiais para os três planos. |
| Mercado Livre configurado | Integração comercial | Requer credenciais OAuth, URI de retorno registrada e aprovação do plano de controle. |
| Meta configurada | Recebimento/processamento de eventos | Requer token de verificação, segredo do aplicativo e aprovação do plano de controle. |

## Próximo procedimento seguro

Depois que as aprovações jurídica e comercial estiverem documentadas e as credenciais reais forem fornecidas no ambiente seguro, deve-se realizar uma validação controlada de ponta a ponta. Ela deve confirmar a criação de uma pré-aprovação, o recebimento de um webhook assinado, a consulta do recurso de pagamento no provedor, a transição idempotente para `approved` e a atualização do contador de lançamento. Somente após essa evidência e uma confirmação explícita do responsável é apropriado habilitar os sinais de processamento em produção.

Os testes de integração marcados como opt-in não foram executados contra credenciais ou banco de produção nesta revisão. Esse limite é deliberado: a validação local não deve criar cobranças, matrículas ou registros de clientes reais.
