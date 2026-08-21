# Plano de fechamento para lançamento — KT-Shield 2026

## Princípio de lançamento

O caminho adequado é concluir primeiro tudo o que é **interno, verificável e reversível**, e somente depois acionar etapas que dependem de serviços externos ou criam consequência comercial. Isso reduz retrabalho, preserva a auditoria e impede que a busca por receita antecipe cobrança, publicação ou migração sem as validações já definidas.

> A estratégia abaixo é operacional, não uma previsão de receita. Qualquer ativação de cobrança continua condicionada ao evento Meta real e à confirmação comercial explícita do proprietário.

| Grupo | Situação atual | Condição para concluir |
|---|---|---|
| Site e console privado | Base funcional publicada no domínio atual; testes, tipos e build validados. | Continuidade de validações internas e sessão proprietária real para testes visuais finais. |
| Conteúdo institucional | Criativos e vídeo revisado disponíveis apenas internamente; agenda em retenção. | Nova orientação para criar pacote ou anexar mídia, seguida de aprovação humana antes de qualquer divulgação. |
| Meta e caixa de entrada | Callback e controles internos implementados; o painel de desenvolvedor exige confirmação de conta por atividade incomum. | Confirmação legítima concluída pelo titular, seguida de evento real não processante no ambiente externo, sem alterar cobrança. |
| Mercado Pago | Credenciais e gates técnicos verificados; modo assistido. | Evento Meta real e confirmação comercial explícita antes de qualquer processamento real. |
| Facebook e demais redes | Materiais preparados; publicação e ajustes externos pendentes. | Sessão/permissão verificável e confirmação específica para cada ação pública. |
| Domínio | Endereço atual publicado; subdomínio desejado indisponível. | Retorno da plataforma sem custo ou decisão futura sobre domínio próprio. |

## Sequência recomendada

| Etapa | Ação | Critério de saída | Risco controlado |
|---|---|---|---|
| 1. Fechamento interno | Validar o console em sessão proprietária real, incluindo carregamento, sucesso e erro; registrar fatores físicos quando o proprietário decidir fazê-lo. | Evidência de acesso privado e ações críticas protegidas. | Nenhuma conta externa ou cobrança. |
| 2. Preparação de lançamento | Reexaminar a política de conteúdo retida e decidir, por instrução explícita, se será criado somente pacote interno ou se haverá uma ação pública específica. | Pacote aprovado ou retenção formal mantida. | Sem publicação automática. |
| 3. Validação Meta | Acionar e receber um evento real não processante no webhook, verificando a caixa de entrada assistida. | Evento autenticado registrado. | Sem resposta automática ou cobrança. |
| 4. Liberação comercial | Revisar os gates do Mercado Pago e, somente com confirmação explícita, habilitar o primeiro fluxo comercial controlado. | Teste controlado documentado e checkpoint publicado. | Cobrança permanece desligada até autorização. |
| 5. Divulgação pública | Publicar somente ativos e canais explicitamente aprovados, registrando permalinks e estados. | Evidência de cada publicação aprovada. | Sem URL até domínio definitivo validado. |
| 6. Migração de domínio | Quando houver domínio disponível, validar HTTPS e migrar Meta, Mercado Pago e links em ordem. | Continuidade confirmada dos callbacks. | Nenhuma troca antecipada de URL. |

## Dependências que não devem bloquear o fechamento interno

O domínio definitivo, a publicação no Facebook, o evento Meta real, a ativação comercial e a revisão externa via Gemini são dependências externas ou condicionadas. O domínio atual publicado continua adequado para validar o callback já configurado; a migração para domínio próprio deve ocorrer apenas mais tarde, preservando os endpoints atuais até a nova origem ser validada. As dependências externas devem permanecer registradas e bloqueadas, mas não impedem o aperfeiçoamento do console, da documentação, dos testes e da governança interna.

> A confirmação de segurança exibida pela Meta não é falha do callback nem pode ser contornada. Ela precisa ser concluída pelo titular da conta de desenvolvedor antes de qualquer disparo de evento real ou mudança de configuração externa.

## Próxima decisão do proprietário

O próximo passo que muda de fato a condição de pré-lançamento é escolher qual validação externa será realizada primeiro: **evento Meta real não processante**, **validação privada do console com sessão do proprietário** ou **revisão da política de conteúdo retido**. Cada uma é independente e não exige migrar domínio ou iniciar cobranças.
