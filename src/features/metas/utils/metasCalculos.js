// Cálculos puros de metas, sem Firebase.

export function calcularAporteAutomatico(meta, lancamentos, fechamento) {
  const automation = meta.aporteAutomatico;
  if (!automation?.tipo || automation.tipo === 'nenhum') return 0;
  if (automation.tipo === 'fixo') return Math.max(0, Number(automation.valor) || 0);
  if (automation.tipo === 'percentual_receita') {
    const income = lancamentos.filter((item) => item.tipo === 'receita' && ['recebido', 'pago'].includes(item.status))
      .reduce((sum, item) => sum + Number(item.valor || 0), 0);
    return income * Math.max(0, Number(automation.valor) || 0) / 100;
  }
  if (automation.tipo === 'saldo_fechamento' && fechamento?.status === 'fechado') {
    return Math.max(0, Number(fechamento.saldoReal) || 0);
  }
  return 0;
}


export function preverConclusaoMeta(meta, aporteMensal, monthKey) {
  const remaining = Math.max(0, Number(meta.valorAlvo || 0) - Number(meta.valorAtual || 0));
  if (remaining === 0) return monthKey;
  if (aporteMensal <= 0) return null;
  const months = Math.ceil(remaining / aporteMensal);
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(year, month - 1 + months, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}
