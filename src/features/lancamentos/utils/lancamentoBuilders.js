import { shiftMonthKey, clampDayToMonth } from '../../../utils/monthKey.js';
import { slugify } from '../../../utils/slugify.js';

// Funções puras de montagem de lançamentos, separadas do serviço Firebase
// para o modo local não carregar a nuvem só para parcelar/importar.

export function buildParcelamentoItems({ tipo, descricao, valorTotal, numParcelas, dataVencimento, categoriaId, observacoes }) {
  const parcelamentoId = crypto.randomUUID();
  const [ano, mes, dia] = dataVencimento.split('-').map(Number);
  const mesInicial = `${ano}-${String(mes).padStart(2, '0')}`;

  const valorParcela = Math.round((valorTotal / numParcelas) * 100) / 100;
  const valorUltima = Math.round((valorTotal - valorParcela * (numParcelas - 1)) * 100) / 100;

  const itemsById = {};
  for (let i = 0; i < numParcelas; i++) {
    const monthKey = shiftMonthKey(mesInicial, i);
    const diaClamped = clampDayToMonth(monthKey, dia);
    itemsById[`${parcelamentoId}_${i + 1}`] = {
      tipo,
      descricao: descricao?.trim() ? `${descricao.trim()} (${i + 1}/${numParcelas})` : `Parcela ${i + 1}/${numParcelas}`,
      valor: i === numParcelas - 1 ? valorUltima : valorParcela,
      dataVencimento: `${monthKey}-${String(diaClamped).padStart(2, '0')}`,
      dataPagamento: null,
      status: 'pendente',
      observacoes: observacoes ?? null,
      categoriaId: categoriaId ?? null,
      parcelamentoId,
      parcelaAtual: i + 1,
      totalParcelas: numParcelas,
    };
  }

  return { parcelamentoId, itemsById };
}


function importDocId(item) {
  const valorCentavos = Math.round(item.valor * 100);
  return `imp-${slugify(`${item.dataVencimento}-${item.descricao}-${valorCentavos}`)}`;
}

/**
 * Pure doc-building step for a fatura/statement import — given the parsed
 * items and the set of doc ids that already exist in the target collection,
 * returns what still needs writing. Extracted so the Gestor Financeiro's own
 * import (a separate collection) can reuse the exact same parcela-expansion
 * rules instead of duplicating them.
 *
 * A fatura only shows the installment due *this* period, so when a line
 * carries parcela info (e.g. "2/10") the remaining future installments
 * (3/10 .. 10/10) are generated too, exactly like the manual "Parcelado"
 * flow. Every installment of the same purchase shares one
 * `${parcelamentoId}_${n}` id (derived from the description), so
 * re-importing this or a later fatura for the same purchase can't
 * duplicate what's already there.
 */
export function buildImportPayload(itens, idsExistentes) {
  const novos = {};
  let totalConsiderados = 0;

  for (const item of itens) {
    if (item.parcelaAtual && item.totalParcelas) {
      const parcelamentoId = `imp-${slugify(item.descricao)}`;
      const [ano, mes, dia] = item.dataVencimento.split('-').map(Number);
      const mesAtualKey = `${ano}-${String(mes).padStart(2, '0')}`;

      for (let n = item.parcelaAtual; n <= item.totalParcelas; n++) {
        totalConsiderados++;
        const id = `${parcelamentoId}_${n}`;
        if (idsExistentes.has(id) || novos[id]) continue;

        const monthKey = shiftMonthKey(mesAtualKey, n - item.parcelaAtual);
        const diaClamped = clampDayToMonth(monthKey, dia);
        const isAtual = n === item.parcelaAtual;

        novos[id] = {
          tipo: item.tipo,
          descricao: `${item.descricao} (${n}/${item.totalParcelas})`,
          valor: item.valor,
          dataVencimento: `${monthKey}-${String(diaClamped).padStart(2, '0')}`,
          dataPagamento: isAtual ? item.dataVencimento : null,
          status: isAtual ? (item.tipo === 'despesa' ? 'pago' : 'recebido') : 'pendente',
          observacoes: null,
          categoriaId: item.categoriaId ?? null,
          parcelamentoId,
          parcelaAtual: n,
          totalParcelas: item.totalParcelas,
        };
      }
    } else {
      totalConsiderados++;
      const id = importDocId(item);
      if (idsExistentes.has(id) || novos[id]) continue;
      novos[id] = {
        tipo: item.tipo,
        descricao: item.descricao,
        valor: item.valor,
        dataVencimento: item.dataVencimento,
        dataPagamento: item.dataVencimento,
        status: item.tipo === 'despesa' ? 'pago' : 'recebido',
        observacoes: null,
        categoriaId: item.categoriaId ?? null,
      };
    }
  }

  return { novos, totalConsiderados };
}

