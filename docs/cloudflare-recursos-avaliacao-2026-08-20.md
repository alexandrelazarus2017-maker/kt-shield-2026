# Avaliação inicial de recursos Cloudflare para o KT-Shield 2026

## Evidências oficiais consultadas

| Recurso | Capacidades confirmadas | Relação inicial com o KT-Shield |
|---|---|---|
| Web Application Firewall (WAF) | Inspeciona requisições web e de API; oferece regras personalizadas, regras gerenciadas, rate limiting e eventos de segurança. A documentação lista regras personalizadas e uma regra de rate limiting também no plano Free. | Pode proteger um domínio próprio futuro e limitar abuso contra endpoints públicos, mas não substitui a autenticação privada, validações de webhook ou controles de aplicação existentes. |
| Turnstile | Alternativa de desafio anti-automação que pode ser incorporada sem encaminhar todo o tráfego pela CDN; a documentação descreve widgets gerenciado, não interativo e invisível. | É candidato para proteger formulários públicos de adesão, contato ou teste de estresse contra automação. Não é apropriado como substituto do login do proprietário nem deve ser usado para contornar autenticação de terceiros. |
| Cloudflare One / Access | Plataforma de Zero Trust com autenticação, autorização, políticas de acesso e logs de eventos; também inclui Tunnel para conexões de saída sem expor IP público. | Pode ser útil no futuro para acrescentar uma camada externa ao console do proprietário e a ambientes internos. Hoje duplicaria parcialmente a autenticação privada já implementada e exigiria domínio próprio e identidade configurada. |
| Workers | Plataforma serverless com APIs, cron, filas, workflows, observabilidade e armazenamento próprio. | Não é recomendada para substituir o backend Manus já publicado ou as tarefas Heartbeat existentes. Poderia ser reavaliada para serviços de borda isolados somente após domínio próprio, requisitos claros de latência e plano de operação. |

## Fontes primárias

1. Cloudflare WAF: <https://developers.cloudflare.com/waf/>
2. Cloudflare Turnstile: <https://developers.cloudflare.com/turnstile/>
3. Cloudflare One: <https://developers.cloudflare.com/cloudflare-one/>
4. Cloudflare Workers: <https://developers.cloudflare.com/workers/>
5. Guia inicial do WAF: <https://developers.cloudflare.com/waf/get-started/>
6. Provedores de identidade do Cloudflare One: <https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/>
7. Validação de servidor do Turnstile: <https://developers.cloudflare.com/turnstile/get-started/server-side-validation/>

## Pré-requisitos e cuidados confirmados

O WAF é configurado por domínio (zone) e requer uma conta Cloudflare com o domínio adicionado. A documentação também alerta que regras gerenciadas podem gerar falsos positivos; por isso, qualquer ativação futura deve começar com observação de eventos e uma regra de escopo estreito, nunca com bloqueio amplo sobre callbacks críticos.

O Access exige configurar uma organização Zero Trust e uma política de identidade. Ele pode usar o próprio Cloudflare como identidade ou PIN de uso único para e-mails aprovados, mas a adoção acrescentaria uma camada de controle diferente à recuperação multifator já projetada para o proprietário. Portanto, só deve ser considerado após domínio próprio e desenho explícito de convivência entre as duas camadas.

O Turnstile é a única opção que pode fazer sentido antes de uma migração de domínio, pois a documentação declara que ele pode ser incorporado sem enviar todo o tráfego pelo CDN. Porém, ele requer chave de site, segredo armazenado apenas no servidor e chamada obrigatória ao Siteverify em cada envio. Tokens duram cinco minutos e são de uso único. Assim, sua adoção permanece uma melhoria futura de antiabuso para formulários públicos, não uma solução para login proprietário, callback Meta ou cobrança.

## Priorização recomendada

| Prioridade | Recurso | Decisão para o estágio atual | Justificativa e condição para reavaliar |
|---|---|---|---|
| 1 — Não adotar agora | WAF, CDN e proteção DDoS por zone | **Aguardar domínio próprio.** | O WAF exige que o domínio seja adicionado como zone. Como o KT-Shield usa domínio gerenciado pela plataforma e a migração pretendida continua indisponível, não há zone controlável para configurar. Quando houver domínio próprio, iniciar apenas com regras gerenciadas, telemetria e revisão de falsos positivos. [1] [5] |
| 2 — Melhor candidata futura | Turnstile | **Planejar, mas não integrar agora.** | Pode proteger o formulário de teste de estresse e futuros contatos públicos contra spam e automação sem migrar todo o tráfego para Cloudflare. A integração só faz sentido quando o formulário estiver pronto para receber volume público e após a criação segura das chaves; a verificação sempre deve ocorrer no backend. [2] [7] |
| 3 — Camada futura do console | Cloudflare Access / Zero Trust | **Não adotar agora.** | Pode acrescentar controle de acesso externo, identidade e eventos ao console, mas também adiciona políticas e um novo fluxo de recuperação. O console já possui autenticação privada, sessão revogável, fatores de recuperação e WebAuthn; introduzir uma segunda camada antes de domínio próprio aumentaria a complexidade sem resolver o bloqueio do núcleo de inteligência. [3] [6] |
| 4 — Não substituir a arquitetura atual | Workers, Workflows, Queues, D1, R2 ou Workers AI | **Não migrar.** | Esses serviços são adequados a uma plataforma serverless própria, mas o KT-Shield já tem backend Express, banco TiDB/MySQL, armazenamento S3 e Heartbeat. Uma migração agora duplicaria infraestrutura, agendas e trilhas de auditoria, desviando do retorno verificável do teste de estresse. [4] |
| 5 — Apenas se surgir uma necessidade concreta | Tunnel, SWG, DLP, CASB, isolamento de navegador e e-mail | **Fora de escopo.** | São recursos voltados a rede, dispositivos corporativos, SaaS e navegação de equipes. Não contribuem diretamente para o site publicado, o teste de estresse ou os quatro papéis de inteligência nesta etapa. [3] |

## Conclusão operacional

O Cloudflare oferece ferramentas úteis, mas **não existe uma ferramenta que substitua o trabalho central ainda pendente**: validar o coletor, as análises A/B, o isolamento editorial e o retorno verificável do teste de estresse. A escolha de maior valor futuro é o **Turnstile**, para reduzir abuso de formulários públicos quando esse fluxo estiver realmente pronto. A escolha de maior valor após a compra de domínio próprio é o **WAF com observação inicial**, pois ele pode acrescentar proteção de borda a endpoints públicos e APIs, sem tomar decisões sobre clientes ou transações. Nenhuma dessas opções deve ser ativada antes de uma decisão explícita do proprietário.

## Limite desta nota

Esta é uma avaliação documental somente leitura. Nenhum produto foi contratado, ativado, configurado ou conectado ao domínio, ao console, ao banco de dados, a integrações Meta/Mercado Pago ou aos canais editoriais.
