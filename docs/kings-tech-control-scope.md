# KingsTech Control — escopo administrativo privado

O **KingsTech Control** é o aplicativo móvel privado do gestor da KingsTech. Ele não é um aplicativo para clientes, não deve ser distribuído publicamente e não substitui o site de atendimento e contratação.

| Módulo | Usuário | Função | Limite |
|---|---|---|---|
| Clientes e planos | Gestor autenticado | Consultar adesões aprovadas, planos e estados | Não criar clientes fictícios nem alterar pagamento sem fluxo autorizado |
| Métricas | Gestor autenticado | Acompanhar agregações por plano e evolução mensal | Não exibir números simulados ou dados pessoais desnecessários |
| Integrações | Gestor autenticado | Visualizar estado seguro de Meta, Mercado Livre e Mercado Pago | Não revelar segredos nem ativar integração sem confirmação |
| Secure Showcase | Gestor autenticado | Revisar, publicar, pausar e remover ofertas autorizadas | Nunca mostrar score, evidência antifraude ou comprador |
| Alertas operacionais | Gestor autenticado | Receber avisos de falha, fila, indisponibilidade ou revisão necessária | Não transformar alerta em decisão automática irreversível |
| Estado seguro | Gestor autenticado | Ver flags, bloqueios e pendências de autorização | Ações críticas exigem rota server-side, confirmação e auditoria |

O **KT-Shield 2026 Lite** é uma superfície separada, destinada aos clientes. Ele não acessa o KingsTech Control, não administra outros vendedores e não pode alterar integrações, preços, regras antifraude, pagamentos ou publicações. O cliente permanece com o site como canal principal e pode usar o Lite apenas como alternativa móvel para acompanhar sua própria operação e receber alertas autorizados.

A implementação produtiva do KingsTech Control ainda depende de autenticação móvel conectada ao backend e de um canal privado de distribuição Android. A implementação produtiva do Lite depende de autenticação por cliente, isolamento por tenant, notificações e revisão de privacidade. Este documento não autoriza nenhuma integração externa nem contém credenciais.
