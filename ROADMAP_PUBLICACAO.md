# Roadmap de publicação — Livro de Contas

Última revisão: 15/12/2026

## Decisão de lançamento

Publicar primeiro uma versão **gratuita, local e simples**:

- sem login;
- sem sincronização ou backup automático em nuvem;
- sem anúncios;
- sem compras no aplicativo;
- sem analytics ou crash reporting na build Android;
- backup manual por arquivo;
- navegação essencial: Início, Contas, Planejar e Opções.

Recursos antigos de Premium, anúncios, login, nuvem e relatórios avançados
não fazem parte desta versão. Reativar qualquer um deles exige nova decisão,
revisão de privacidade, Segurança dos dados, textos da loja e testes.

## Estado técnico conferido

- [x] Tema livro-caixa e navegação simples publicados na branch principal.
- [x] Target SDK Android 36.
- [x] SDKs nativos de AdMob, Firebase Authentication, Crashlytics e Google
      Play Billing removidos do pacote Android.
- [x] Permissão de internet e identificação de anúncios removidas do
      manifesto Android.
- [x] Documentos principais de lançamento alinhados ao produto local.
- [ ] Confirmar lint, testes, build Android e auditoria do bundle na versão
      candidata final.
- [ ] Gerar AAB assinado na máquina que guarda a chave.
- [ ] Testar instalação limpa e fluxos principais em Android real.

## Bloqueadores de lançamento

1. **Conta e ficha da Play Console**
   - Confirmar conta, pacote `com.contafechada.app`, e-mail de suporte e
     URLs públicas de privacidade/termos.
   - Preencher descrição, categoria, classificação, público-alvo,
     declaração de anúncios e Segurança dos dados.
   - Preparar ícone, gráfico de destaque e capturas atuais sem dados reais.

2. **Build candidata**
   - Definir versão de lançamento e incrementar `versionCode`.
   - Gerar AAB assinado sem criar uma nova chave para atualização.
   - Conferir permissões, SDKs e conteúdo do AAB final.
   - Atualizar ou retirar o APK de download web desatualizado.

3. **Teste real**
   - Instalar a build candidata em Android real.
   - Criar, editar e excluir lançamentos; fechar/reabrir; reiniciar o
     aparelho; exportar e restaurar backup.
   - Conferir modo claro/escuro, tela pequena, fonte ampliada, ícone e
     tela inicial.
   - Não publicar com perda, substituição ou duplicação de dados.

4. **Teste fechado, se exigido**
   - Conta pessoal criada após 13/11/2023 pode precisar de 12 testadores
     participando continuamente por 14 dias antes da produção.
   - Coletar retorno real e corrigir bloqueadores antes de pedir produção.

## Depois do lançamento

Somente depois de validar uso real, decidir se vale adicionar premium,
relatórios, nuvem ou outros recursos. Nenhum desses itens deve atrasar a
primeira versão simples.
