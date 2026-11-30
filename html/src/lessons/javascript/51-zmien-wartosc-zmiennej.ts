import type { Lesson } from '../../types';
import { JS_START_PAGE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 51,
  chapter: 8,
  title: 'Zmień wartość zmiennej',
  goal: 'Między pierwszą a ostatnią linią przypisz zmiennej `imie` nową wartość „Maja”.',
  info: 'Dopisz `imie = "Maja";`. Słowo `let` jest potrzebne przy pierwszej deklaracji.',
  mode: 'javascript',
  starterHTML: JS_START_PAGE,
  answerHTML: JS_START_PAGE,
  starterCSS: '',
  answerCSS: '',
  starterJS: 'let imie = "Ola";\n// Tutaj zmień wartość.\nconsole.log(imie);',
  answerJS: 'let imie = "Ola";\nimie = "Maja";\nconsole.log(imie);',
  jsMarkup: JS_START_PAGE,
  samples: [],
  checks: [C.script('Po zmianie konsola pokazuje „Maja”', (d) => d.start.logs.includes('Maja'))],
  hints: ['Dopisz `imie = "Maja";`. Słowo `let` jest potrzebne przy pierwszej deklaracji.'],
  theory: {
    what: 'Gdy planujemy przypisać zmiennej inną wartość, deklarujemy ją przez **let**. Druga linia przykładu używa istniejącej nazwy, by przypisać nowy tekst.',
    example: `let imie = "Ola";
imie = "Maja";
console.log(imie);`,
    steps: [
      '`let imie = "Ola";` tworzy zmienną z początkową wartością.',
      '`imie = "Maja";` przypisuje nową wartość tej samej zmiennej.',
      'W wyniku zobaczysz ostatnią przypisaną wartość.',
    ],
    tip: 'Dopisz `imie = "Maja";`. Słowo `let` jest potrzebne przy pierwszej deklaracji.',
    extra:
      'W starszych przykładach spotkasz `var imie = "Ola";`. To także sposób deklarowania zmiennej. W tych krótkich ćwiczeniach używamy `let` do wartości, które chcemy później przypisać na nowo, i `const` do pozostałych.',
  },
};

export default lesson;
