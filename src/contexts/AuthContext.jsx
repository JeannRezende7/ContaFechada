import { createContext, useContext, useEffect, useState } from 'react';
import { initializeRepositories } from '../repositories/provider.js';
import {
  isNativeLocalDatabaseAvailable,
  recreateLocalDatabase,
  retryLocalDatabase,
} from '../db/localDatabase.js';

const AuthContext = createContext(null);
const LOCAL_USER = { uid: 'local', isLocal: true, displayName: 'Meu livro-caixa' };

/**
 * Compatibilidade de API para as telas existentes.
 * No modo simples não há login: abrir o app inicializa o banco local e
 * entra direto. O código Firebase antigo fica fora deste caminho.
 */
export function AuthProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [initializationError, setInitializationError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    initializeRepositories()
      .catch((error) => { if (!cancelled) setInitializationError(error); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  async function runRecovery(action) {
    setLoading(true);
    setInitializationError(null);
    try {
      await action();
      await initializeRepositories({ force: true });
    } catch (error) {
      setInitializationError(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthContext.Provider value={{
      user: LOCAL_USER,
      firebaseUser: null,
      isLocalSession: true,
      loading,
      initializationError,
      retryDatabase: () => runRecovery(async () => {
        if (isNativeLocalDatabaseAvailable()) await retryLocalDatabase();
      }),
      recreateDatabase: () => runRecovery(async () => {
        if (isNativeLocalDatabaseAvailable()) await recreateLocalDatabase();
        else localStorage.removeItem('contafechada:local-data:v1');
      }),
      startLocalMode() {},
      endLocalMode() {},
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  return ctx;
}
