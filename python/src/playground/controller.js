const $ = (id) => document.getElementById(id);
const config = JSON.parse(
  document.getElementById('playgroundConfig').textContent,
);
const { embedded, code = '', files = {} } = config;
const notify = (kind, data) =>
  window.parent.postMessage(
    { kind, ...data },
    location.origin === 'null' ? '*' : location.origin,
  );
window.addEventListener('pagehide', () => {
  worker?.terminate();
  clearTimeout(timer);
});
if (embedded) {
  document.body.classList.add('embedded');
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      window.parent.postMessage('pykwarc:close-playground', '*');
    }
  });
}
const virtualFiles = Object.assign(Object.create(null), files);
let selectedFile = Object.keys(files)[0] ?? '';

function refreshFileTabs() {
  const hasFile = selectedFile !== '';
  $('filetab').textContent = selectedFile;
  $('filetab').hidden = !hasFile;
  $('removefile').hidden = !hasFile;
  $('filecontent').hidden = !hasFile;
  $('filecontent').value = hasFile ? virtualFiles[selectedFile] : '';
}
function saveFile() {
  if (selectedFile) virtualFiles[selectedFile] = $('filecontent').value;
}
$('filecontent').addEventListener('input', saveFile);
$('addfile').onclick = () => {
  saveFile();
  const name = prompt('Nazwa nowego pliku, np. dane.txt');
  if (!name) return;
  if (
    !/^[a-zA-Z0-9_][a-zA-Z0-9_.-]*$/.test(name) ||
    name === '.' ||
    name === '..'
  ) {
    alert('Podaj prostą nazwę pliku bez ścieżki.');
    return;
  }
  if (Object.hasOwn(virtualFiles, name)) {
    alert('Plik już istnieje.');
    return;
  }
  virtualFiles[name] = '';
  selectedFile = name;
  refreshFileTabs();
};
$('removefile').onclick = () => {
  if (!selectedFile) return;
  delete virtualFiles[selectedFile];
  selectedFile = Object.keys(virtualFiles)[0] ?? '';
  refreshFileTabs();
};
$('filetab').onclick = () => {
  saveFile();
  const names = Object.keys(virtualFiles);
  selectedFile = names[(names.indexOf(selectedFile) + 1) % names.length];
  refreshFileTabs();
};
function showFiles(files) {
  const box = $('fileoutputs');
  box.replaceChildren();
  const entries = Object.entries(files || {});
  if (!entries.length) {
    box.textContent = 'Brak plików wynikowych.';
    return;
  }
  for (const [name, content] of entries) {
    const label = document.createElement('div');
    label.textContent = name;
    label.style.marginTop = '10px';
    const pre = document.createElement('div');
    pre.className = 'resultfile';
    pre.textContent = content;
    box.append(label, pre);
  }
}
let editor,
  worker,
  events = [],
  index = 0,
  decoration = [],
  timer,
  working = false,
  answers = [],
  activeCode = '',
  activeFiles = {},
  waiting = false;
refreshFileTabs();
let debugDismissed = false;
let draftCode = '',
  draftModel = null,
  historyModel = null;
