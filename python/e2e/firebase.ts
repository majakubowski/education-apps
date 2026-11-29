import type { Page } from '@playwright/test';

const sdk = 'https://www.gstatic.com/firebasejs/12.5.0/';
const modules = {
  'app': 'export const initializeApp = options => options;',
  'auth': `
    let watch;
    const user = {uid: 'temporary-user', displayName: 'Test Student'};
    export const getAuth = () => ({});
    export class GoogleAuthProvider {}
    export function onAuthStateChanged(_auth, callback) {
      watch = callback;
      queueMicrotask(() => callback(sessionStorage.signedIn ? user : null));
      return () => { watch = undefined; };
    }
    export function signInWithPopup() {
      sessionStorage.signedIn = 'true';
      watch?.(user);
    }
    export const signInWithCredential = signInWithPopup;
    export function signOut() {
      delete sessionStorage.signedIn;
      watch?.(null);
    }`,
  'firestore': `
    const key = ref => 'mock-firestore:' + ref;
    const read = ref => ({data: () => JSON.parse(localStorage.getItem(key(ref)) || 'null')});
    export const getFirestore = () => ({});
    export const doc = (_db, ...path) => path.join('/');
    export const getDocFromServer = async ref => read(ref);
    export const runTransaction = async (_db, change) => {
      let write;
      const result = await change({
        get: async ref => read(ref),
        set: (ref, data, options) => {
          if (!options.merge) throw new Error('Expected a merged progress write');
          write = () => localStorage.setItem(key(ref), JSON.stringify({...read(ref).data(), ...data}));
        },
      });
      write?.();
      return result;
    };`,
};

export async function mockFirebase(page: Page) {
  await Promise.all(Object.entries(modules).map(([name, body]) =>
    page.route(sdk + `firebase-${name}.js`, route => route.fulfill({
      contentType: 'text/javascript',
      headers: {'Access-Control-Allow-Origin': '*'},
      body,
    }))));
}
