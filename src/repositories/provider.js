import {
  clearLocalData,
  exportLocalData,
  getLocalDatabase,
  importLocalData,
  isNativeLocalDatabaseAvailable,
} from '../db/localDatabase.js';
import { createLocalRepositories, createSqliteRepositories } from './sqlite/repositories.js';
import { createWebLocalStore } from './local/webLocalStore.js';

/**
 * Modo simples/local: Android usa SQLite e a web usa localStorage.
 * Nenhum caminho normal inicializa Firebase, login ou sincronização.
 * Os repositórios Firebase antigos continuam no repo, fora deste provider.
 */
const repositoryNames = [
  'lancamentos', 'categorias', 'regrasCategorizacao', 'recorrencias', 'metas',
  'valorLivre', 'planejamento', 'fechamentos', 'gestor', 'configuracoes',
];

let activeRepositories = null;
let activeWebStore = null;
let initialization;

export async function initializeRepositories({ force = false } = {}) {
  if (force) initialization = undefined;
  if (!initialization) {
    initialization = (async () => {
      if (isNativeLocalDatabaseAvailable()) {
        activeWebStore = null;
        activeRepositories = createSqliteRepositories(await getLocalDatabase());
      } else {
        activeWebStore = createWebLocalStore();
        activeRepositories = createLocalRepositories(activeWebStore);
      }
      return activeRepositories;
    })().catch((error) => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}

export function getRepositories() {
  return activeRepositories;
}

export const repositories = Object.fromEntries(repositoryNames.map((name) => [
  name,
  new Proxy({}, {
    get(_target, property) {
      if (!activeRepositories) throw new Error('Banco local ainda não foi inicializado.');
      const method = activeRepositories[name]?.[property];
      return typeof method === 'function' ? method.bind(activeRepositories[name]) : method;
    },
  }),
]));

/** Backup manual: snapshot completo dos dados locais, sem nuvem. */
export async function exportManualBackup() {
  await initializeRepositories();
  return isNativeLocalDatabaseAvailable()
    ? exportLocalData()
    : activeWebStore.exportSnapshot();
}

/** Restaura um backup manual substituindo os dados locais atuais. */
export async function importManualBackup(snapshot) {
  await initializeRepositories();
  return isNativeLocalDatabaseAvailable()
    ? importLocalData(snapshot)
    : activeWebStore.importSnapshot(snapshot);
}

/** Apaga somente os dados locais deste aparelho/navegador. */
export async function clearManualLocalData() {
  await initializeRepositories();
  if (isNativeLocalDatabaseAvailable()) await clearLocalData();
  else await activeWebStore.clear();
}