function view(v) {
  const old = $('workgrid').dataset.view;
  if (v === 'debug' && (!events.length || working || waiting)) v = 'code';
  if (editor && old !== v) {
    if (v === 'debug') {
      if (editor.deltaDecorations)
        errorDecorations = editor.deltaDecorations(errorDecorations, []);
      draftCode = editor.getValue();
      if (editor.getModel && window.monaco) {
        draftModel = editor.getModel();
        if (historyModel) historyModel.dispose();
        historyModel = monaco.editor.createModel(activeCode, 'python');
        editor.setModel(historyModel);
        decoration = [];
      } else editor.setValue(activeCode);
      editor.updateOptions?.({ readOnly: true, domReadOnly: true });
    } else if (old === 'debug') {
      if (editor.getModel && window.monaco) {
        if (!draftModel || draftModel.isDisposed())
          draftModel = monaco.editor.createModel(draftCode, 'python');
        editor.setModel(draftModel);
        if (editor.getValue() !== draftCode) editor.setValue(draftCode);
        historyModel?.dispose();
        historyModel = null;
        decoration = [];
      } else editor.setValue(draftCode);
      editor.updateOptions?.({ readOnly: false, domReadOnly: false });
    }
  }
  $('workgrid').dataset.view = v;
  $('editorMode').textContent = v === 'debug' ? 'TYLKO DO ODCZYTU' : 'PYTHON';
  $('editorMode').classList.toggle('history-lock', v === 'debug');
  document
    .querySelectorAll('button[data-view]')
    .forEach((b) =>
      b.setAttribute('aria-selected', String(b.dataset.view === v)),
    );
  requestAnimationFrame(() => {
    editor?.layout?.();
    if ($('workgrid').dataset.view === 'debug' && events.length) render();
    else paintError();
  });
}
function tab(v) {
  $('dockbody').hidden = false;
  $('collapse').textContent = '−';
  $('collapse').setAttribute('aria-expanded', 'true');
  for (const b of document.querySelectorAll('[data-tab]'))
    b.setAttribute('aria-selected', String(b.dataset.tab === v));
  for (const id of ['terminal', 'files']) $(id).hidden = id !== v;
}
function syncPanels() {
  const has = events.length > 0 && !working && !waiting;
  const visible = has && !debugDismissed;
  $('debugpane').hidden = !visible;
  $('workgrid').classList.toggle('hasdebug', visible);
  $('mobiledebug').hidden = !visible;
  $('showdebug').hidden = !has || visible;
  if (!visible) view('code');
  $('timeline').max = Math.max(0, events.length - 1);
  $('timeline').value = index;
  $('inputarea').hidden = !waiting;
}
let errorLine = null,
  errorCode = null,
  errorDecorations = [];
