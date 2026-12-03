export async function connectFirebase() {
  const { initializeApp } = await import(
    'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js'
  );
  const {
    getAuth,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithCredential,
    signInWithPopup,
    signOut,
  } = await import(
    'https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js'
  );
  const { doc, getDocFromServer, getFirestore, runTransaction } = await import(
    'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js'
  );

  const app = initializeApp({
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  });

  const auth = getAuth(app);
  const database = getFirestore(app);
  const progressDoc = (uid) => doc(database, 'users', uid, 'courses', 'python');
  const completed = (snapshot) => snapshot.data()?.completed ?? [];

  async function readProgress(uid) {
    return completed(await getDocFromServer(progressDoc(uid)));
  }

  function updateProgress(uid, change) {
    const ref = progressDoc(uid);
    return runTransaction(database, async (transaction) => {
      const next = change(completed(await transaction.get(ref)));
      transaction.set(ref, { completed: next }, { merge: true });
      return next;
    });
  }

  const watchAccount = (callback) => onAuthStateChanged(auth, callback);
  const signIn = () => signInWithPopup(auth, new GoogleAuthProvider());
  const logOut = () => signOut(auth);
  const signInWithGoogleToken = (token) =>
    signInWithCredential(auth, GoogleAuthProvider.credential(token));
  const cancelOneTap = () => window.google?.accounts?.id?.cancel();

  return {
    watchAccount,
    signIn,
    logOut,
    signInWithGoogleToken,
    cancelOneTap,
    setupGoogleSignIn,
    readProgress,
    updateProgress,
  };
}

let oneTapClient;

function loadOneTap(onCredential) {
  oneTapClient ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.addEventListener(
      'error',
      () => reject(new Error('Could not load Google Identity Services.')),
      { once: true },
    );
    script.addEventListener(
      'load',
      () => {
        try {
          const client = window.google.accounts.id;
          client.initialize({
            client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
            auto_select: false,
            use_fedcm_for_prompt: true,
            use_fedcm_for_button: true,
            callback: ({ credential }) => {
              if (credential) onCredential(credential);
            },
          });
          resolve(client);
        } catch (error) {
          reject(error);
        }
      },
      { once: true },
    );
    document.head.append(script);
  }).catch((error) => {
    oneTapClient = undefined;
    throw error;
  });
  return oneTapClient;
}

async function setupGoogleSignIn(container, onCredential, shouldPrompt, signal) {
  if (location.origin !== import.meta.env.VITE_GOOGLE_SIGN_IN_ORIGIN) return false;
  let client;
  let renderedWidth;
  function renderButton(availableWidth) {
    const width = Math.min(400, Math.floor(availableWidth));
    if (width <= 0 || width === renderedWidth) return;
    container.replaceChildren();
    client.renderButton(container, {
      type: 'standard',
      theme: 'filled_black',
      size: 'large',
      shape: 'rectangular',
      text: 'signin_with',
      width,
      locale: 'pl',
    });
    renderedWidth = width;
  }

  try {
    client = await loadOneTap(onCredential);
    if (signal.aborted) return false;
    // The slot is hidden until setup completes. Use the panel width for the first render.
    renderButton(container.parentElement.clientWidth - 2);
    const observer = new ResizeObserver(([entry]) => renderButton(entry.contentRect.width));
    observer.observe(container);
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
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
