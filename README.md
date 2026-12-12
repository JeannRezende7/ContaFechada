# Livro de Contas — gestor financeiro em livro-caixa simples e local

Aplicativo de organização financeira pessoal com temática de livro-caixa:
meses como capítulos, contas como linhas pautadas e status como carimbos
(PAGO, VENCE HOJE, ATRASADO, A PAGAR, MÊS FECHADO).

A versão atual é propositalmente simples, pensada para uso no Android:

- **Sem login**: abrir o app cai direto no uso.
- **Sem nuvem e sem sincronização**: os dados ficam neste aparelho
  (SQLite no Android; armazenamento local do navegador na versão web).
- **Backup manual por arquivo**: em **Opções**, salve uma cópia onde quiser
  (Drive, e-mail, outro aparelho) e restaure quando precisar. A restauração
  pede confirmação e oferece salvar um backup atual antes de substituir.
- **Essencial visível**: Início, Contas, Planejar o mês, Categorias e Opções.
- Primeiro uso com categorias simples e editáveis, sem dados fictícios.

## Stack

- React 18 + Vite + Tailwind CSS
- Capacitor para Android, com SQLite local
- PWA/Netlify para a versão web local

## Como rodar

```bash
npm install
npm run dev
```

Não é necessário configurar Firebase nem variáveis de ambiente para usar o
app simplificado.

```bash
npm run lint
npm test
npm run build          # web
npm run build:android  # bundle do Android (Vite)
```

Alguns testes antigos de recursos ocultos ainda importam módulos Firebase;
para rodar a suíte completa localmente, use variáveis `VITE_FIREBASE_*`
fictícias apenas para inicialização dos testes.

## Recursos ocultos

O código antigo não foi apagado em massa. Login Google, backup em nuvem,
sincronização, Premium/paywall, anúncios, admin, gestor, metas, valor livre,
relatórios avançados, busca global, importação de extrato/fatura/print, ações
em massa, regras automáticas, simulador de compra e diagnósticos saíram das
rotas e da navegação. A lista e o caminho de reativação estão documentados em
`src/config/simpleApp.js`.

Reativar um recurso exige restaurar rota/navegação e revisar Auth, Premium e
Sync correspondentes — não basta mudar uma flag.

## Backup e dados existentes

- Android: exportação/restauração usa o snapshot local existente, com
  conferência de integridade antes e depois da importação.
- Web: o mesmo formato de arquivo é salvo no armazenamento local do navegador.
- Bancos locais existentes continuam abrindo; a simplificação não remove
  migrações nem apaga dados de quem já usa.
- Antes de desinstalar ou trocar de aparelho, salve um backup fora do celular.
  Sem o arquivo, dados somente locais podem não ser recuperados.

## Lançamento

O APK/AAB de publicação deve ser gerado na máquina que guarda a chave de
assinatura, atualizando também o download web se ele continuar sendo usado.
Não gere uma nova chave para uma atualização: isso impede instalar por cima
da versão anterior preservando os dados.
