import { createContext, useContext, useMemo } from 'react';
import { getLimit } from '../config/premium.js';

const PremiumContext = createContext(null);

/**
 * Modo simples: sem paywall, sem assinatura e sem anúncios.
 * Mantém a API antiga para telas ocultas não quebrarem se forem reativadas.
 */
export function PremiumProvider({ children }) {
  const value = useMemo(() => ({
    plan: 'local',
    subscription: null,
    isPremium: true,
    hasProAccess: true,
    hasCloudAccess: false,
    loading: false,
    canUse: () => true,
    getLimit,
    guardFeature: () => true,
    openPaywall: () => {},
    refreshSubscription: async () => null,
  }), []);
  return <PremiumContext.Provider value={value}>{children}</PremiumContext.Provider>;
}

export function usePremium() {
  const ctx = useContext(PremiumContext);
  if (!ctx) throw new Error('usePremium deve ser usado dentro de <PremiumProvider>');
  return ctx;
}
