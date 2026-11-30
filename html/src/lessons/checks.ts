import type { Check, JavaScriptPreview } from '../types';

const C = {
  exists: (selector: string, label: string): Check<Document> => ({ label, run: (d) => !!d.querySelector(selector) }),
  many: (selector: string, n: number, label: string): Check<Document> => ({ label, run: (d) => d.querySelectorAll(selector).length >= n }),
  attr: (selector: string, name: string, value: string | undefined, label: string): Check<Document> => ({
    label,
    run: (d) => {
      const el = d.querySelector(selector);
      if (!el || !el.hasAttribute(name)) return false;
      const v = (el.getAttribute(name) || '').trim();
      return value === undefined ? v.length > 0 : v.toLowerCase() === String(value).toLowerCase();
    },
  }),
  inside: (selector: string, parent: string, label: string): Check<Document> => ({
    label,
    run: (d) => {
      const el = d.querySelector(selector);
      return !!el && !!el.parentElement?.closest(parent);
    },
  }),
  text: (selector: string, term: string, label: string): Check<Document> => ({
    label,
    run: (d) =>
      [...d.querySelectorAll(selector)].some((el) =>
        (el.textContent || '').toLocaleLowerCase('pl').includes(term.toLocaleLowerCase('pl')),
      ),
  }),
  order: (a: string, b: string, label: string): Check<Document> => ({
    label,
    run: (d) => {
      const x = d.querySelector(a),
        y = d.querySelector(b);
      return !!x && !!y && !!(x.compareDocumentPosition(y) & 4);
    },
  }),
  doctype: (label: string): Check<Document> => ({
    label,
    run: (d) => !!d.doctype && d.doctype.name.toLowerCase() === 'html',
  }),
  lang: (lang: string, label: string): Check<Document> => ({
    label,
    run: (d) => d.documentElement.getAttribute('lang')?.toLowerCase() === lang,
  }),
  title: (label: string): Check<Document> => ({ label, run: (d) => !!d.querySelector('head title')?.textContent.trim() }),
  labeled: (label: string): Check<Document> => ({
    label,
    run: (d) =>
      [...d.querySelectorAll<HTMLLabelElement>('label[for]')].some((el) => {
        const id = el.htmlFor;
        return !!id && !!d.getElementById(id) && el.textContent.trim().length > 0;
      }),
  }),
  allHave: (selector: string, attribute: string, label: string): Check<Document> => ({
    label,
    run: (d) => {
      const nodes = [...d.querySelectorAll(selector)];
      return (
        nodes.length > 0 &&
        nodes.every((el) => (el.getAttribute(attribute) || '').trim().length > 0)
      );
    },
  }),
  style: (selector: string, property: string, expected: string | number | string[] | { min?: number; contains?: string }, label: string): Check<Document> => ({
    label,
    run: (d) => {
      const node = d.querySelector(selector);
      if (!node) return false;
      let actual = d.defaultView
        .getComputedStyle(node)
        .getPropertyValue(property)
        .trim()
        .toLowerCase();
      if (Array.isArray(expected)) return expected.some((v) => actual === String(v).toLowerCase());
      if (typeof expected === 'object' && expected.min !== undefined)
        return parseFloat(actual) >= expected.min;
      if (typeof expected === 'object' && expected.contains !== undefined)
        return actual.includes(expected.contains.toLowerCase());
      return actual === String(expected).toLowerCase();
    },
  }),
  cssRule: (pattern: RegExp, label: string): Check<Document> => ({
    label,
    run: (d) => {
      const sheet = d.querySelector<HTMLStyleElement>('#student-css')?.sheet;
      if (!sheet) return false;
      const flatten = (rules: CSSRuleList): string =>
        Array.from(rules)
          .map((r) => r.cssText + ('cssRules' in r ? '\n' + flatten((r as CSSGroupingRule).cssRules) : ''))
          .join('\n');
      return pattern.test(flatten(sheet.cssRules));
    },
  }),
  cssMedia: (label: string): Check<Document> => ({
    label,
    run: (d) => {
      const sheet = d.querySelector<HTMLStyleElement>('#student-css')?.sheet;
      return !!sheet && Array.from(sheet.cssRules).some((r) => r.type === 4);
    },
  }),
  courseImage: (label: string): Check<Document> => ({
    label,
    run: (d) => {
      const image = d.querySelector('img');
      return (
        (image?.dataset.courseOriginalSrc || image?.getAttribute('src') || '')
          .trim()
          .toLowerCase() === 'krajobraz.svg'
      );
    },
  }),
  custom: (label: string, run: Check<Document>['run']): Check<Document> => ({ label, run }),
  script: (label: string, run: Check<JavaScriptPreview>['run']): Check<JavaScriptPreview> => ({ label, run }),
};

