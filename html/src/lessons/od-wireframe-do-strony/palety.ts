export const colorRoles = {
  '--background': 'Tło całej strony',
  '--surface': 'Tło kart i tekst na przyciskach',
  '--secondary': 'Tło nagłówka i stopki',
  '--primary': 'Tło przycisków i kolor akcentów',
  '--primary-dark': 'Kolor wyróżnionego tekstu i przycisku po najechaniu',
  '--accent': 'Tło ciekawostki',
  '--text': 'Kolor zwykłego tekstu',
  '--border': 'Obramowania i linie podziału',
  '--logo-green': 'Początek gradientu logo',
  '--logo-olive': 'Środek gradientu logo',
  '--logo-copper': 'Koniec gradientu logo',
} as const;

export const wireframePalettes = [
  {
    label: 'Pastelowa lawenda',
    colors: {
      '--background': '#f8f5fb', '--surface': '#ffffff', '--secondary': '#ede2f6',
      '--primary': '#694888', '--primary-dark': '#52336e', '--accent': '#f9e4ed',
      '--text': '#3d314a', '--border': '#cfbfdf', '--logo-green': '#54418b',
      '--logo-olive': '#70428e', '--logo-copper': '#96466b',
    },
  },
  {
    label: 'Pastelowa mięta',
    colors: {
      '--background': '#f2faf7', '--surface': '#ffffff', '--secondary': '#d9f0e5',
      '--primary': '#316c58', '--primary-dark': '#245142', '--accent': '#e5f2d5',
      '--text': '#223d34', '--border': '#a7cbbd', '--logo-green': '#236b53',
      '--logo-olive': '#526e29', '--logo-copper': '#87602f',
    },
  },
  {
    label: 'Pastelowa brzoskwinia',
    colors: {
      '--background': '#fff7f2', '--surface': '#ffffff', '--secondary': '#f8e0d4',
      '--primary': '#925046', '--primary-dark': '#713a34', '--accent': '#fff0d6',
      '--text': '#4c3432', '--border': '#dfb7aa', '--logo-green': '#7d423a',
      '--logo-olive': '#8c4e3a', '--logo-copper': '#875526',
    },
  },
  {
    label: 'Nocny granat',
    colors: {
      '--background': '#101726', '--surface': '#1b263b', '--secondary': '#202f49',
      '--primary': '#a8c7ff', '--primary-dark': '#e1ecff', '--accent': '#302a48',
      '--text': '#e6ecf8', '--border': '#536684', '--logo-green': '#a8d7ff',
      '--logo-olive': '#c5c6ff', '--logo-copper': '#f0b5ed',
    },
  },
  {
    label: 'Ciemny las',
    colors: {
      '--background': '#101b17', '--surface': '#1b2b25', '--secondary': '#22382f',
      '--primary': '#a6d8b8', '--primary-dark': '#d7f0dc', '--accent': '#343a25',
      '--text': '#e4f0e7', '--border': '#527463', '--logo-green': '#a4e0b4',
      '--logo-olive': '#d1df99', '--logo-copper': '#f2c99a',
    },
  },
  {
    label: 'Ciemna śliwka',
    colors: {
      '--background': '#201620', '--surface': '#312233', '--secondary': '#452b43',
      '--primary': '#f0b6d9', '--primary-dark': '#ffe3f2', '--accent': '#49323b',
      '--text': '#f4e3ee', '--border': '#855e7f', '--logo-green': '#d5b9ff',
      '--logo-olive': '#f0b0dd', '--logo-copper': '#ffc0a4',
    },
  },
  {
    label: 'Generowana z OKLCH',
    colors: {
      '--primary': 'oklch(48% 0.15 295)',
      '--background': 'color-mix(in oklab, var(--primary) 5%, white)',
      '--surface': 'white',
      '--secondary': 'color-mix(in oklab, var(--primary) 18%, white)',
      '--primary-dark': 'color-mix(in oklab, var(--primary) 80%, black)',
      '--accent': 'color-mix(in oklab, var(--primary) 10%, white)',
      '--text': 'color-mix(in oklab, var(--primary) 55%, black)',
      '--border': 'color-mix(in oklab, var(--primary) 35%, white)',
      '--logo-green': 'var(--primary-dark)',
      '--logo-olive': 'var(--primary)',
      '--logo-copper': 'color-mix(in oklab, var(--primary) 60%, oklch(55% 0.14 35))',
    },
  },
];

type ColorName = keyof typeof colorRoles;
type Colors = Partial<Record<ColorName, string>>;

function isColorName(name: string): name is ColorName {
  return Object.hasOwn(colorRoles, name);
}

function rootBlocks(css: string) {
  return [...css.matchAll(/(^|\n)([ \t]*:root\s*\{)([^{}]*)(\})/g)];
}

function colorDeclarations() {
  return /((?:^|;)(?:\s|\/\*[\s\S]*?\*\/)*)((--[\w-]+)\s*:\s*)([^;]*?)(?=;|$)/g;
}

export function readPaletteColors(css: string): Colors {
  const colors: Colors = {};
  for (const root of rootBlocks(css)) {
    for (const [, , , name, value] of root[3].matchAll(colorDeclarations())) {
      if (isColorName(name)) colors[name] = value.trim();
    }
  }
  return colors;
}

export function applyPaletteColors(css: string, colors: Colors) {
  const root = rootBlocks(css).at(-1);
  const remaining = { ...colors };
  const existing = (root?.[3] ?? '').replace(colorDeclarations(), (whole, prefix, key, name: string, value: string) => {
    if (!isColorName(name) || colors[name] === undefined) return whole;
    delete remaining[name];
    return prefix + key + colors[name] + (value.match(/\s*$/)?.[0] ?? '');
  });
  const additions = Object.entries(remaining).map(([name, value]) => `  ${name}: ${value};`).join('\n');
  const end = existing.replace(/\/\*[\s\S]*?\*\//g, '').trimEnd();
  const separator = end && !end.endsWith(';') ? ';' : '';
  const body = additions ? existing.trimEnd() + separator + '\n' + additions + '\n' : existing;
  if (!root) return css + '\n\n:root {' + body + '}\n';
  const replacement = root[1] + root[2] + body + root[4];
  return css.slice(0, root.index) + replacement + css.slice(root.index + root[0].length);
}
