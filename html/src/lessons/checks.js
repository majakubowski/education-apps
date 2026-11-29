const C = {
  exists: (selector, label) => ({ label, run: (d) => !!d.querySelector(selector) }),
  many: (selector, n, label) => ({ label, run: (d) => d.querySelectorAll(selector).length >= n }),
  attr: (selector, name, value, label) => ({
    label,
    run: (d) => {
      const el = d.querySelector(selector);
      if (!el || !el.hasAttribute(name)) return false;
      const v = (el.getAttribute(name) || '').trim();
      return value === undefined ? v.length > 0 : v.toLowerCase() === String(value).toLowerCase();
    },
  }),
  inside: (selector, parent, label) => ({
    label,
    run: (d) => {
      const el = d.querySelector(selector);
      return !!el && !!el.parentElement?.closest(parent);
    },
  }),
  text: (selector, term, label) => ({
    label,
    run: (d) =>
      [...d.querySelectorAll(selector)].some((el) =>
        (el.textContent || '').toLocaleLowerCase('pl').includes(term.toLocaleLowerCase('pl')),
      ),
  }),
  order: (a, b, label) => ({
    label,
    run: (d) => {
      const x = d.querySelector(a),
        y = d.querySelector(b);
      return !!x && !!y && !!(x.compareDocumentPosition(y) & 4);
    },
  }),
  doctype: (label) => ({
    label,
    run: (d) => !!d.doctype && d.doctype.name.toLowerCase() === 'html',
  }),
  lang: (lang, label) => ({
    label,
    run: (d) => d.documentElement.getAttribute('lang')?.toLowerCase() === lang,
  }),
  title: (label) => ({ label, run: (d) => !!d.querySelector('head title')?.textContent.trim() }),
  labeled: (label) => ({
    label,
    run: (d) =>
      [...d.querySelectorAll('label[for]')].some((el) => {
        const id = el.htmlFor;
        return !!id && !!d.getElementById(id) && el.textContent.trim().length > 0;
      }),
  }),
  allHave: (selector, attribute, label) => ({
    label,
    run: (d) => {
      const nodes = [...d.querySelectorAll(selector)];
      return (
        nodes.length > 0 &&
        nodes.every((el) => (el.getAttribute(attribute) || '').trim().length > 0)
      );
    },
  }),
  style: (selector, property, expected, label) => ({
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
  cssRule: (pattern, label) => ({
    label,
    run: (d) => {
      const sheet = d.getElementById('student-css')?.sheet;
      if (!sheet) return false;
      const flatten = (rules) =>
        Array.from(rules)
          .map((r) => r.cssText + (r.cssRules ? '\n' + flatten(r.cssRules) : ''))
          .join('\n');
      return pattern.test(flatten(sheet.cssRules));
    },
  }),
  cssMedia: (label) => ({
    label,
    run: (d) => {
      const sheet = d.getElementById('student-css')?.sheet;
      return !!sheet && Array.from(sheet.cssRules).some((r) => r.type === 4);
    },
  }),
  courseImage: (label) => ({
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
  custom: (label, fn) => ({ label, run: fn }),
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

function gridAreas(d, selector, rows) {
  const element = d.querySelector(selector);
  if (!element) return false;
  const areas = d.defaultView.getComputedStyle(element).gridTemplateAreas;
  return (
    (areas.match(/"[^"]+"/g) || [])
      .map((row) => row.slice(1, -1).trim().split(/\s+/).join(' '))
      .join('|') === rows.join('|')
  );
}

function inHorizontalOrder(d, first, second) {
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

function gridItemNamed(d, selector, name) {
  const element = d.querySelector(selector);
  if (!element) return false;
  const { gridRowStart, gridColumnStart } = d.defaultView.getComputedStyle(element);
  return gridRowStart === name && gridColumnStart === name;
}

const signupChecks = [
  C.custom(
    'Komunikat pojawia się dopiero po wysłaniu formularza',
    (d) =>
      d.start.output === '' &&
      d.runs.length === 3 &&
      d.runs.every((run) => run.submitted && run.output),
  ),
  C.custom(
    'Kod zatrzymuje domyślne wysłanie formularza',
    (d) => d.runs.length === 3 && d.runs.every((run) => run.prevented),
  ),
  C.custom(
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

function gridTracks(doc, selector, axis) {
  const node = doc?.querySelector(selector);
  if (!node) return [];
  const style = doc.defaultView.getComputedStyle(node);
  if (!['grid', 'inline-grid'].includes(style.display)) return [];
  const tracks = style['gridTemplate' + axis].replace(/\[[^\]]*\]/g, '').trim();
  return tracks
    .split(/\s+/)
    .filter((track) => track.endsWith('px'))
    .map(parseFloat);
}

function hasTwoToOneColumns(doc) {
  const tracks = gridTracks(doc, '.layout', 'Columns');
  return tracks.length === 2 && Math.abs(tracks[0] - 2 * tracks[1]) < 1;
}

function hasMenuDirection(doc, direction) {
  return (
    C.style('.menu', 'display', 'flex', '').run(doc) &&
    C.style('.menu', 'flex-direction', direction, '').run(doc)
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
