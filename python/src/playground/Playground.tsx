import { useEffect, useMemo, useRef } from 'react';
import type { RunResult } from '../lesson';
import documentHtml from './document.html?raw';
import controller from './controller.js?raw';
import trace from './trace.py?raw';
import { workerSource } from './workerSource';

interface Options {
  code?: string;
  stdin?: string[];
  files?: Record<string, string>;
  embedded?: boolean;
  onClose?: () => void;
  onDraft?: (code: string) => void;
  onRun?: () => void;
  onResult?: (result: RunResult) => void;
}

export function Playground({code, stdin, files, embedded, onClose, onDraft, onRun, onResult}: Options) {
  const frame = useRef<HTMLIFrameElement>(null);
  const srcDoc = useMemo(() => {
    const serialize = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c');
    return '<!doctype html><html lang="pl">' +
      '<script type="application/json" id="playgroundConfig">' +
      serialize({embedded, code, files, input: stdin}) + '</script>' +
      documentHtml + '<script>const workerSource = ' + serialize(workerSource(trace)) + ';\n' +
      controller + '</script></html>';
  }, [code, stdin, files, embedded]);

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.source !== frame.current?.contentWindow || event.origin !== location.origin) return;
      const data = event.data;
      if (data === 'pykwarc:close-playground') onClose?.();
      if (data?.kind === 'python-draft' && typeof data.code === 'string') onDraft?.(data.code);
      if (data?.kind === 'python-run') onRun?.();
      if (data?.kind === 'python-result') onResult?.(data.result);
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [onClose, onDraft, onRun, onResult]);

  return <iframe className={onClose ? undefined : embedded ? 'exercise-playground' : 'standalone-playground'}
    ref={frame} srcDoc={srcDoc} title="Edytor i konsola Pythona" />;
}
