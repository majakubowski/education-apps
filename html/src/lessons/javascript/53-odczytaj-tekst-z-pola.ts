import type { Lesson } from '../../types';
import { JS_FORM, JS_SAMPLES } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 53,
  chapter: 8,
  title: 'Odczytaj tekst z pola',
  goal: 'Zmień linię wewnątrz gotowego kliknięcia tak, żeby konsola wyświetlała wpisane imię. Uruchom kod, wpisz imię i kliknij „Pokaż”.',
  info: 'Wewnątrz gotowej obsługi kliknięcia zmień `console.log(pole);` na `console.log(pole.value);`.',
  mode: 'javascript',
  starterHTML: JS_FORM,
  answerHTML: JS_FORM,
  starterCSS: '',
  answerCSS: '',
  starterJS:
    'const pole = document.getElementById("imie");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  console.log(pole);\n});',
  answerJS:
    'const pole = document.getElementById("imie");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  console.log(pole.value);\n});',
  jsMarkup: JS_FORM,
  samples: JS_SAMPLES,
  checks: [
    C.script('Konsola pokazuje aktualne imię po każdym kliknięciu', (d) =>
      d.runs.every((run) => run.logs.includes(run.name)),
    ),
  ],
  hints: [
    'Wewnątrz gotowej obsługi kliknięcia zmień `console.log(pole);` na `console.log(pole.value);`.',
  ],
  theory: {
    what: 'Zmienna `pole` przechowuje element formularza. Dopiero **pole.value** oznacza tekst, który użytkownik wpisał do tego pola.',
    example: `const pole = document.getElementById("imie");
// Wewnątrz obsługi kliknięcia:
console.log(pole.value);`,
    steps: [
      '`pole` wskazuje na całe pole HTML.',
      '`pole.value` odczytuje jego aktualną wartość.',
      'Gotowa obsługa kliknięcia pozwala odczytać pole po wpisaniu imienia.',
    ],
    tip: 'Wewnątrz gotowej obsługi kliknięcia zmień `console.log(pole);` na `console.log(pole.value);`.',
    extra: '',
  },
};

export default lesson;