function paintError() {
  if (!editor || $('workgrid').dataset.view === 'debug') return;
  const model = editor.getModel?.();
  if (model && window.monaco) {
    errorDecorations = editor.deltaDecorations(
      errorDecorations,
      errorLine &&
        errorCode === editor.getValue() &&
        errorLine <= model.getLineCount()
        ? [
            {
              range: new monaco.Range(errorLine, 1, errorLine, 1),
              options: {
                isWholeLine: true,
                className: 'python-error-line',
                linesDecorationsClassName: 'python-error-gutter',
              },
            },
          ]
        : [],
    );
    if (errorLine && errorCode === editor.getValue())
      editor.revealLineInCenter(errorLine);
  } else
    editor.markError?.(
      errorLine && errorCode === editor.getValue() ? errorLine : null,
    );
}
function clearError() {
  errorLine = null;
  errorCode = null;
  paintError();
  if ($('status').dataset.kind === 'error') state('');
}
function codeChanged() {
  if (
    $('workgrid').dataset.view !== 'debug' &&
    (!editor.getModel || editor.getModel() === draftModel)
  )
    clearError();
}
function state(t, kind) {
  const el = $('status');
  el.textContent = t;
  el.dataset.kind = kind ?? (/błąd|przekrocz|error/i.test(t)
    ? 'error'
    : /oczekuje|niedostępne/i.test(t)
      ? 'waiting'
      : 'running');
}
function buttons() {
  $('answer').disabled = !waiting || working;
  let ok = events.length > 0;
  $('prev').disabled = !ok || index === 0;
  $('next').disabled = !ok || index >= events.length - 1;
  $('reset').disabled = !ok || index === 0;
  $('stop').disabled = !working;
  $('run').disabled = working;
  syncPanels();
}
function appendTree(parent, node, depth = 0) {
  if (!node) return;
  if (node.kind !== 'group' || depth >= 4) {
    const span = document.createElement('span');
    span.textContent = node.value;
    parent.append(span);
    return;
  }
  const details = document.createElement('details');
  if (depth === 0) details.open = true;
  const summary = document.createElement('summary');
  summary.textContent =
    node.value.length > 110 ? node.value.slice(0, 110) + '…' : node.value;
  details.append(summary);
  for (const child of node.children || []) {
    const div = document.createElement('div');
    div.style.paddingLeft = '13px';
    div.style.marginTop = '4px';
    const key = document.createElement('span');
    key.textContent = child.label + ': ';
    key.style.color = '#b999df';
    div.append(key);
    appendTree(div, child.node, depth + 1);
    details.append(div);
  }
  parent.append(details);
}
function scalarHints(e) {
  const scalar = (o) =>
    o &&
    ['int', 'float', 'complex', 'bool', 'str', 'NoneType'].includes(o.type);
  const fmt = ([k, o]) => k + ' = ' + String(o.value).slice(0, 60);
  const before = Object.entries(e.reads || {})
    .filter(([k, o]) => scalar(o))
    .map(fmt)
    .join(' · ');
  const after = Object.entries(e.after || {})
    .filter(
      ([k, o]) =>
        scalar(o) &&
        (!e.vars[k] ||
          e.vars[k].type !== o.type ||
          e.vars[k].value !== o.value),
    )
    .map(fmt)
    .join(' · ');
  return { before, after };
}
function historicalHints(events, index) {
  const byLine = new Map();
  for (let i = 0; i <= index && i < events.length; i++) {
    const e = events[i];
    byLine.set(e.line, scalarHints(e));
  }
  return byLine;
}
function render() {
  buttons();
  if (!events.length) return;
  let e = events[index],
    prev = index ? events[index - 1] : null;
  $('counter').textContent = `${index + 1} / ${events.length}`;
  $('event').textContent =
    `Linia ${e.line} · ${e.scope || '<module>'} · stan przed wykonaniem`;
  $('vars').replaceChildren();
  for (let [name, obj] of Object.entries(e.vars || {})) {
    let changed =
      !prev ||
      !(prev.vars || {})[name] ||
      (prev.vars || {})[name].value !== obj.value ||
      (prev.vars || {})[name].type !== obj.type;
    let tr = document.createElement('tr');
    if (changed) tr.className = 'changed';
    for (let val of [name, obj.type]) {
      let td = document.createElement('td');
      td.textContent = val;
      tr.append(td);
    }
    let td = document.createElement('td');
    td.className = 'value-cell';
    appendTree(td, obj.tree || { kind: 'leaf', value: obj.value });
    tr.append(td);
    $('vars').append(tr);
  }
  // Trace events capture output before their line runs.
  $('stepconsole').textContent =
    events[index + 1]?.out ?? $('console').textContent;
  if ($('workgrid').dataset.view === 'debug' && editor) {
    const allHints = historicalHints(events, index);
    if (window.monaco && editor.getModel && editor.deltaDecorations) {
      const model = editor.getModel(),
        line = e.line;
      if (line >= 1 && line <= model.getLineCount()) {
        const ds = [
          {
            range: new monaco.Range(line, 1, line, 1),
            options: {
              isWholeLine: true,
              className: 'active-line',
              linesDecorationsClassName: 'line-marker',
            },
          },
        ];
        for (const [hintLine, hints] of allHints) {
          if (hintLine < 1 || hintLine > model.getLineCount()) continue;
          const end = model.getLineMaxColumn(hintLine);
          for (const [text, cls] of [
            [hints.before, 'inline-before'],
            [hints.after, 'inline-after'],
          ]) {
            if (text)
              ds.push({
                range: new monaco.Range(hintLine, end, hintLine, end),
                options: {
                  showIfCollapsed: true,
                  after: {
                    content:
                      (cls === 'inline-before' || !hints.before
                        ? '   # '
                        : '   ') +
                      (cls === 'inline-after' && hints.before ? '→ ' : '') +
                      text,
                    inlineClassName: cls,
                    inlineClassNameAffectsLetterSpacing: true,
                  },
                },
              });
          }
        }
        decoration = editor.deltaDecorations(decoration, ds);
        editor.revealLineInCenter(line);
      }
    } else editor.highlightLine?.(e.line, allHints);
  }
}
function stop(msg) {
  if (worker) {
    worker.terminate();
    worker = null;
  }
  clearTimeout(timer);
  working = false;
  if (msg) {
    waiting = false;
    $('inputprompt').textContent = msg;
  }
  buttons();
  if (msg) {
    state(msg);
    notify('python-result', { result: { error: msg } });
  }
}
function makeWorker() {
  const url = URL.createObjectURL(
    new Blob([workerSource], { type: 'application/javascript' }),
  );
  try {
    return new Worker(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function execute() {
  if (!editor) return;
  stop();
  working = true;
  waiting = false;
  buttons();
  state('Ładowanie silnika Pyodide…');
  worker = makeWorker();
  let startedAt = performance.now();
  worker.onmessage = (ev) => {
    const d = ev.data;
    if (d.kind === 'ready') {
      startedAt = performance.now();
      clearTimeout(timer);
      state('Wykonywanie kodu w Pyodide…');
      timer = setTimeout(
        () => stop('Przekroczono limit 30 sekund. Worker został zatrzymany.'),
        30000,
      );
      return;
    }
    const seconds = ((performance.now() - startedAt) / 1000).toFixed(1);
    stop();
    if (!d.ok) {
      notify('python-result', { result: { error: d.error } });
      state('Błąd silnika: ' + d.error);
      return;
    }
    showFiles(d.result.files);
    events = d.result.events || [];
    index = 0;
    $('console').textContent = d.result.output || '';
    if (events.length) render();
    waiting =
      d.result.pending_prompt !== null && d.result.pending_prompt !== undefined;
    if (waiting) {
      tab('terminal');
      view('code');
      $('console').textContent = d.result.output || '';
      $('inputprompt').textContent =
        'Wpisz odpowiedź w konsoli i naciśnij Enter.';
      state('Program oczekuje na odpowiedź.');
      $('answer').value = '';
      buttons();
      $('answer').style.width = '12ch';
      $('answer').focus();
      $('terminalbox').scrollTop = $('terminalbox').scrollHeight;
    } else {
      $('inputprompt').textContent = '';
      $('terminalbox').scrollTop = $('terminalbox').scrollHeight;
      if (events.length) render();
      tab('terminal');
      if (editor.getValue() === activeCode) {
        errorLine = d.result.error_line || null;
        errorCode = activeCode;
        paintError();
      }
      if (!d.result.error) {
        const steps = events.length;
        const forms = { one: 'krok', few: 'kroki', many: 'kroków', other: 'kroku' };
        const unit = forms[new Intl.PluralRules('pl').select(steps)];
        state(`Zakończono działanie, ${steps} ${unit}, ${seconds} s`, 'success');
      } else {
        state(editor.getValue() === activeCode ? 'Błąd: ' + d.result.error : '');
      }
      notify('python-result', { result: d.result });
      buttons();
    }
  };
  worker.onerror = (e) => stop('Błąd Web Workera: ' + e.message);
  worker.postMessage({ code: activeCode, input: answers, files: activeFiles });
  timer = setTimeout(
    () => stop('Przekroczono limit ładowania silnika Pyodide.'),
    60000,
  );
}
function run() {
  if (!editor) return;
  notify('python-run', {});
  clearError();
  debugDismissed = false;
  view('code');
  tab('terminal');
  saveFile();
  activeCode = editor.getValue();
  activeFiles = { ...virtualFiles };
  answers = [...(config.input ?? [])];
  waiting = false;
  events = [];
  index = 0;
  $('vars').replaceChildren();
  $('console').textContent = '';
  $('stepconsole').textContent = '';
  $('counter').textContent = '—';
  $('inputprompt').textContent = 'Uruchamianie…';
  execute();
}
function answer() {
  if (!waiting || working) return;
  const value = $('answer').value;
  answers.push(value);
  $('console').textContent += value + '\n';
  $('answer').value = '';
  $('inputprompt').textContent = 'Wykonywanie…';
  execute();
}
$('terminalbox').addEventListener('click', () => {
  if (waiting && !working) $('answer').focus();
});
$('answer').addEventListener('input', () => {
  $('answer').style.width = Math.max(12, $('answer').value.length + 2) + 'ch';
});
$('answer').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    answer();
  }
});
$('run').onclick = run;
$('stop').onclick = () => stop('Zatrzymano.');
$('prev').onclick = () => {
  index = Math.max(0, index - 1);
  render();
};
$('next').onclick = () => {
  index = Math.min(events.length - 1, index + 1);
  render();
};
$('reset').onclick = () => {
  index = 0;
  render();
};
document
  .querySelectorAll('button[data-view]')
  .forEach((b) => (b.onclick = () => view(b.dataset.view)));
