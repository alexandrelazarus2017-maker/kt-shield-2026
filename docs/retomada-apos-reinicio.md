# KingsTech — Registro de retomada após reinicialização

**Última atualização:** 14 de agosto de 2026.  
**Checkpoint de referência:** `9e6fbbc9` (biblioteca) / próxima versão após esta revisão  
**Projeto:** `kingstech-site-rebuild`  
**Domínio publicado:** `https://kingstech-cfufadje.manus.space`

## Ponto seguro atual

O projeto está salvo e publicado em estado de pré-lançamento. O processamento produtivo de pagamentos permanece bloqueado deliberadamente. O webhook do Mercado Pago funciona em modo somente leitura, valida a assinatura HMAC, rejeita chamadas sem assinatura com HTTP 401 e aplica proteção anti-replay de 300 segundos.

As credenciais do Mercado Pago foram inseridas em campos protegidos. Nenhum Access Token, Client Secret ou assinatura secreta deve ser procurado nesta conversa, em capturas ou em arquivos do projeto.

## O que foi concluído

A aplicação oficial “KT-Shield 2026 KingsTech” foi criada no Mercado Pago. O setor selecionado foi “Serviços de TI”, compatível com a atividade tecnológica atualmente informada para o CNPJ. O webhook produtivo foi configurado para a URL abaixo:

`https://kingstech-cfufadje.manus.space/api/mercado-pago/webhook`

A configuração mantém “Planos e assinaturas” selecionado. O endpoint publicado foi verificado com uma chamada sem assinatura, que retornou HTTP 401, e com uma chamada sintética HMAC válida, que retornou HTTP 200 em modo read-only. A suíte de testes mais recente passou com 60 testes em 18 arquivos; o classificador conservador de eventos e o diagnóstico de prontidão também foram cobertos por testes específicos.

No simulador oficial do Mercado Pago, o evento `subscription_preapproval`, com ID sintético `123456`, foi confirmado com HTTP 200 OK. Em uma execução posterior, o painel exibiu o ID observado `1234568` e novamente respondeu HTTP 200 OK; esse registro foi tratado como confirmação de entrega do evento de assinatura em modo read-only, não como aprovação de pagamento. O simulador não foi usado para liberar processamento produtivo.

## Próximo ponto de retomada

A revisão técnica atual adicionou um diagnóstico administrativo que distingue credenciais configuradas, webhook configurado, checkout conectado e processamento produtivo habilitado. A suíte passou com 60 testes e o build foi aprovado. Permanecem dependentes do proprietário ou do provedor: confirmar o tópico específico de pagamento recorrente autorizado, definir URLs e planos oficiais, validar a promoção e a recorrência, e concluir as revisões comercial e jurídica.

A liberação produtiva só poderá ocorrer depois de revisão comercial e jurídica e de autorização explícita do proprietário. Nenhum gasto, transferência ou cobrança deve ser executado automaticamente.

## Como localizar este registro

No painel do projeto, abra o código/documentação e procure por `docs/retomada-apos-reinicio.md`. O checkpoint `fe572b72` também pode ser usado para restaurar ou consultar exatamente o estado salvo antes da reinicialização.
