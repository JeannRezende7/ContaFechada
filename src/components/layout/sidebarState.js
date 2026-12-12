export const SIDEBAR_STORAGE_KEY = 'contafechada:sidebar-recolhida';

export function readSidebarCollapsed(storage) {
  try {
    const store = storage ?? globalThis.localStorage;
    return store?.getItem(SIDEBAR_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function writeSidebarCollapsed(collapsed, storage) {
  try {
    const store = storage ?? globalThis.localStorage;
    store?.setItem(SIDEBAR_STORAGE_KEY, String(Boolean(collapsed)));
  } catch {
    // A preferência é só conforto; sem armazenamento, a barra segue funcionando.
  }
}
