# KingsTech Control — build móvel privado

## Escopo

O **KingsTech Control** é um aplicativo administrativo privado, exclusivo do gestor KingsTech. Ele não será distribuído aos clientes. O **KT-Shield 2026 Lite** é um produto móvel separado, destinado aos clientes, e não compartilha as permissões administrativas do Control.

## Estado atual

A demo Expo do KingsTech Control foi atualizada com a coroa oficial KingsTech, nome e descrição de painel privado. A validação TypeScript e o bundle Expo foram concluídos, e um pacote fonte reproduzível foi preservado fora do projeto web como `kings-tech-control-source.zip`. O pacote fonte não é um APK instalável.

O ambiente atual não possui Android SDK/adb nem uma credencial de serviço de build remoto configurada. Por isso, não é correto anunciar um APK, link de download ou instalação em aparelho como se já estivesse validado.

## Caminhos de distribuição privada

O caminho local exige Android SDK, ferramentas de build e validação em um aparelho do gestor. O caminho remoto exige uma conta/configuração de build Expo/EAS e posterior instalação controlada do APK ou AAB. Em ambos os casos, o artefato deve ser testado antes de ser usado como ferramenta de gestão.

A distribuição deve permanecer restrita ao gestor, com autenticação server-side, sem segredos no bundle e com ações críticas protegidas no servidor. O aplicativo não deve conter tokens de Mercado Pago, Mercado Livre, Meta ou qualquer credencial de produção.

## Pendências

Continuam pendentes a geração do APK/AAB nativo, a validação em aparelho Android, a definição do canal privado e a autenticação móvel produtiva conectada ao backend. Essas etapas não bloqueiam a divulgação web do KT-Shield 2026, mas bloqueiam a promessa de um aplicativo administrativo instalável.

© 2026 KingsTech Technology & Security. Todos os direitos reservados. / All rights reserved.
