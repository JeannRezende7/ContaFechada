import { describe, expect, it } from 'vitest';
import { readSidebarCollapsed, writeSidebarCollapsed, SIDEBAR_STORAGE_KEY } from './sidebarState.js';

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (key) => data[key] ?? null,
    setItem: (key, value) => { data[key] = value; },
    data,
  };
}

describe('preferência da barra lateral recolhível', () => {
  it('começa expandida sem preferência salva', () => {
    expect(readSidebarCollapsed(fakeStorage())).toBe(false);
  });

  it('lembra recolhida e expandida', () => {
    const storage = fakeStorage();
    writeSidebarCollapsed(true, storage);
    expect(storage.data[SIDEBAR_STORAGE_KEY]).toBe('true');
    expect(readSidebarCollapsed(storage)).toBe(true);
    writeSidebarCollapsed(false, storage);
    expect(readSidebarCollapsed(storage)).toBe(false);
  });

  it('não quebra sem armazenamento', () => {
    const broken = {
      getItem: () => { throw new Error('sem acesso'); },
      setItem: () => { throw new Error('sem acesso'); },
    };
    expect(readSidebarCollapsed(broken)).toBe(false);
    expect(() => writeSidebarCollapsed(true, broken)).not.toThrow();
  });
});
