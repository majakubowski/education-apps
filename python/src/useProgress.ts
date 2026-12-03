import { useEffect, useRef, useState } from 'react';
import { connectFirebase, type Account } from './firebase-progress.js';
import { keys, type progressStore } from './progress';

type Store = ReturnType<typeof progressStore>;
type Firebase = Awaited<ReturnType<typeof connectFirebase>>;
type Change = (ids: string[]) => string[];

export function useProgress(store: Store) {
  const [completed, setCompleted] = useState(store.loadCompleted);
  const [firebase, setFirebase] = useState<Firebase>();
  const [account, setAccount] = useState<Account | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [failed, setFailed] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);
  const googleButton = useRef<HTMLDivElement>(null);
  const activeAccount = useRef<Account | null>(null);
  const writing = useRef(false);
  const authAction = useRef(false);
  const manuallyOpened = useRef(false);

  async function withAuthAction(action: () => Promise<unknown>, signingOut = false) {
    if (authAction.current) return;
    authAction.current = true;
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (cause) {
      const code = (cause as {code?: string})?.code;
      setError([signingOut ? 'Nie udało się wylogować.' : 'Nie udało się zalogować przez Google.', code].filter(Boolean).join(' '));
    } finally {
      authAction.current = false;
      setBusy(writing.current);
    }
  }

  async function read(client: Firebase, user: Account) {
    writing.current = true;
    setBusy(true);
    setError('');
    try {
      const ids = await client.readProgress(user.uid);
      if (activeAccount.current !== user) return;
      setCompleted(store.validCompleted(ids));
      setReady(true);
    } catch {
      if (activeAccount.current === user) setError('Nie udało się wczytać postępu. Ponów odczyt.');
    } finally {
      if (activeAccount.current === user) {
        writing.current = false;
        setBusy(authAction.current);
      }
    }
  }

  useEffect(() => {
    const googleSignIn = new AbortController();
    let disposed = false;
    let unsubscribe: (() => void) | undefined;
    let requested = false;
    let first = true;
    connectFirebase().then(client => {
      if (disposed) return;
      unsubscribe = client.watchAccount(user => {
        activeAccount.current = user;
        setAccount(user);
        setReady(false);
        setError('');
        if (user) {
          setCompleted([]);
          client.cancelOneTap();
          void read(client, user);
        } else {
          writing.current = false;
          setBusy(authAction.current);
          setCompleted(store.loadCompleted());
          const container = googleButton.current;
          if (container && !requested) {
            requested = true;
            const offerOneTap = first;
            void client.setupGoogleSignIn(container, token => {
              if (!activeAccount.current) void withAuthAction(() => client.signInWithGoogleToken(token));
            }, () => offerOneTap && !disposed && !activeAccount.current && !manuallyOpened.current, googleSignIn.signal)
              .then(result => { if (!disposed) setGoogleReady(result); });
          }
        }
        first = false;
      });
      setFirebase(client);
    }).catch(() => { if (!disposed) setFailed(true); });

    return () => {
      disposed = true;
      googleSignIn.abort();
      activeAccount.current = null;
      unsubscribe?.();
    };
  }, [store]);

  async function change(update: Change) {
    const user = activeAccount.current;
    if (writing.current || authAction.current || (user && !ready)) return false;
    if (!user) {
      const next = update(store.loadCompleted());
      store.set(keys.completed, next);
      setCompleted(next);
      return true;
    }
    if (!firebase) return false;

    writing.current = true;
    setBusy(true);
    setError('');
    try {
      const next = await firebase.updateProgress(user.uid, current => update(store.validCompleted(current)));
      if (activeAccount.current !== user) return false;
      setCompleted(store.validCompleted(next));
      return true;
    } catch {
      if (activeAccount.current === user) setError('Nie zapisano postępu. Sprawdź połączenie i spróbuj ponownie.');
      return false;
    } finally {
      if (activeAccount.current === user) {
        writing.current = false;
        setBusy(authAction.current);
      }
    }
  }

  return {
    account, busy, ready, completed, change, error, googleReady, googleButton, failed,
    canSignIn: Boolean(firebase),
    locked: busy || Boolean(account && !ready),
    signIn() {
      if (!firebase) return;
      manuallyOpened.current = true;
      firebase.cancelOneTap();
      return withAuthAction(firebase.signIn);
    },
    signOut() {
      manuallyOpened.current = true;
      if (firebase) return withAuthAction(firebase.logOut, true);
    },
    retry() {
      if (firebase && account && !writing.current) return read(firebase, account);
    },
  };
}

export type Progress = ReturnType<typeof useProgress>;
