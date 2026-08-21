# Padrões legítimos de plataformas antifraude e e-commerce

**Status:** pesquisa comparativa para orientar o KT-Shield 2026. Este documento não é parecer jurídico nem copia termos de terceiros; ele transforma padrões públicos em requisitos internos de projeto.

## Conclusões comparativas

| Padrão observado | Evidência pública | Aplicação segura ao KT-Shield |
|---|---|---|
| Consentimento e adesão expressos | A Signifyd estrutura o uso por aceite, registro ou ordem comercial e exige autoridade para vincular a empresa aos termos.[1] | Manter aceite separado para contrato, privacidade, integrações, marketing e Secure Showcase; registrar versão e timestamp. |
| Escopo de serviço e limites definidos | A Signifyd diferencia serviço de triagem, dados enviados, recomendações e limites da assinatura.[1] | Definir claramente que o KT-Shield é uma camada de apoio à decisão e não promete impedir toda fraude ou substituir o vendedor. |
| Revisão humana para reduzir falsos positivos | A ClearSale descreve abordagem combinando IA, estatística e analistas especializados, além de revisão de transações suspeitas.[2] | Introduzir fila de revisão, motivo do alerta, possibilidade de contestação e decisão do vendedor antes de bloquear uma operação. |
| Integrações padronizadas e observabilidade | A ClearSale oferece API, módulos e dashboard, com integração progressiva a plataformas de comércio.[2] | Manter conectores isolados por vendedor, modo observação inicial, logs correlacionados, idempotência e health checks sem expor dados privados. |
| Regras de elegibilidade e cobertura delimitadas | A Signifyd define transação elegível, prazos de notificação, créditos e exclusões em políticas específicas.[1] | Separar alerta antifraude de promessa de ressarcimento; documentar eventos, prazos, exclusões e responsabilidades antes de qualquer garantia comercial. |
| Minimização e governança de dados | A LGPD define controlador, operador, consentimento, tratamento, anonimização e relatório de impacto.[3] | Criar inventário de dados, finalidade, retenção, base legal, acesso administrativo, eliminação e registro de incidentes; não coletar localização ou titularidade de linha sem base legal e necessidade demonstrada. |

## Requisitos incorporados ao produto

O KT-Shield deve operar com uma máquina de estados explícita: `observed`, `review_required`, `approved`, `declined`, `appealed`, `resolved` e `expired`. Nenhuma transição financeira ou bloqueio irreversível deve ocorrer apenas por score; cada alerta precisa de `tenantId`, `sellerId`, `eventId`, origem, timestamp UTC, versão da regra, evidências minimizadas e trilha de auditoria.

A integração deve começar em modo observação por vendedor. O sistema deve aceitar eventos duplicados sem duplicar efeitos, tolerar eventos fora de ordem por meio de versionamento ou timestamp, e manter um caminho de reprocessamento administrativo. A ativação produtiva exige gates independentes para credenciais, webhook verificado, persistência, revisão do Control Plane, revisão jurídica e confirmação das regras comerciais.

A comunicação comercial deve utilizar “sinal”, “alerta”, “recomendação” ou “possível risco”, evitando “fraude confirmada”, “proteção absoluta” ou “prejuízo zero”. Qualquer promessa de reembolso, garantia financeira ou cobertura de chargeback precisa de política específica, preço, elegibilidade e revisão jurídica própria.

## Limites e decisões ainda externas

A pesquisa não autoriza copiar marcas, cláusulas, código ou modelos de terceiros. Também não confirma que a KingsTech possa oferecer garantia de chargeback, tratamento de localização, verificação de titularidade de linha ou qualquer decisão automatizada sem análise de base legal, necessidade, proporcionalidade e direitos do titular. Esses pontos permanecem como decisões do proprietário e de profissional jurídico habilitado.

## Referências

[1]: https://www.signifyd.com/tos/ "Signifyd — Terms of Service"

[2]: https://www.clear.sale/fraud-protection "ClearSale — Ecommerce Fraud Protection"

[3]: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm "Planalto — Lei Geral de Proteção de Dados Pessoais"
