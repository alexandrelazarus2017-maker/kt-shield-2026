# Segurança do KingsTech Control

> Documento de arquitetura. Não contém tokens, senhas, chaves privadas ou credenciais de produção.

## Princípios

O aplicativo KingsTech Control deve utilizar a sessão autenticada oficial do projeto e nunca armazenar senha, Client Secret, token de provedor, chave de webhook ou credencial de pagamento no bundle Expo. O app não deve acessar diretamente Mercado Pago, Mercado Livre ou Meta. Todas as chamadas devem passar pelas rotas internas autorizadas do servidor.

## Acesso administrativo

O servidor deve exigir sessão válida e função administrativa para Control Plane, resumo de assinaturas, estado de integrações, métricas do Secure Showcase e ações editoriais. Usuário sem sessão deve receber autenticação requerida; usuário autenticado sem função administrativa deve receber `FORBIDDEN`. O aplicativo deve ocultar ações administrativas quando a sessão não estiver autorizada, sem tratar essa ocultação como controle suficiente: a autorização real permanece no servidor.

## Segredos e armazenamento local

O armazenamento local do aplicativo pode guardar apenas preferências não sensíveis e identificadores temporários de sessão conforme o mecanismo oficial. Não deve guardar tokens de pagamento, dados completos de cartão, segredos de webhook, credenciais Meta ou credenciais Mercado Livre. Logout deve limpar dados de sessão locais e o servidor deve invalidar ou expirar a sessão conforme sua política.

## Ações de risco

Ativar integração, alterar plano, publicar anúncio, liberar webhook, processar pagamento, emitir reembolso, alterar dados empresariais e modificar regras antifraude devem exigir rota administrativa específica, confirmação contextual e registro auditável. Enquanto as integrações oficiais não estiverem configuradas, o app deve exibir estado seguro e não oferecer uma ação que pareça produtiva.

## Status atual

A demo do KingsTech Control e o Control Plane web já possuem superfícies de autenticação e procedimentos administrativos no servidor. A integração móvel produtiva, o armazenamento de sessão específico do aplicativo e testes em dispositivo real permanecem pendentes até a definição do canal de distribuição e das credenciais oficiais. Este documento não autoriza ativação de qualquer integração externa.
