# KT-Shield 2026 — Resumo executivo

## Cover
KT-Shield 2026
Resumo executivo da plataforma antifraude da KingsTech
Sentinel Atelier · Gold on Black · 16 de agosto de 2026

## Slide 1
### Segurança orientada por evidências, não por acusações

- O KT-Shield organiza sinais de risco, eventos de pagamento e evidências operacionais para apoiar decisões humanas.
- A proposta combina prevenção, gestão de chargeback, governança de integrações e contratação assistida.
- O produto não é autoridade pública, seguradora, tribunal ou garantia de recebimento.

## Slide 2
### 23 ferramentas formam um sistema modular

| Frente | Ferramentas | Papel executivo |
|---|---|---|
| Risco e prevenção | 1. Contexto de risco transacional · 2. Detecção de anomalias · 3. Alerta e classificação de risco | Organizar sinais e priorizar revisão humana |
| Pagamentos e disputas | 4. Verificação de pagamento · 5. Gestão de chargeback · 6. Assinaturas recorrentes · 7. Webhook seguro · 8. Deduplicação e idempotência | Correlacionar estados oficiais e preservar evidências |
| Comercial e contratação | 9. Promoção de lançamento · 10. Teste de Stress · 11. Contratação assistida · 12. Cadastro, aceite e consentimentos | Apoiar oferta, aceite e ativação controlada |

## Slide 3
### Risco e prevenção começam com contexto explicável

- **Contexto de risco transacional:** reúne valor, frequência, histórico permitido, resposta do provedor e divergências observáveis.
- **Detecção de anomalias:** identifica desvios de padrão sem concluir que o cliente é fraudador.
- **Alerta e classificação de risco:** ordena prioridades de verificação e mostra os sinais que motivaram o alerta.
- Saída: evidências, nível de atenção e recomendação de revisão — nunca sentença automática.

## Slide 4
### Pagamentos e chargeback precisam de fonte oficial

- **Verificação de pagamento:** distingue pendente, aprovado, recusado, cancelado, estornado e em disputa.
- **Gestão de chargeback:** reúne identificadores, aceite, comunicação e evidências para análise do comerciante.
- **Assinaturas recorrentes:** controla adesão, ciclos e cancelamento; permanece bloqueada para produção até os gates.
- **Webhook seguro + idempotência:** autenticam eventos e evitam duplicidade, replay e ativações repetidas.

## Slide 5
### A contratação foi desenhada para permanecer sob controle

- **Promoção de lançamento:** controla as 100 primeiras adesões e o desconto posterior, sem contar visitas ou tentativas recusadas.
- **Teste de Stress de 2 horas:** diagnóstico inicial gratuito, sem conversão automática em assinatura.
- **Contratação assistida:** o cliente manifesta interesse; o proprietário revisa, autoriza e só então envia cobrança oficial.
- **Cadastro, aceite e consentimentos:** preservam a versão apresentada e separam contrato, privacidade, marketing e integrações.

## Slide 6
### Integrações ampliam o alcance sem ampliar o risco

- **Integração Mercado Livre:** conecta operações autorizadas mediante OAuth e escopos corretos.
- **Integração Meta/WhatsApp:** apoia atendimento e eventos autorizados com assinatura e idempotência.
- **Verificação de identidade e KYC:** capacidade futura, condicionada a finalidade, fornecedor, base legal e revisão.
- **Histórico pseudonimizado por comerciante:** conceito limitado ao ambiente autorizado do próprio comerciante; não cria lista global.
- **Cooperação institucional:** hipótese futura e separada, dependente de fonte oficial, convênio e procedimento legal; não faz policiamento privado.

## Slide 7
### Governança fecha o ciclo operacional

- **KingsTech Control / Control Plane:** administra integrações, pedidos, permissões, gates e auditoria.
- **Secure Showcase:** divulga produtos autorizados sem expor scores, compradores ou evidências privadas.
- **Privacidade, consentimento e direitos:** separa finalidades, bases legais, retenção e solicitações dos titulares.
- **Auditoria e segurança operacional:** preserva versões, autorizações, HMAC, anti-replay, segregação e logs sem segredos.

## Slide 8
### Os aplicativos móveis são extensões planejadas

- **KingsTech Control móvel:** painel privado para alertas, revisão de intenções, autorizações e auditoria do proprietário.
- **KT-Shield Lite:** acesso móvel opcional para clientes consultarem alertas e o próprio ambiente.
- Ambos dependem de API móvel, autenticação reforçada, testes e distribuição segura.
- O aplicativo móvel não elimina a revisão humana nem libera decisões financeiras irreversíveis.

## Slide 9
### Três camadas de IA trabalham como um piloto comparativo

| Camada | Função | Saída |
|---|---|---|
| **Threat Collector** | Monitora fontes públicas permitidas e organiza novos padrões de fraude, phishing e chargeback | Artefatos, fontes, data e sinais observáveis |
| **Deterministic Analyst** | Analisa sinais com regras determinísticas, rastreáveis e reproduzíveis | Explicação, evidências, incertezas e classificação de apoio |
| **LLM Analyst** | Faz análise contextual independente e compara sua leitura com a análise determinística | Segunda opinião, divergências e recomendação de revisão |

- A divergência entre analisadores aumenta a prioridade de revisão humana.
- Nenhuma camada aprova ou recusa cobrança, bloqueia pessoas ou acusa alguém automaticamente.

## Slide 10
### Estado atual: piloto técnico, contratação assistida e gates abertos

- As 23 ferramentas estão catalogadas; parte está implementada e testada, parte preparada e parte planejada.
- As 3 camadas de IA estão implementadas no piloto não financeiro, com atualização controlada e sem alteração automática de regras produtivas.
- O checkout automático, a cobrança produtiva e a fidelidade dependem de revisão jurídica formal, validação completa do provedor e autorização manual do proprietário.
- A operação mantém a identidade **Gold on Black**, foco brasileiro inicial e compromisso com custo operacional zero quando tecnicamente possível.

> **Mensagem executiva:** o KT-Shield 2026 é uma plataforma modular de apoio à decisão antifraude, gestão de disputas e governança operacional; seus alertas orientam revisão humana e não substituem o comerciante, o provedor de pagamentos ou as autoridades competentes.
