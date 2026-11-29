import type { Lesson } from '../../types';
import { JS_START_PAGE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 50,
  chapter: 8,
  title: 'Zapisz tekst w zmiennej',
  goal: 'Wypisz zawartość zmiennej `imie`. Użyj jej nazwy w `console.log`.',
  info: 'Wpisz `console.log(imie);`. Cudzysłowy wokół `imie` spowodowałyby wypisanie samego słowa „imie”.',
  mode: 'javascript',
  starterHTML: JS_START_PAGE,
  answerHTML: JS_START_PAGE,
  starterCSS: '',
  answerCSS: '',
  starterJS: 'const imie = "Ola";\n// Wypisz zawartość zmiennej.',
  answerJS: 'const imie = "Ola";\nconsole.log(imie);',
  jsMarkup: JS_START_PAGE,
  samples: [],
  checks: [C.script('Konsola pokazuje „Ola”', (d) => d.start.logs.includes('Ola'))],
  hints: [
    'Wpisz `console.log(imie);`. Cudzysłowy wokół `imie` spowodowałyby wypisanie samego słowa „imie”.',
  ],
  theory: {
    what: 'Zmiennej nadajemy nazwę, żeby móc się później odwołać do zapisanej wartości. W przykładzie nazwa to **imie**, a zapisana wartość to tekst **Ola**.',
    example: `const imie = "Ola";
console.log(imie);`,
    steps: [
      '`const` zaczyna deklarację zmiennej, której później nie przypiszesz innej wartości.',
      'Po znaku `=` wpisujesz wartość do zapisania.',
      'W `console.log(imie)` przeglądarka odczytuje wartość zmiennej o nazwie `imie`.',
    ],
    tip: 'Wpisz `console.log(imie);`. Cudzysłowy wokół `imie` spowodowałyby wypisanie samego słowa „imie”.',
    extra: '',
  },
};

export default lesson;
