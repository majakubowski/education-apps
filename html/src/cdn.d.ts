import type * as Monaco from 'monaco-editor';
import type * as Prism from 'prismjs';

interface AmdLoader {
  config(options: { paths: Record<string, string> }): void;
  (modules: string[], loaded: () => void, failed: () => void): void;
}

declare global {
  interface Window {
    require: AmdLoader;
    monaco: typeof Monaco;
    MonacoEnvironment: Monaco.Environment;
    Prism?: Partial<typeof Prism> & { manual?: boolean };
  }
}
