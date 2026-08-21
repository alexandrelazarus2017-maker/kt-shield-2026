# Recap do projeto — GitHub, Mercado Pago e estado de lançamento

**Data:** 15/08/2026  
**Projeto:** KingsTech / KT-Shield 2026  
**Domínio publicado:** `https://kingstech-cfufadje.manus.space`

## 1. Análise da tela do Mercado Pago

A captura mostra o **Centro de Atendimento para Desenvolvedores** em `mercadopago.com.br/developers/pt/support/center`, com as áreas de **Primeiros passos**, **Integração**, **Testes** e **Programa de Parcerias**. A página também apresenta atalhos para integração, erros ao processar pagamentos, criação de Card Token, pagamentos recusados nos testes e notificações.

Na seção de soluções aparece o cartão **Assinaturas**, que é o caminho correto para solicitar suporte sobre `POST /preapproval`. A seção de ajuda também oferece as opções de receber suporte técnico sobre integrações, reportar erro, falar com especialista de API e reportar conteúdo inadequado. O caminho manual recomendado é entrar autenticado, selecionar **Com minha integração**, escolher **Assinaturas** ou **Erro de API** e fornecer o ID da aplicação, o código de política e o `x-request-id`.

O chamado deve informar que o Link de pagamento sandbox comum foi aprovado, mas a pré-aprovação pendente retornou `403 PA_UNAUTHORIZED_RESULT_FROM_POLICIES` antes de criar recurso. O identificador de correlação da última tentativa é `3e310b7176b4c142ce2c22a46c7e9756`. Nunca devem ser anexados Access Token, Webhook Secret, senhas, códigos de verificação ou números completos de cartão.

## 2. Teste do GitHub

A configuração atual mostra um conector GitHub habilitado, com UID `bbb0df76-66bd-4a24-ae4f-2aac4750d90b`, substituição de token habilitada e descrição de gestão de repositórios. O teste de ferramenta MCP pelo nome `GitHub` não encontrou um servidor MCP com esse nome; isso não desabilitou o conector nem afetou o projeto.

O caminho efetivamente disponível foi o GitHub CLI autenticado. Nenhuma operação de escrita foi executada.

| Dado somente leitura | Resultado |
|---|---|
| Conta autenticada | `alexandrelazarus2017-maker` |
| Perfil | `https://github.com/alexandrelazarus2017-maker` |
| Nome público | Não informado |
| Repositórios públicos | 0 |
| Seguidores/seguindo | 0 / 0 |
| Repositórios visíveis ao token | Nenhum retornado |
| Estado da autenticação | Uma sessão ativa via `GH_TOKEN`; uma segunda credencial armazenada aparece inativa |

### Capacidades disponíveis do GitHub

Com a autenticação CLI ativa, é possível consultar repositórios, branches, commits, issues, pull requests, releases, workflows e metadados; clonar repositórios; criar ou atualizar repositórios privados; abrir issues e pull requests; e fazer push de alterações. Operações que alteram dados, criam repositórios, publicam código, abrem issues ou fazem push exigem solicitação explícita e serão realizadas somente no repositório e escopo indicados. Nesta verificação, nenhuma alteração foi feita.

## 3. Estado funcional do KT-Shield 2026

| Área | Estado atual |
|---|---|
| Site público | Publicado e acessível em HTTP 200, com identidade Gold on Black e CTAs de Teste de Stress e contratação assistida. |
| Teste de Stress | Fluxo autenticado de duas horas, isolado por tenant e sem ativação financeira. |
| Link de pagamento sandbox | Validado de ponta a ponta com R$ 1,00; operação `174018409204` aparece como **Aprovado** na conta vendedora de teste. |
| Assinatura pendente | Bloqueada pelo provedor: última tentativa retornou `403 PA_UNAUTHORIZED_RESULT_FROM_POLICIES`; tentativa anterior retornou 503. Nenhuma pré-aprovação foi criada. |
| Diagnóstico | Captura segura de `x-request-id` adicionada ao cliente de Assinaturas. |
| Checkout produtivo | Fechado. Nenhum gate financeiro foi aberto. |
| Mercado Livre | OAuth e modo observação preparados; credenciais e loja piloto reais ainda pendentes. |
| Meta/WhatsApp | Estrutura de webhook preparada; credenciais e número produtivo ainda pendentes. |
| Jurídico | Dossiê pronto para revisão profissional; aprovação formal ainda pendente. |
| Domínio `techsec` | Não reservado. O domínio atual permanece intacto. |
| Crédito “Made with Manus” | Não encontrado no código, HTML público ou renderização verificada; não havia crédito controlado pelo projeto para remover. |
| Navegador | Chromium é o navegador acessível nesta sessão; o conector My Browser não expõe seleção entre Chrome e Firefox. |

## 4. O que está liberado e o que não está

O projeto pode continuar captando interesse, apresentando o produto, oferecendo o Teste de Stress e recebendo intenções de contratação assistida. O pagamento sandbox comum demonstrou que a conta vendedora e a conta compradora fictícias conseguem concluir um checkout de teste.

A operação normal de assinaturas recorrentes ainda não pode ser liberada. O bloqueio é específico do endpoint de pré-aprovação e está documentado com evidência técnica para suporte. A regra de segurança permanece: nenhum pagamento produtivo, transferência, ativação automática ou alteração irreversível ocorre sem autorização oficial do provedor, revisão jurídica e validação dos demais gates.

## 5. Próximas ações objetivas

1. Enviar manualmente o chamado pelo Centro de Atendimento de Desenvolvedores usando o texto em `docs/solicitacao-suporte-mercado-pago-preapproval.md`.
2. Guardar o protocolo e a resposta do Mercado Pago; não repetir chamadas automáticas enquanto a política estiver sem explicação.
3. Quando o provedor informar o desbloqueio ou a configuração correta, executar uma única validação reversível e cancelar qualquer recurso criado.
4. Somente depois da evidência reversível e da revisão jurídica, avaliar a abertura sequencial dos gates de produção.
5. Manter `kingstech-cfufadje.manus.space` como domínio ativo até que `techsec` seja confirmado no painel de domínios; não alterar URLs por tentativa.

## Referências

[1]: https://www.mercadopago.com.br/developers/pt/support/center "Mercado Pago — Centro de Atendimento para Desenvolvedores"
[2]: https://www.mercadopago.com.br/developers/pt/docs/subscriptions/integration-configuration/subscription-no-associated-plan/pending-payments "Mercado Pago — Assinaturas com pagamento pendente"
[3]: https://docs.github.com/en/rest "GitHub REST API — documentação oficial"
[4]: https://cli.github.com/manual/ "GitHub CLI — manual oficial"
