import * as monaco from 'monaco-editor/esm/vs/editor/edcore.main.js';
import 'monaco-editor/esm/vs/basic-languages/css/css.contribution.js';
import 'monaco-editor/esm/vs/basic-languages/html/html.contribution.js';
import 'monaco-editor/esm/vs/basic-languages/javascript/javascript.contribution.js';
import 'monaco-editor/esm/vs/language/css/monaco.contribution.js';
import 'monaco-editor/esm/vs/language/html/monaco.contribution.js';
import 'monaco-editor/esm/vs/language/typescript/monaco.contribution.js';
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker.js?worker&inline';
import CssWorker from 'monaco-editor/esm/vs/language/css/css.worker.js?worker&inline';
import HtmlWorker from 'monaco-editor/esm/vs/language/html/html.worker.js?worker&inline';
import TypeScriptWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker.js?worker&inline';

const languageWorkers = {
  css: CssWorker,
  html: HtmlWorker,
  javascript: TypeScriptWorker,
  typescript: TypeScriptWorker,
};

globalThis.MonacoEnvironment = {
  getWorker(_moduleId, language) {
    const Worker = languageWorkers[language] ?? EditorWorker;
    return new Worker();
  },
};

export { monaco };
