/**
 * Modo de lançamento simplificado do Livro de Contas.
 *
 * O produto visível é local: sem login, sem sincronização e sem backup em
 * nuvem. O código antigo de Firebase, Premium, anúncios e recursos avançados
 * continua no repositório para uma eventual retomada, mas não entra nas
 * rotas nem na navegação enquanto esta flag estiver ativa.
 *
 * Para reativar uma área, primeiro restaure sua rota em AppRoutes e seu item
 * de navegação; não basta mudar esta flag, porque Auth/Premium/Sync também
 * foram retirados do caminho normal do usuário.
 */
export const SIMPLE_LOCAL_MODE = true;

export const HIDDEN_SIMPLE_FEATURES = [
  'login-google',
  'backup-nuvem',
  'sincronizacao',
  'premium-paywall',
  'anuncios',
  'admin-assinaturas',
  'gestor-financeiro',
  'metas',
  'valor-livre',
  'relatorios-avancados',
  'busca-global',
  'importacao-extrato-fatura-print',
  'acoes-em-massa',
  'regras-automaticas-categorizacao',
  'simulador-compra',
  'diagnosticos-sync',
];
