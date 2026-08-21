# Protocolo de operação contínua sob bloqueios — KT-Shield 2026

## Finalidade

Este protocolo mantém o trabalho técnico em andamento quando uma frente depende de autenticação, consentimento, confirmação de terceiro ou gate de lançamento. Ele não autoriza contornar controles: a frente bloqueada é preservada em estado seguro e o trabalho passa para a próxima atividade interna verificável.

## Regra de triagem

| Situação encontrada | Ação permitida | Ação vedada | Próxima frente segura |
|---|---|---|---|
| Autenticação de titular ou CAPTCHA | Registrar o ponto de bloqueio e manter a configuração inalterada. | Contornar, reutilizar sessões de forma indevida ou solicitar segredo fora do fluxo seguro. | Testes internos, documentação, estabilidade do servidor ou revisão de gates. |
| Consentimento ou evidência de cliente | Manter o Teste de Stress inconclusivo e preparar o contrato de evidência autorizada. | Coletar dados, simular evidência como real ou produzir alerta de cliente. | Inteligência pública permitida e melhorias de relatório sem dados. |
| Integração externa inválida | Exibir falha com precisão e impedir confirmação falsa de entrega. | Enviar por canal substituto sem transparência ou registrar sucesso inexistente. | Correções locais, testes de contrato e documentação de credencial necessária. |
| Gate de lançamento comercial | Manter preços, checkout, cobranças e promessas bloqueados. | Habilitar pagamentos, publicar oferta ou alterar callbacks externos. | Console, portal do cliente, segurança, PWA e evidência técnica. |
| Retenção editorial ativa | Preservar ativos internos e estados de rascunho. | Criar pacote, anexar, enviar à revisão ou publicar. | Política, testes, biblioteca interna e documentação de qualidade. |

## Ordem de prioridade enquanto houver bloqueios

O trabalho deve seguir a seguinte ordem: estabilidade de servidor e testes; contratos de segurança e limites de dados; documentação de evidências; console proprietário e portal do cliente; observabilidade de gates; e, por último, itens dependentes de terceiro somente quando o desbloqueio for confirmado legitimamente.

> Um bloqueio externo não é falha a ser contornada. Ele é uma condição de segurança a ser isolada, registrada e revisitada quando o titular ou a fonte autorizada concluir a etapa necessária.
