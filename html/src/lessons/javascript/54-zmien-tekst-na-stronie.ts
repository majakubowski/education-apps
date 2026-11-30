import type { Lesson } from '../../types';
import { JS_FORM } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 54,
  chapter: 8,
  title: 'Zmień tekst na stronie',
  goal: 'Ustaw tekst akapitu `wynik` na „Witaj w klubie!”. Uruchom kod i zobacz zmianę w podglądzie.',
  info: 'Dopisz `wynik.textContent = "Witaj w klubie!";`.',
  mode: 'javascript',
  starterHTML: JS_FORM,
  answerHTML: JS_FORM,
  starterCSS: '',
  answerCSS: '',
  starterJS:
    'const wynik = document.getElementById("wynik");\n// Wpisz tu instrukcję zmiany tekstu.',
  answerJS:
    'const wynik = document.getElementById("wynik");\nwynik.textContent = "Witaj w klubie!";',
  jsMarkup: JS_FORM,
  samples: [],
  checks: [
    C.script('Akapit pokazuje „Witaj w klubie!”', (d) => d.start.output === 'Witaj w klubie!'),
  ],
  hints: ['Dopisz `wynik.textContent = "Witaj w klubie!";`.'],
  theory: {
    what: 'Za pomocą **textContent** ustawiamy tekst wewnątrz znalezionego elementu. W tym zadaniu widoczny akapit ma w HTML identyfikator `wynik`.',
    example: `const wynik = document.getElementById("wynik");
wynik.textContent = "Witaj w klubie!";`,
    steps: [
      'Najpierw znajdź akapit przez jego identyfikator.',
      'Po kropce dopisz `textContent`, aby wskazać tekst elementu.',
      'Wartość po znaku `=` pojawi się na stronie.',
    ],
    tip: 'Dopisz `wynik.textContent = "Witaj w klubie!";`.',
    extra: '',
  },
};

export default lesson;