const oneVisibleMain = C.custom(
  'Strona ma jeden widoczny obszar główny',
  (d) =>
    [...d.querySelectorAll('main')].filter(
      (node) =>
        node.getClientRects().length > 0 &&
        d.defaultView.getComputedStyle(node).visibility === 'visible',
    ).length === 1,
);

const mainAtPageLevel = C.custom(
  'Treść główna jest na poziomie nagłówka i stopki',
  (d) =>
    !!d.querySelector('body > main:not([hidden])') &&
    !d.querySelector('header main, nav main, aside main, article main, footer main'),
);

const headerNavigation = C.custom(
  'Nawigacja jest w nagłówku i poza obszarem głównym',
  (d) => !!d.querySelector('header nav') && !d.querySelector('nav main, main nav'),
);

function gridAreas(d: Document, selector: string, rows: string[]) {
  const element = d.querySelector(selector);
  if (!element) return false;
  const areas = d.defaultView.getComputedStyle(element).gridTemplateAreas;
  return (
    (areas.match(/"[^"]+"/g) || [])
      .map((row) => row.slice(1, -1).trim().split(/\s+/).join(' '))
      .join('|') === rows.join('|')
  );
}

function inHorizontalOrder(d: Document, first: string, second: string) {
  const a = d.querySelector(first)?.getBoundingClientRect();
  const b = d.querySelector(second)?.getBoundingClientRect();
  return (
    !!a &&
    !!b &&
    a.width > 0 &&
    b.width > 0 &&
    a.right <= b.left + 1 &&
    a.top < b.bottom &&
    b.top < a.bottom
  );
}

function gridItemNamed(d: Document, selector: string, name: string) {
  const element = d.querySelector(selector);
  if (!element) return false;
  const { gridRowStart, gridColumnStart } = d.defaultView.getComputedStyle(element);
  return gridRowStart === name && gridColumnStart === name;
}

const signupChecks = [
  C.script(
    'Komunikat pojawia się dopiero po wysłaniu formularza',
    (d) =>
      d.start.output === '' &&
      d.runs.length === 3 &&
      d.runs.every((run) => run.submitted && run.output),
  ),
  C.script(
    'Kod zatrzymuje domyślne wysłanie formularza',
    (d) => d.runs.length === 3 && d.runs.every((run) => run.prevented),
  ),
  C.script(
    'Komunikat na stronie zawiera właściwe imię i aktywność dla każdego zestawu danych',
    (d) => {
      const outputs = d.runs.map((run) => run.output.toLocaleLowerCase('pl'));
      return (
        new Set(outputs).size === 3 &&
        d.runs.every(({ fields }, index) =>
          Object.values(fields).every((value) =>
            outputs[index].includes(value.toLocaleLowerCase('pl')),
          ),
        )
      );
    },
  ),
];

function gridTracks(doc: Document, selector: string, axis: 'Columns' | 'Rows') {
  const node = doc?.querySelector(selector);
  if (!node) return [];
  const style = doc.defaultView.getComputedStyle(node);
  if (!['grid', 'inline-grid'].includes(style.display)) return [];
  const tracks = (axis === 'Columns' ? style.gridTemplateColumns : style.gridTemplateRows).replace(/\[[^\]]*\]/g, '').trim();
  return tracks
    .split(/\s+/)
    .filter((track) => track.endsWith('px'))
    .map(parseFloat);
}

function hasTwoToOneColumns(doc: Document) {
  const tracks = gridTracks(doc, '.layout', 'Columns');
  return tracks.length === 2 && Math.abs(tracks[0] - 2 * tracks[1]) < 1;
}

function hasMenuDirection(doc: Document, direction: string) {
  return (
    C.style('.menu', 'display', 'flex', '').run(doc, {}) &&
    C.style('.menu', 'flex-direction', direction, '').run(doc, {})
  );
}

export {
  C,
  oneVisibleMain,
  mainAtPageLevel,
  headerNavigation,
  gridAreas,
  inHorizontalOrder,
  gridItemNamed,
  signupChecks,
  gridTracks,
  hasTwoToOneColumns,
  hasMenuDirection,
};