document
  .querySelectorAll('[data-tab]')
  .forEach((b) => (b.onclick = () => tab(b.dataset.tab)));
$('collapse').onclick = () => {
  const h = ($('dockbody').hidden = !$('dockbody').hidden);
  $('collapse').textContent = h ? '+' : '−';
  $('collapse').setAttribute('aria-expanded', String(!h));
};
$('showdebug').onclick = () => {
  debugDismissed = false;
  syncPanels();
  view('debug');
};
$('timeline').oninput = () => {
  index = Number($('timeline').value);
  render();
};
view('code');
buttons();
function fallback() {
  if (editor) return;
  const t = document.createElement('textarea');
  t.style.cssText =
    'width:100%;height:100%;min-height:300px;background:#110e19;color:white;font:14px monospace;box-sizing:border-box';
  t.value = code;
  const pre = document.createElement('pre');
  pre.className = 'fallback-history';
  pre.hidden = true;
  $('editor').replaceChildren(t, pre);
  t.addEventListener('input', () => {
    codeChanged();
    notify('python-draft', { code: t.value });
  });
  editor = {
    markError: (n) => {
      t.classList.toggle('fallback-error', !!n);
      if (n) {
        const lines = t.value.split('\n');
        const start = lines
          .slice(0, n - 1)
          .reduce((a, l) => a + l.length + 1, 0);
        t.setSelectionRange(start, start + (lines[n - 1] || '').length);
      }
    },
    updateOptions: (o) => {
      t.readOnly = !!o.readOnly;
      t.hidden = !!o.readOnly;
      pre.hidden = !o.readOnly;
    },
    getValue: () => t.value,
    setValue: (v) => {
      t.value = v;
      if ($('workgrid').dataset.view !== 'debug') clearError();
    },
    highlightLine: (n, allHints) => {
      pre.replaceChildren();
      t.value.split('\n').forEach((line, i) => {
        const row = document.createElement('div');
        row.textContent = String(i + 1).padStart(3) + '  ' + line;
        if (i + 1 === n) row.className = 'active-line';
        const hints = allHints.get(i + 1);
        if (hints) {
          for (const [text, cls] of [
            [hints.before, 'inline-before'],
            [hints.after, 'inline-after'],
          ]) {
            if (text) {
              const hint = document.createElement('span');
              hint.className = cls;
              hint.textContent =
                (cls === 'inline-before' || !hints.before ? '   # ' : '   ') +
                (cls === 'inline-after' && hints.before ? '→ ' : '') +
                text;
              row.append(hint);
            }
          }
        }
        pre.append(row);
      });
      pre.children[n - 1]?.scrollIntoView({ block: 'nearest' });
    },
  };
  $('run').disabled = false;
  state('Monaco niedostępne — aktywny edytor tekstowy.');
}
function initializeMonaco() {
  if (editor) return;
  monaco.editor.defineTheme('pykwarc', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'CC9CF3' },
      { token: 'string', foreground: 'F7AB86' },
      { token: 'number', foreground: 'EDDA8A' },
      { token: 'comment', foreground: '9384A6' },
      { token: 'identifier', foreground: 'F4EDFA' },
      { token: 'type', foreground: 'B999DF' },
      { token: 'delimiter', foreground: 'D9C8E9' },
    ],
    colors: {
      'editor.background': '#15121E',
      'editor.foreground': '#F4EDFA',
      'editorLineNumber.foreground': '#9384A6',
      'editorLineNumber.activeForeground': '#FBD18B',
      'editorCursor.foreground': '#FBD18B',
      'editor.selectionBackground': '#68477988',
      'editor.inactiveSelectionBackground': '#68477955',
      'editor.lineHighlightBackground': '#251D34',
      'editorGutter.background': '#15121E',
      'editorWidget.background': '#1D1729',
      'editorWidget.border': '#42314F',
      'input.background': '#1D1729',
      'input.foreground': '#F4EDFA',
      focusBorder: '#B999DF',
    },
  });
  draftModel = monaco.editor.createModel(code, 'python');
  editor = monaco.editor.create($('editor'), {
    model: draftModel,
    theme: 'pykwarc',
    automaticLayout: true,
    fontSize: 14,
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    wordWrap: 'on',
  });
  editor.onDidChangeModelContent(() => {
    codeChanged();
    if (
      editor.getModel() === draftModel &&
      $('workgrid').dataset.view !== 'debug'
    ) {
      notify('python-draft', { code: draftModel.getValue() });
    }
  });
  $('editor').dataset.ready = 'monaco';
  $('run').disabled = false;
  state('');
}

$('run').disabled = true;

if (typeof require === 'function') {
  const loadTimeout = setTimeout(fallback, 12000);
  const onLoadError = () => {
    clearTimeout(loadTimeout);
    fallback();
  };
  try {
    require.config({
      paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs' },
    });
    require(['vs/editor/editor.main'], () => {
      clearTimeout(loadTimeout);
      try {
        initializeMonaco();
      } catch (error) {
        console.error('Nie udało się uruchomić Monaco.', error);
        onLoadError();
      }
    }, onLoadError);
  } catch (error) {
    onLoadError();
  }
} else {
  fallback();
}
