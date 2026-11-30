// @vitest-environment jsdom
import { expect, test, vi } from 'vitest';
import controller from '../src/playground/controller.js?raw';
import documentHtml from '../src/playground/document.html?raw';
import { workerSource } from '../src/playground/workerSource';

test('the green completion status uses the step count and duration of the final run after input', async () => {
  vi.useFakeTimers();
  try {
    document.body.innerHTML = documentHtml;
    const config = document.createElement('script');
    config.id = 'playgroundConfig';
    config.type = 'application/json';
    config.textContent = JSON.stringify({code: 'input()\ninput()\nprint("OK")'});
    document.body.append(config);

    const attempts = [
      {elapsedMs: 200, result: {events: [{line: 1}], pending_prompt: 'Pierwsza odpowiedź'}},
      {elapsedMs: 400, result: {events: [{line: 1}, {line: 2}], pending_prompt: 'Druga odpowiedź'}},
      {elapsedMs: 1234, result: {events: [{line: 1}, {line: 2}, {line: 3}], output: 'OK\n'}},
    ];
    let now = 0;
    const receivedAnswers: string[][] = [];
    let finished: Promise<void>;
    const source = workerSource('');

    class MockWorker {
      onmessage?: (event: {data: unknown}) => void;

      postMessage(data: {input: string[]}) {
        receivedAnswers.push([...data.input]);
        const attempt = attempts[receivedAnswers.length - 1];
        const runtime = {
          globals: {
            set() {},
            get: () => ({toJs: () => attempt.result, destroy() {}}),
          },
          async runPythonAsync() {
            now += attempt.elapsedMs;
          },
        };
        const scope = {
          onmessage: async (_event: {data: typeof data}) => {},
          postMessage: (message: unknown) => this.onmessage?.({data: message}),
        };
        const loadPyodide = async () => {
          now += 5000;
          return runtime;
        };
        new Function('self', 'importScripts', 'loadPyodide', 'performance', source)(
          scope, () => {}, loadPyodide, {now: () => now},
        );
        finished = scope.onmessage({data});
      }

      terminate() {}
    }

    const workerUrl = {createObjectURL: () => 'blob:test', revokeObjectURL() {}};
    new Function('Worker', 'URL', 'workerSource', 'require', controller)(
      MockWorker, workerUrl, source, undefined,
    );

    const status = document.querySelector<HTMLElement>('#status')!;
    const answer = document.querySelector<HTMLInputElement>('#answer')!;
    document.querySelector<HTMLButtonElement>('#run')!.click();
    await finished!;
    expect(status.dataset.kind).toBe('waiting');

    for (const value of ['A', 'B']) {
      now += 30000;
      answer.value = value;
      answer.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter'}));
      await finished!;
      expect(status.dataset.kind).toBe(value === 'A' ? 'waiting' : 'success');
    }

    expect(receivedAnswers).toEqual([[], ['A'], ['A', 'B']]);
    expect(status.textContent).toBe('Zakończono działanie, 3 kroki, 1.2 s');
    expect(getComputedStyle(status).color).toBe('rgb(134, 239, 172)');
  } finally {
    vi.useRealTimers();
    document.body.replaceChildren();
  }
});
