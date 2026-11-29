import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import {getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut} from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js';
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
