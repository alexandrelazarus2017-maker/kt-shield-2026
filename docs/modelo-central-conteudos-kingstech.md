# Modelo da central de conteúdos — KingsTech

## Objetivo

A central organiza cada janela de divulgação como um **pacote de conteúdo**. Um pacote reúne a pauta, o texto principal, três referências de imagem, o vídeo complementar quando aplicável, os canais de destino e o resultado de cada tentativa de publicação. Arquivos de mídia permanecem em armazenamento de objetos; o banco registra apenas URLs, ordem e metadados operacionais.

## Entidades propostas

| Entidade | Finalidade | Dados essenciais |
| --- | --- | --- |
| Pacote de conteúdo | Representa uma das quatro janelas diárias | Chave, horário previsto em UTC, janela editorial, título, legenda, estado e criador |
| Ativo de mídia | Mantém a ordem dos três visuais e do vídeo da manhã | Tipo, posição, URL de armazenamento, texto alternativo e estado de validação |
| Entrega por canal | Registra o resultado individual por rede social | Canal, estado, horário, URL externa quando houver e motivo de bloqueio ou falha |
| Configuração de operação | Registra os limites da política autorizada | Fuso, quatro janelas, três imagens por pacote, vídeo pela manhã e publicação automática autorizada |

## Estados operacionais

| Entidade | Estados |
| --- | --- |
| Pacote de conteúdo | `draft`, `queued`, `ready`, `publishing`, `published`, `partial`, `blocked`, `failed` |
| Ativo de mídia | `pending`, `ready`, `rejected` |
| Entrega por canal | `pending`, `published`, `skipped`, `blocked`, `failed` |

## Regras invariáveis

Cada pacote deve conter exatamente três imagens antes de ser considerado pronto. A janela identificada como manhã também exige um vídeo pronto. Uma entrega pode ser marcada como publicada somente após existir referência externa retornada pelo canal; falhas e bloqueios permanecem visíveis no histórico. Canais sem conexão ou sem capacidade confirmada são registrados como bloqueados, jamais tratados como publicados.

> O modelo não altera o bloqueio comercial: não armazena dados de pagamento, não cria cobranças e não modifica callbacks, domínios ou integrações de recebimento.
