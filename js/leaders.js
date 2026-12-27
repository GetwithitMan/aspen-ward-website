// Leader sign-in, shared by /leaders and every page that edits something.
// This only decides what to SHOW. The database rules decide what can be changed.
import { getAuth, onAuthStateChanged, signOut, connectAuthEmulator } from 'https://www.gstatic.com/firebasejs/11.7.3/firebase-auth.js';
import { ref, onValue } from 'https://www.gstatic.com/firebasejs/11.7.3/firebase-database.js';
import { db, firebaseApp, usingEmulator } from '/js/firebase.js';
import { emailKey, canEdit } from '/js/sections.js';

export const auth = getAuth(firebaseApp);
if (usingEmulator) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });

// Calls back with { user, access, error } on sign-in, sign-out and whenever an
// admin changes this person's boxes. access is null for someone not on the list.
export function watchMe(callback) {
  let stop = null;
  onAuthStateChanged(auth, async (user) => {
    stop?.(); stop = null;
    if (!user?.email) { callback({ user: null, access: null }); return; }
    // The verified mark is baked into the token, so pick up a fresh one once.
    if (!user.emailVerified) { await user.reload().catch(() => {}); }
    if (!user.emailVerified) { callback({ user, access: null }); return; }
    const { claims } = await user.getIdTokenResult().catch(() => ({ claims: {} }));
    if (!claims.email_verified) await user.getIdToken(true).catch(() => {});
    stop = onValue(ref(db, `access/${emailKey(user.email)}`),
      (snap) => callback({ user, access: snap.val() }),
      (error) => callback({ user, access: null, error }));
  });
}

export const leave = () => signOut(auth);

// For an editing page: runs start(access) once, or sends the person to sign in.
export function requireAccess(sectionIds, start, onChange) {
  let started = false;
  watchMe(({ user, access }) => {
    const ok = access && (access.admin === true || sectionIds.some((id) => canEdit(access, id)));
    if (!ok) { location.replace(user ? '/leaders' : `/leaders?next=${encodeURIComponent(location.pathname + location.hash)}`); return; }
    if (!started) { started = true; start(access, user); } else onChange?.(access);
  });
}
