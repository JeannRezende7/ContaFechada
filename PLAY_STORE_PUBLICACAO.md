# Material da Google Play — Livro de Contas

Última revisão: 15/12/2026

## Produto de lançamento

- Nome: **Livro de Contas**
- Pacote: `com.contafechada.app`
- Categoria sugerida: Finanças
- Modelo: gratuito, local e simples
- Sem login, sem nuvem, sem anúncios, sem compras no aplicativo e sem
  analytics/crash reporting na build Android de lançamento
- Backup somente manual, por arquivo exportado e restaurado pelo usuário

Os SDKs nativos de anúncios, login Firebase, Crashlytics e Google Play Billing
foram removidos do pacote Android. Código antigo de recursos ocultos pode
continuar no repositório para estudo futuro, mas não deve entrar nas rotas,
na navegação nem no bundle Android sem uma nova revisão completa de
privacidade, Segurança dos dados e políticas da loja.

## Descrição curta

Controle as contas do mês num livro-caixa simples, sem login e sem nuvem.

## Descrição completa

**Suas contas do mês, como num livro-caixa de verdade.**

O Livro de Contas foi feito para quem recebe salário, paga as contas fixas e
precisa enxergar, sem complicação, quanto sobra no mês. Nada de cadastro,
nada de senha e nada de anúncio: você abre e usa.

- **Meses como capítulos** — cada mês é uma página do seu livro, com papel
  pautado e carimbos de status.
- **Início** — veja quanto entrou, quanto já saiu e quanto resta.
- **Contas** — lance suas contas e marque o que já foi pago.
- **Planejar** — escolha a categoria e quanto pretende gastar nela.
- **Categorias** — ajuste as categorias do seu jeito, dentro das Opções.

**Seus dados ficam no seu celular**

O Livro de Contas funciona localmente: sem login, sem conta e sem enviar suas
anotações financeiras para a nuvem.

**Backup manual, sob seu controle**

Exporte um arquivo de backup e guarde onde preferir. Para trocar de celular
ou reinstalar o aplicativo, importe o arquivo e continue de onde parou.

**Importante:** exporte um backup antes de desinstalar o aplicativo ou trocar
de celular. Sem o arquivo de backup, não há como recuperar os lançamentos.

## Declarações da loja

- **Contém anúncios:** Não.
- **Compras no aplicativo:** Não.
- **Conta obrigatória:** Não.
- **Coleta ou compartilhamento de dados:** Não, desde que a build enviada
  continue sem SDKs de anúncios, login, analytics, crash reporting ou nuvem.
- **Criptografia em trânsito:** Não se aplica aos dados financeiros, porque
  eles não saem do aparelho automaticamente.
- **Exclusão de dados:** o usuário pode apagar os dados no aplicativo ou
  desinstalar o aplicativo. Backups exportados ficam sob controle do usuário.

Antes de enviar, conferir essas respostas contra o AAB final e contra as
perguntas vigentes na Play Console.

## Pendências antes do envio

- [ ] Informar e-mail de suporte real e monitorado.
- [ ] Publicar a Política de Privacidade numa URL pública e estável.
- [ ] Publicar os Termos de Uso numa URL pública e estável, se forem
      informados na ficha.
- [ ] Gerar o AAB assinado na máquina que guarda a chave de assinatura.
- [ ] Testar a build de lançamento em Android real: instalação limpa,
      persistência, backup/restauração, modo escuro, tela pequena, ícone e
      tela inicial.
- [ ] Preparar ícone da loja, gráfico de destaque e capturas atuais de
      Início, Contas e Planejar, sem dados pessoais.
- [ ] Preencher classificação indicativa, público-alvo e demais declarações.
- [ ] Confirmar o tipo de conta no Play Console. Conta pessoal criada após
      13/11/2023 pode exigir teste fechado com 12 testadores por 14 dias
      antes da produção.
- [ ] Atualizar o APK de download web ou retirar essa oferta se ela não for
      mantida sincronizada com a versão publicada.

## Notas sugeridas da primeira versão

Primeira versão pública do Livro de Contas: controle simples das contas do
mês em formato de livro-caixa, funcionando localmente no celular, sem login,
sem anúncios e com backup manual por arquivo.
