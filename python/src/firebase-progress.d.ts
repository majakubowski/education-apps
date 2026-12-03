export interface Account {
  uid: string;
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
}

export function connectFirebase(): Promise<{
  watchAccount(callback: (account: Account | null) => void): () => void;
  signIn(): Promise<unknown>;
  logOut(): Promise<unknown>;
  signInWithGoogleToken(token: string): Promise<unknown>;
  cancelOneTap(): void;
  setupGoogleSignIn(container: HTMLElement, onCredential: (token: string) => void, shouldPrompt: () => boolean, signal: AbortSignal): Promise<boolean>;
  readProgress(uid: string): Promise<unknown>;
  updateProgress(uid: string, change: (current: unknown) => string[]): Promise<string[]>;
}>;
