import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  signOut: vi.fn(),
  clearSessionCaches: vi.fn(),
}));

vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => true } }));
vi.mock('firebase/auth', () => ({
  deleteUser: vi.fn(),
  onAuthStateChanged: vi.fn(),
  reauthenticateWithPopup: vi.fn(),
  signInWithPopup: vi.fn(),
  signOut: mocks.signOut,
}));
vi.mock('./config.js', () => ({ auth: { currentUser: { uid: 'user-1' } }, googleProvider: {} }));
vi.mock('../utils/deviceCache.js', () => ({ clearSessionCaches: mocks.clearSessionCaches }));

import { signInWithGoogle, signOutUser } from './auth.js';

describe('auth oculto na versão local', () => {
  beforeEach(() => vi.clearAllMocks());

  it('não oferece login nativo no pacote Android de lançamento', async () => {
    await expect(signInWithGoogle()).rejects.toThrow('Login não faz parte da versão local de lançamento.');
  });

  it('encerra somente a sessão e não executa nenhuma exclusão remota', async () => {
    await signOutUser();
    expect(mocks.signOut).toHaveBeenCalledOnce();
    expect(mocks.clearSessionCaches).toHaveBeenCalledWith('user-1');
  });
});
