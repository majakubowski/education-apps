import type { Lesson } from '../../types';
import { JS_FORM } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 52,
  chapter: 8,
  title: 'Znajdź pole w dokumencie',
  goal: 'Uzupełnij identyfikator w `getElementById`, żeby `pole` wskazywało pole „Imię”. Uruchom kod i znajdź `INPUT` w konsoli.',
  info: 'Zamień „pokaz” na „imie”. Pierwszy identyfikator wskazuje przycisk, a drugi pole tekstowe.',
  mode: 'javascript',
  starterHTML: JS_FORM,
  answerHTML: JS_FORM,
  starterCSS: '',
  answerCSS: '',
  starterJS: 'const pole = document.getElementById("pokaz");\nconsole.log(pole.tagName);',
  answerJS: 'const pole = document.getElementById("imie");\nconsole.log(pole.tagName);',
  jsMarkup: JS_FORM,
  samples: [],
  checks: [C.script('Znalezione pole jest elementem INPUT', (d) => d.start.logs.includes('INPUT'))],
  hints: [
    'Zamień „pokaz” na „imie”. Pierwszy identyfikator wskazuje przycisk, a drugi pole tekstowe.',
  ],
  theory: {
    what: '**document** oznacza dokument strony. `document.getElementById("imie")` szuka elementu, który w HTML ma zapis `id="imie"`. Znaleziony element możemy zapisać w zmiennej.',
    example: `const pole = document.getElementById("imie");
console.log(pole.tagName);`,
    steps: [
      'W podglądzie pole „Imię” ma znacznik `<input>` i identyfikator `imie`.',
      'Wpisz identyfikator dokładnie tak jak w HTML, bez znaku `#`.',
      'Gotowa linia z `tagName` pokazuje, jaki typ elementu odnaleziono.',
    ],
    tip: 'Zamień „pokaz” na „imie”. Pierwszy identyfikator wskazuje przycisk, a drugi pole tekstowe.',
    extra: '',
  },
};

export default lesson;
