const EMAIL = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const JWT = /\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g;
const LONG_SECRET = /\b[A-Za-z0-9_-]{24,}\b/g;
const MONEY = /(?:R\$\s*)?\d{1,3}(?:\.\d{3})*,\d{2}\b/g;

export function sanitizeCrashText(value) {
  return String(value ?? 'Erro sem mensagem')
    .replace(EMAIL, '[email]')
    .replace(JWT, '[token]')
    .replace(LONG_SECRET, '[identificador]')
    .replace(MONEY, '[valor]')
    .slice(0, 500);
}

/**
 * Modo simples/local: erros não são enviados para a nuvem.
 * `sanitizeCrashText` permanece para uma eventual reativação consciente.
 */
export async function reportDiagnostic() {}
export async function reportError() {}
export function initializeCrashReporting() {}
