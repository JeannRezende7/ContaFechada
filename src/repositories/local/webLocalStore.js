import { assertBackupEquivalent, summarizeBackup } from '../../db/backup/backupIntegrity.js';

export const WEB_LOCAL_STORAGE_KEY = 'contafechada:local-data:v1';

function clone(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

function cleanData(data) {
  const clean = { ...data };
  delete clean.id;
  delete clean.createdAt;
  delete clean.updatedAt;
  delete clean.deletedAt;
  delete clean.deviceId;
  delete clean.syncStatus;
  delete clean.localVersion;
  return clone(clean);
}

function validateSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) {
    throw new TypeError('Backup JSON inválido.');
  }
  let records = 0;
  for (const [domain, items] of Object.entries(snapshot)) {
    if (!/^[A-Za-z][A-Za-z0-9]*$/.test(domain) || !Array.isArray(items)) {
      throw new TypeError(`Domínio inválido no backup: ${domain}`);
    }
    const ids = new Set();
    for (const item of items) {
      if (!item || typeof item !== 'object' || Array.isArray(item) || typeof item.id !== 'string' || !item.id) {
        throw new TypeError(`Registro inválido em ${domain}.`);
      }
      if (ids.has(item.id)) throw new TypeError(`Registro duplicado em ${domain}: ${item.id}`);
      ids.add(item.id);
      records += 1;
    }
  }
  if (records > 100_000) throw new TypeError('Backup excede o limite de 100.000 registros.');
  return records;
}

/**
 * Armazenamento local da versão web.
 *
 * Implementa a mesma superfície mínima do store SQLite
 * (list/get/put/patch/remove/removeAll), para as telas e os repositórios
 * funcionarem igual no Android e no navegador, sem conta e sem nuvem.
 * `storage` é injetável para testes.
 */
export function createWebLocalStore(storage = globalThis.localStorage) {
  if (!storage) throw new Error('Armazenamento local indisponível neste navegador.');

  function readAll() {
    const raw = storage.getItem(WEB_LOCAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    validateSnapshot(parsed);
    return parsed;
  }

  function writeAll(snapshot) {
    storage.setItem(WEB_LOCAL_STORAGE_KEY, JSON.stringify(snapshot));
  }

  async function list(domain) {
    return clone(readAll()[domain] ?? []);
  }

  async function get(domain, id) {
    return clone((readAll()[domain] ?? []).find((item) => item.id === id) ?? null);
  }

  async function put(domain, data, { id = crypto.randomUUID() } = {}) {
    const snapshot = readAll();
    const items = snapshot[domain] ?? [];
    const index = items.findIndex((item) => item.id === id);
    const now = new Date().toISOString();
    const record = {
      id,
      ...cleanData(data),
      createdAt: index >= 0 ? items[index].createdAt || now : now,
      updatedAt: now,
      deviceId: 'web-local',
      localVersion: index >= 0 ? Number(items[index].localVersion || 1) + 1 : 1,
    };
    if (index >= 0) items[index] = record;
    else items.push(record);
    snapshot[domain] = items;
    writeAll(snapshot);
    return id;
  }

  async function patch(domain, id, changes) {
    const current = await get(domain, id);
    if (!current) return undefined;
    return put(domain, { ...current, ...changes }, { id });
  }

  async function remove(domain, id) {
    const snapshot = readAll();
    snapshot[domain] = (snapshot[domain] ?? []).filter((item) => item.id !== id);
    if (!snapshot[domain].length) delete snapshot[domain];
    writeAll(snapshot);
  }

  async function removeAll(domain) {
    const snapshot = readAll();
    delete snapshot[domain];
    writeAll(snapshot);
  }

  async function exportSnapshot() {
    return clone(readAll());
  }

  async function importSnapshot(snapshot) {
    const imported = validateSnapshot(snapshot);
    const expectedSummary = summarizeBackup(snapshot);
    const previous = storage.getItem(WEB_LOCAL_STORAGE_KEY);
    try {
      writeAll(clone(snapshot));
      assertBackupEquivalent(snapshot, readAll());
    } catch (error) {
      if (previous == null) storage.removeItem(WEB_LOCAL_STORAGE_KEY);
      else storage.setItem(WEB_LOCAL_STORAGE_KEY, previous);
      throw error;
    }
    return { imported, summary: expectedSummary };
  }

  async function clear() {
    storage.removeItem(WEB_LOCAL_STORAGE_KEY);
  }

  return { list, get, put, patch, remove, removeAll, exportSnapshot, importSnapshot, clear };
}
