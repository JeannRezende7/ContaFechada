import { Capacitor } from '@capacitor/core';
import {
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithPopup,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth, googleProvider } from './config.js';
import { clearSessionCaches } from '../utils/deviceCache.js';

/**
 * Recurso antigo e oculto. O pacote Android de lançamento não inclui login
 * nativo; esta função só pode ser reativada junto com uma revisão completa de
 * privacidade, Segurança dos dados e SDKs.
 */
export async function signInWithGoogle() {
  if (Capacitor.isNativePlatform()) {
    throw new Error('Login não faz parte da versão local de lançamento.');
  }
  return signInWithPopup(auth, googleProvider);
}

/** Signs the current user out. */
export async function signOutUser() {
  const uid = auth.currentUser?.uid;
  await signOut(auth);
  clearSessionCaches(uid);
}

/**
 * Permanently deletes the current user's Firebase Auth account (Fase 11:
 * "Criar fluxo de exclusao de conta"). Firestore data must be wiped by the
 * caller *before* this — deleting the Auth account first would leave orphaned
 * data with no way to prove ownership anymore, since firestore.rules checks
 * `request.auth.uid`, which stops existing the moment this resolves.
 *
 * Deleting an account is a Firebase-designated "sensitive" operation that
 * requires a *recent* login — re-prompts the Google popup right before the
 * delete instead of failing with `auth/requires-recent-login` on a session
 * that's been open for a while.
 */
export async function deleteAccount() {
  const user = auth.currentUser;
  if (!user) throw new Error('Nenhum usuário autenticado.');
  if (Capacitor.isNativePlatform()) {
    throw new Error('Exclusão de conta não faz parte da versão local de lançamento.');
  }
  await reauthenticateWithPopup(user, googleProvider);
  await deleteUser(user);
}

/** Subscribes to auth state changes. Returns the unsubscribe function. */
export function subscribeToAuthChanges(callback) {
  return onAuthStateChanged(auth, callback);
}
