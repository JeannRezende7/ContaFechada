import { describe, expect, it } from 'vitest';
import { createWebLocalStore } from './webLocalStore.js';

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

describe('webLocalStore', () => {
  it('persiste localmente e faz ida e volta de backup manual', async () => {
    const first = createWebLocalStore(memoryStorage());
    await first.put('categorias', { nome: 'Mercado', tipo: 'despesa' }, { id: 'mercado' });
    await first.put('lancamentos', {
      tipo: 'despesa', descricao: 'Mercado do mês', valor: 350.25,
      dataVencimento: '2026-12-10', status: 'pendente', categoriaId: 'mercado',
    }, { id: 'conta-1' });
    await first.put('lancamentos', {
      tipo: 'receita', descricao: 'Salário', valor: 4900,
      dataVencimento: '2026-12-05', status: 'recebido', categoriaId: null,
    }, { id: 'salario-1' });

    const backup = await first.exportSnapshot();
    const restored = createWebLocalStore(memoryStorage());
    const result = await restored.importSnapshot(backup);

    expect(result.imported).toBe(3);
    expect(result.summary).toMatchObject({
      records: 3,
      incomeTotal: 4900,
      expenseTotal: 350.25,
      balance: 4549.75,
    });
    expect(await restored.list('lancamentos')).toEqual(backup.lancamentos);
    expect(await restored.get('categorias', 'mercado')).toMatchObject({ nome: 'Mercado' });
  });

  it('rejeita backup inválido sem apagar os dados atuais', async () => {
    const store = createWebLocalStore(memoryStorage());
    await store.put('lancamentos', { descricao: 'Atual', valor: 10 }, { id: 'atual' });

    await expect(store.importSnapshot({ lancamentos: [{ descricao: 'sem id' }] }))
      .rejects.toThrow('Registro inválido');
    expect(await store.list('lancamentos')).toEqual([
      expect.objectContaining({ id: 'atual', descricao: 'Atual' }),
    ]);
  });
});
