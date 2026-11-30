const pyodide = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';

export function workerSource(trace: string) {
  return `
let runtime;
self.onmessage = async ({data}) => {
  try {
    if (!runtime) {
      importScripts(${JSON.stringify(pyodide + 'pyodide.js')});
      runtime = await loadPyodide({indexURL: ${JSON.stringify(pyodide)}});
    }
    self.postMessage({kind: 'ready'});
    runtime.globals.set('__user_code', data.code);
    runtime.globals.set('__user_input', data.input);
    runtime.globals.set('__input_files_json', JSON.stringify(data.files));
    const startedAt = performance.now();
    await runtime.runPythonAsync(${JSON.stringify(trace)});
    const elapsedMs = performance.now() - startedAt;
    const proxy = runtime.globals.get('_result');
    try {
      self.postMessage({ok: true, elapsedMs, result: proxy.toJs({dict_converter: Object.fromEntries})});
    } finally {
      proxy.destroy();
    }
  } catch (error) {
    self.postMessage({ok: false, error: String(error)});
  }
};`;
}
