import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpenCheck,
  ChevronRight,
  Download,
  HardDrive,
  Moon,
  Settings,
  Sun,
  Tag,
  Trash2,
  TriangleAlert,
  Upload,
} from 'lucide-react';
import { useConfirm, useConfirmChoice } from '../../../contexts/ConfirmContext.jsx';
import { useTheme } from '../../../contexts/ThemeContext.jsx';
import {
  clearManualLocalData,
  exportManualBackup,
  importManualBackup,
} from '../../../repositories/provider.js';
import { saveAndShareBackup } from '../services/manualBackupFile.js';
import Topbar from '../../../components/layout/Topbar.jsx';
import FeedbackMessage from '../../../components/ui/FeedbackMessage.jsx';

const LAST_BACKUP_KEY = 'contafechada:last-backup-info';

function readBackupInfo() {
  try { return JSON.parse(localStorage.getItem(LAST_BACKUP_KEY)) || null; } catch { return null; }
}

function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function countRecords(backup) {
  return Object.values(backup ?? {}).reduce(
    (total, value) => total + (Array.isArray(value) ? value.length : 0),
    0
  );
}

export default function OpcoesPage() {
  const confirm = useConfirm();
  const confirmChoice = useConfirmChoice();
  const { theme, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(null);
  const [lastBackup, setLastBackup] = useState(readBackupInfo);
  const [feedback, setFeedback] = useState(null);
  const importInputRef = useRef(null);

  async function handleExportarBackup() {
    setLoading('exportar');
    setFeedback(null);
    try {
      const data = await exportManualBackup();
      const date = new Date().toISOString().slice(0, 10);
      await saveAndShareBackup(`backup-livro-de-contas-${date}.json`, data);
      const info = {
        createdAt: new Date().toISOString(),
        size: new Blob([JSON.stringify(data)]).size,
        entries: Array.isArray(data.lancamentos) ? data.lancamentos.length : 0,
      };
      localStorage.setItem(LAST_BACKUP_KEY, JSON.stringify(info));
      setLastBackup(info);
      setFeedback({ message: 'Backup preparado. Confirme que o arquivo foi salvo fora do aplicativo.', error: false });
      return true;
    } catch (error) {
      setFeedback({ message: `Não foi possível salvar o backup: ${error.message}`, error: true });
      return false;
    } finally {
      setLoading(null);
    }
  }

  async function handleImportarBackup(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    let backup;
    try {
      backup = JSON.parse(await file.text());
    } catch {
      await confirm('Este arquivo não é um backup válido do Livro de Contas. Nenhum dado foi alterado.');
      return;
    }

    const entries = Array.isArray(backup.lancamentos) ? backup.lancamentos.length : 0;
    const choice = await confirmChoice(
      `Arquivo: ${file.name}\nTamanho: ${formatFileSize(file.size)}\nContas e receitas: ${entries}\nTotal de registros: ${countRecords(backup)}\n\nA restauração substituirá os dados atuais deste aparelho.`,
      [
        { value: 'backup', label: 'Salvar backup atual e restaurar', tone: 'primary' },
        { value: 'restore', label: 'Restaurar sem novo backup', tone: 'danger' },
        { value: 'cancel', label: 'Cancelar', tone: 'neutral' },
      ]
    );
    if (!choice || choice === 'cancel') return;
    if (choice === 'backup' && !await handleExportarBackup()) return;

    setLoading('importar');
    setFeedback(null);
    try {
      const result = await importManualBackup(backup);
      const total = result.summary.financialTotal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      });
      await confirm(`${result.imported} registro(s) restaurado(s) e conferidos. Total financeiro: ${total}. O aplicativo será recarregado.`);
      window.location.reload();
    } catch (error) {
      setFeedback({ message: `Não foi possível restaurar o backup: ${error.message}`, error: true });
      setLoading(null);
    }
  }

  async function handleApagarDados() {
    const choice = await confirmChoice(
      'Apagar todas as contas, categorias e planejamentos deste aparelho?\n\nIsso não apaga arquivos de backup que você já salvou fora do aplicativo.',
      [
        { value: 'backup', label: 'Salvar backup e apagar', tone: 'primary' },
        { value: 'delete', label: 'Apagar sem backup', tone: 'danger' },
        { value: 'cancel', label: 'Cancelar', tone: 'neutral' },
      ]
    );
    if (!choice || choice === 'cancel') return;
    if (choice === 'backup' && !await handleExportarBackup()) return;
    setLoading('apagar');
    try {
      await clearManualLocalData();
      localStorage.removeItem(LAST_BACKUP_KEY);
      window.location.assign('/');
    } catch (error) {
      setFeedback({ message: `Não foi possível apagar os dados: ${error.message}`, error: true });
      setLoading(null);
    }
  }

  return (
    <>
      <Topbar title="Opções" icon={Settings} />
      <div className="mx-auto flex max-w-2xl flex-col gap-4 p-4 pb-10 md:p-8">
        <section className="ledger-card rounded-card bg-white p-4 dark:bg-ink-700">
          <div className="flex items-start gap-3">
            <span className="category-tab flex h-10 w-10 shrink-0 items-center justify-center bg-ledger-50 text-ledger-600">
              <BookOpenCheck size={19} strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="font-chapter text-lg font-semibold text-ink-900 dark:text-ink-50">Seu livro fica neste aparelho</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-500 dark:text-ink-100">
                Sem login e sem nuvem. Se trocar de celular ou desinstalar o app, restaure um arquivo de backup salvo por você.
              </p>
            </div>
          </div>
        </section>

        <section className="ledger-card overflow-hidden rounded-card bg-white dark:bg-ink-700">
          <div className="p-4 pb-0">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ledger-50 text-ledger-600">
                <HardDrive size={16} />
              </span>
              <div className="min-w-0">
                <h2 className="font-chapter text-lg font-semibold text-ink-900 dark:text-ink-50">Backup manual</h2>
                <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-100">Salve uma cópia fora do celular para recuperar seus dados depois.</p>
                {lastBackup ? (
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-ledger-700 dark:text-ledger-400">
                    <span>Último: {new Date(lastBackup.createdAt).toLocaleString('pt-BR')}</span>
                    <span>{formatFileSize(lastBackup.size)}</span>
                    <span>{lastBackup.entries} lançamento(s)</span>
                  </div>
                ) : (
                  <p className="mt-2 text-xs font-semibold text-signal-600 dark:text-signal-400">Nenhum backup foi preparado neste aparelho.</p>
                )}
              </div>
            </div>
            <div className="mt-3 flex items-start gap-2 rounded-card bg-gold-50 p-3 text-gold-900 dark:bg-ink-900 dark:text-gold-100">
              <TriangleAlert size={15} className="mt-0.5 shrink-0 text-gold-700" />
              <p className="text-xs leading-relaxed">
                <strong>Importante:</strong> escolha Drive, e-mail ou outro local seguro. Se o arquivo ficar apenas neste celular, ele poderá ser perdido junto com o aparelho.
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 divide-y divide-ink-100 border-t border-ink-100 dark:divide-ink-900 dark:border-ink-900 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <button
              type="button"
              onClick={handleExportarBackup}
              disabled={loading === 'exportar'}
              className="flex min-h-20 flex-col items-center justify-center gap-1.5 px-3 py-3 text-sm font-semibold text-ledger-700 disabled:opacity-50 dark:text-ledger-400"
            >
              <Download size={19} />
              {loading === 'exportar' ? 'Salvando…' : 'Salvar backup'}
              <span className="text-xs font-normal text-ink-500 dark:text-ink-100">Escolha onde guardar</span>
            </button>
            <input ref={importInputRef} type="file" accept="application/json,.json" onChange={handleImportarBackup} className="sr-only" />
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              disabled={loading === 'importar'}
              className="flex min-h-20 flex-col items-center justify-center gap-1.5 px-3 py-3 text-sm font-semibold text-ink-700 disabled:opacity-50 dark:text-ink-50"
            >
              <Upload size={19} />
              {loading === 'importar' ? 'Restaurando…' : 'Restaurar backup'}
              <span className="text-xs font-normal text-ink-500 dark:text-ink-100">Substitui os dados atuais</span>
            </button>
          </div>
          <FeedbackMessage message={feedback?.message} error={feedback?.error} className="mx-4 mb-4" />
        </section>

        <section className="ledger-card overflow-hidden rounded-card bg-white dark:bg-ink-700">
          <button type="button" onClick={toggleTheme} className="flex w-full items-center justify-between gap-3 p-4 text-left">
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-50 text-ink-500 dark:bg-ink-900 dark:text-ink-100">
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink-900 dark:text-ink-50">Aparência</span>
                <span className="block text-xs text-ink-500 dark:text-ink-100">{theme === 'dark' ? 'Tema escuro ativado' : 'Tema claro ativado'}</span>
              </span>
            </span>
            <span className="text-sm font-semibold text-ledger-700 dark:text-ledger-400">Trocar</span>
          </button>
          <Link to="/categorias" aria-label="Abrir categorias" onMouseEnter={() => { import('../../categorias/pages/CategoriasPage.jsx').catch(() => {}); }} onFocus={() => { import('../../categorias/pages/CategoriasPage.jsx').catch(() => {}); }} onTouchStart={() => { import('../../categorias/pages/CategoriasPage.jsx').catch(() => {}); }} className="flex items-center justify-between gap-3 border-t border-ink-100 p-4 dark:border-ink-900">
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ledger-50 text-ledger-600"><Tag size={16} /></span>
              <span>
                <span className="block text-sm font-semibold text-ink-900 dark:text-ink-50">Categorias</span>
                <span className="block text-xs text-ink-500 dark:text-ink-100">Criar, editar e organizar os marcadores das suas contas</span>
              </span>
            </span>
            <ChevronRight size={16} className="text-ink-300" />
          </Link>
        </section>

        <section className="ledger-card rounded-card bg-white p-4 dark:bg-ink-700">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-50">Apagar dados deste aparelho</h2>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-500 dark:text-ink-100">Remove contas, categorias e planejamentos locais.</p>
            </div>
            <button
              type="button"
              onClick={handleApagarDados}
              disabled={loading === 'apagar'}
              className="flex shrink-0 items-center gap-1.5 rounded-pill bg-signal-50 px-3.5 py-2 text-sm font-semibold text-signal-600 transition-colors hover:bg-signal-100 disabled:opacity-50 dark:bg-ink-900 dark:text-signal-400"
            >
              <Trash2 size={15} />
              {loading === 'apagar' ? 'Apagando…' : 'Apagar'}
            </button>
          </div>
        </section>

        <p className="mt-4 text-center text-xs text-ink-500 dark:text-ink-100">
          Livro de Contas v{__APP_VERSION__} · desenvolvido por <span className="font-semibold">LeliaLabs</span>
        </p>
        <p className="text-center text-xs text-ink-500 dark:text-ink-100">
          <Link to="/termos" className="underline hover:text-ledger-700">Termos de Uso</Link>
          {' · '}
          <Link to="/privacidade" className="underline hover:text-ledger-700">Política de Privacidade</Link>
        </p>
      </div>
    </>
  );
}
