import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import {getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithCredential, signInWithPopup, signOut} from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js';
import {doc, getDocFromServer, getFirestore, runTransaction} from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js';

const app = initializeApp({
  apiKey: 'AIzaSyCZFdZbzqbfB_r60w69z5opI5cQ6_J7IL8',
  authDomain: 'education-apps-b9a21.firebaseapp.com',
  projectId: 'education-apps-b9a21',
  appId: '1:875964787782:web:5ec897cb2e887e5fd0ee47'
});

const auth = getAuth(app);
const database = getFirestore(app);
const progressDoc = uid => doc(database, 'users', uid, 'courses', 'python');
const completed = snapshot => snapshot.data()?.completed ?? [];

export const watchAccount = callback => onAuthStateChanged(auth, callback);
export const signIn = () => signInWithPopup(auth, new GoogleAuthProvider());
export const logOut = () => signOut(auth);
export const signInWithGoogleToken = token => signInWithCredential(auth, GoogleAuthProvider.credential(token));
export const cancelOneTap = () => window.google?.accounts?.id?.cancel();

let oneTapClient;

function loadOneTap(onCredential) {
  oneTapClient ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.addEventListener('error', () => reject(new Error('Could not load Google Identity Services.')), {once: true});
    script.addEventListener('load', () => {
      try {
        const client = window.google.accounts.id;
        client.initialize({
          client_id: '875964787782-976dqgskn96jveb94hmv8itt47tck8mb.apps.googleusercontent.com',
          auto_select: false,
          use_fedcm_for_prompt: true,
          use_fedcm_for_button: true,
          callback: ({credential}) => {
            if (credential) onCredential(credential);
          }
        });
        resolve(client);
      } catch (error) {
        reject(error);
      }
    }, {once: true});
    document.head.append(script);
  }).catch(error => {
    oneTapClient = undefined;
    throw error;
  });
  return oneTapClient;
}

export async function setupGoogleSignIn(container, onCredential, shouldPrompt) {
  if (location.origin !== 'https://majakubowski.github.io') return false;
  let client;
  try {
    client = await loadOneTap(onCredential);
    client.renderButton(container, {
      type: 'standard',
      theme: 'filled_black',
      size: 'large',
      shape: 'pill',
      text: 'signin_with',
      width: 200,
      locale: 'pl'
    });
  } catch {
    return false;
  }
  if (shouldPrompt()) {
    try {
      client.prompt();
    } catch {
      // The sign-in button is available even when One Tap cannot be shown.
    }
  }
  return true;
}

export async function readProgress(uid) {
  return completed(await getDocFromServer(progressDoc(uid)));
}

export function updateProgress(uid, change) {
  const ref = progressDoc(uid);
  return runTransaction(database, async transaction => {
    const next = change(completed(await transaction.get(ref)));
    transaction.set(ref, {completed: next}, {merge: true});
    return next;
  });
}
