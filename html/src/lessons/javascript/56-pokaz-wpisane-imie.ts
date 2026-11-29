import type { Lesson } from '../../types';
import { JS_FORM, JS_SAMPLES } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 56,
  chapter: 8,
  title: 'Pokaż wpisane imię',
  goal: 'Uzupełnij powitanie w akapicie. Dla imienia „Ola” strona ma wyświetlić „Cześć, Ola!”. Zmień imię i kliknij „Pokaż” ponownie.',
  info: 'Pod linią z `const imie = pole.value;` dopisz `wynik.textContent = "Cześć, " + imie + "!";`.',
  mode: 'javascript',
  starterHTML: JS_FORM,
  answerHTML: JS_FORM,
  starterCSS: '',
  answerCSS: '',
  starterJS:
    'const pole = document.getElementById("imie");\nconst wynik = document.getElementById("wynik");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  const imie = pole.value;\n  // Zmień tekst akapitu.\n});',
  answerJS:
    'const pole = document.getElementById("imie");\nconst wynik = document.getElementById("wynik");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  const imie = pole.value;\n  wynik.textContent = "Cześć, " + imie + "!";\n});',
  jsMarkup: JS_FORM,
  samples: JS_SAMPLES,
  checks: [
    C.script('Powitanie zmienia się razem z imieniem w formularzu', (d) =>
      d.runs.every((run) => run.output === 'Cześć, ' + run.name + '!'),
    ),
  ],
  hints: [
    'Pod linią z `const imie = pole.value;` dopisz `wynik.textContent = "Cześć, " + imie + "!";`.',
  ],
  theory: {
    what: 'Składamy znane kroki. Po kliknięciu odczytujemy imię z `.value`, a potem wpisujemy powitanie do akapitu przez `.textContent`. Znak `+` pozwala skleić kawałki tekstu.',
    example: `const imie = pole.value;
wynik.textContent = "Cześć, " + imie + "!";`,
    steps: [
      'Odczytaj tekst z pola dopiero w obsłudze kliknięcia.',
      'Połącz początek powitania, imię i wykrzyknik.',
      'Przypisz cały tekst do `wynik.textContent`.',
    ],
    tip: 'Pod linią z `const imie = pole.value;` dopisz `wynik.textContent = "Cześć, " + imie + "!";`.',
    extra: '',
  },
};

export default lesson;
