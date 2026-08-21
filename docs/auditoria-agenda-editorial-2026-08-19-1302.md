# Auditoria da agenda editorial — 19/08/2026, 13:02 BRT

## Evidência observada

A agenda `Operação multicanal KingsTech` permanece ativa, com intervalo de seis horas, fuso `America/Sao_Paulo` e última execução registrada pelo agendador às 12:05 BRT. O texto da tarefa manda criar primeiro o rascunho interno autenticado e proíbe publicação, acesso a contas, alterações de domínio, Meta, Mercado Pago e cobranças.

| Fonte de evidência | Estado | Interpretação segura |
|---|---|---|
| Agenda recorrente | Ativa; `taskUid` preservado; nova execução registrada às 18:10 BRT. | A rotina pode iniciar uma sessão de preparação, mas não possui autorização para publicar. |
| Gate interno | `enabled=1`, `automaticPublicationAuthorized=0`. | Rascunho interno pode ser registrado; publicação automática continua bloqueada. |
| Operação no banco | `lastRunAt=null`. | O callback de abertura não concluiu atualização na operação. |
| Histórico de pacotes | Apenas pacote histórico de 02:18 BRT, com estado `partial` e três entregas antigas publicadas. | O dado é histórico e não prova publicação nova pela agenda atual. |
| Endpoint publicado | `POST /api/scheduled/content-window` respondeu HTTP 403 sem cookie cron. | A rota está publicada e rejeita corretamente chamador não autenticado; a divergência permanece na execução autenticada da tarefa. |

## Conclusão limitada

O callback de abertura atual atualizaria `lastRunAt` somente após encontrar a operação pelo `taskUid`, criar ou localizar pacote idempotente, criar entregas bloqueadas e concluir a atualização. Depois da nova execução indicada pelo agendador às 18:10 BRT, `lastRunAt` ainda permanece nulo e o banco continua contendo somente o pacote histórico de 02:18 BRT. A evidência disponível aponta que a chamada autenticada não foi concluída com êxito ou foi recusada antes de finalizar o callback. Não há evidência de publicação nova.

> Nenhuma tarefa foi executada manualmente para reproduzir a janela. A próxima validação deve observar a execução naturalmente agendada, consultar o banco após o término e manter o pacote como rascunho se o vídeo real ainda não existir.

## Ajuste aplicado à próxima janela

Para evitar dependência de estado de execução anterior, a agenda foi configurada para iniciar uma sessão isolada em cada janela. O cron, o `taskUid`, os conectores já vinculados, os gates internos e a proibição de publicação foram preservados. A instrução atual já contém os três caminhos de imagem, o vídeo de 16 segundos e o payload limitado a `ready_for_review`, com Instagram `pending` e os demais canais `blocked`.

## Reconferência somente leitura — 19/08/2026, 21:40 BRT

Uma nova consulta somente leitura confirmou `enabled=1`, `automaticPublicationAuthorized=0`, o mesmo `taskUid` e `lastRunAt=null`. O único pacote encontrado continua sendo o histórico `kingstech-2026-08-19-night`, em estado `partial`, com uma entrega histórica no Instagram e os demais canais bloqueados. Não há pacote novo, ativo novo, entrega nova nem evidência de publicação provocada pela agenda atual.

Em paralelo, o domínio pretendido `https://kingstech-ktshield.manus.space` continua respondendo HTTP 404. Por isso, nenhuma URL externa, callback Meta, retorno Mercado Pago, perfil social ou cobrança foi alterada. A próxima evidência válida permanece a execução natural da janela de 00:00 BRT, seguida por uma consulta de banco após o término da sessão isolada.

## Reforço da instrução da sessão isolada

A instrução ativa da agenda foi refinada sem mudar cron, conectores, modo isolado ou autorização de publicação. Ela agora exige que a sessão registre a resposta do `POST` autenticado de abertura, encerre com diagnóstico se não receber `registered=true` e `packageKey`, e só então envie um único relatório autenticado com três imagens, um vídeo e entregas internas limitadas a `instagram=pending` e aos demais canais `blocked`.

> O refinamento não autoriza publicação nem altera contas, domínio, callbacks, anúncios, Meta, Mercado Pago ou cobranças. Ele apenas melhora a rastreabilidade do callback interno que já era exigido pela política.

## Verificação visual sem sessão proprietária — 19/08/2026, 21:45 BRT

A tela de login privado foi renderizada sem iniciar autenticação e apresenta corretamente o formulário de senha, os dois canais de desafio assistido e a indicação de que códigos não são enviados automaticamente. A rota da central também foi aberta sem sessão proprietária: nenhuma informação de pacote, entrega, recuperação ou operação foi exposta, porém a interface apresentou contadores vazios como se não houvesse dados, em vez de comunicar acesso negado. Essa distinção será corrigida antes de considerar a validação visual autenticada concluída.

Após a correção, a tela inicial da central apresenta somente `Verificando acesso ao console` antes de a consulta concluir; não renderiza métricas, operação, pacotes ou dados de recuperação nesse intervalo. A inspeção de rede confirmou que as duas consultas proprietárias retornam HTTP 403 sem sessão válida. A interface possui agora um estado exclusivo de acesso negado para essa resposta, com direcionamento passivo à tela de acesso privado e sem disparar qualquer autenticação.

A renderização final foi verificada em prévia sem sessão proprietária: após a resposta HTTP 403, a central apresenta o aviso `Acesso exclusivo do proprietário`, informa que nenhum dado foi carregado e oferece somente o link passivo para `Acesso privado` ou retorno ao site. Não foram expostos pacotes, métricas, entregas, operação ou fatores de recuperação.

Durante a retenção editorial, uma chamada externa sem cookie cron ao endpoint `POST /api/scheduled/content-window` retornou HTTP 403. O resultado confirma que a instrução atual de não criar pacote não relaxou a autenticação do callback.
