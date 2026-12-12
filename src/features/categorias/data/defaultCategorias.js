let n = 0;
const item = (nome, tipo, corKey, icone) => ({ nome, tipo, corKey, icone, ordem: n++ });

/**
 * Categorias iniciais do app simplificado: poucas, claras e editáveis.
 * São criadas somente quando ainda não existe nenhuma categoria; usuários
 * existentes mantêm exatamente as categorias que já tinham.
 */
export const DEFAULT_CATEGORIAS = [
  item('Salário', 'receita', 'verde', 'wallet'),
  item('Renda extra', 'receita', 'verdeClaro', 'trendingUp'),
  item('Outras receitas', 'receita', 'menta', 'tag'),

  item('Moradia', 'despesa', 'azul', 'home'),
  item('Contas da casa', 'despesa', 'dourado', 'zap'),
  item('Mercado e alimentação', 'despesa', 'verdeClaro', 'shoppingBasket'),
  item('Transporte', 'despesa', 'cinza', 'car'),
  item('Saúde', 'despesa', 'menta', 'heartPulse'),
  item('Família e filhos', 'despesa', 'roxo', 'sparkles'),
  item('Lazer', 'despesa', 'violeta', 'clapperboard'),
  item('Outras despesas', 'despesa', 'cinza', 'tag'),
];
