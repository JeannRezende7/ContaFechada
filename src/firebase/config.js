import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  initializeFirestore,
  getFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  CACHE_SIZE_UNLIMITED,
} from 'firebase/firestore';

// All values come from .env (see .env.example). Never commit real keys.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const hasFirebaseConfig = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId
);

// A versão de lançamento é local. O código antigo de nuvem fica dormente e
// não inicializa Auth/Firestore quando não há configuração explícita.
export const app = hasFirebaseConfig ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;

/**
 * Analytics (docs/ROADMAP_MONETIZACAO.txt, Fase 10) — resolves to the real
 * instance or `null`, never throws. Three things can make it unavailable:
 * no VITE_FIREBASE_MEASUREMENT_ID configured, a browser without the
 * storage/cookie APIs it needs (some private-browsing modes), or the
 * Capacitor Android WebView (no Google Analytics cookie support there
 * either). `src/utils/analytics.js` awaits this and no-ops when it's null,
 * so every `logEvent` call site stays unconditional.
 */
let analyticsPromise;

export function getAnalyticsReady() {
  if (!app || !firebaseConfig.measurementId) return Promise.resolve(null);
  if (!analyticsPromise) {
    analyticsPromise = import('firebase/analytics')
      .then(async ({ isSupported, getAnalytics, logEvent }) =>
        (await isSupported()) ? { analytics: getAnalytics(app), logEvent } : null
      )
      .catch(() => null);
  }
  return analyticsPromise;
}

/**
 * IndexedDB-backed local cache: reads fall back to the last-synced data and
 * writes queue locally while offline, flushing to Firestore automatically
 * once the connection returns — no custom sync code needed. Falls back to
 * plain in-memory Firestore if the browser can't support it (e.g. some
 * private-browsing modes), so the app still works, just without offline data.
 *
 * `experimentalAutoDetectLongPolling` avoids a known thrash: without it, some
 * networks/browsers (proxies, mobile carriers, iOS Safari) let Firestore's
 * streaming connection open but silently break it, so the SDK keeps
 * reconnecting every ~150ms in a loop instead of holding one real connection.
 * This makes it explicitly probe first and commit to whichever transport
 * actually works.
 */
export let db = null;
try {
  if (!app) throw new Error('Firebase não configurado para a versão local.');
  db = initializeFirestore(app, {
    // Financial histories are small and valuable offline. Keeping the cache
    // avoids paying to download old months again after Firestore's normal
    // cache garbage collection. Users can clear it from Opções at any time.
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
      cacheSizeBytes: CACHE_SIZE_UNLIMITED,
    }),
    experimentalAutoDetectLongPolling: true,
  });
} catch {
  db = app ? getFirestore(app) : null;
}

export const googleProvider = new GoogleAuthProvider();
