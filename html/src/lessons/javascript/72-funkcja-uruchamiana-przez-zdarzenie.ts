import type { Lesson } from '../../types';
import { C } from '../checks';

const namedHandlerMarkup =
  '<button id="pokaz" type="button">Pokaż</button>\n<p id="wynik" aria-live="polite"></p>';

const lesson: Lesson = {
  id: 72,
  chapter: 8,
  title: 'Funkcja uruchamiana przez zdarzenie',
  goal: 'Przekaż funkcję `pokazKomunikat` do `addEventListener`, aby komunikat pojawił się dopiero po kliknięciu przycisku.',
  info: 'Użyj `przycisk.addEventListener("click", pokazKomunikat);`.',
  mode: 'javascript',
  starterHTML: namedHandlerMarkup,
  answerHTML: namedHandlerMarkup,
  starterCSS: '',
  answerCSS: '',
  starterJS:
    'const przycisk = document.getElementById("pokaz");\nconst wynik = document.getElementById("wynik");\n\nfunction pokazKomunikat(event) {\n  wynik.textContent = "Przycisk działa!";\n}\n\n// Połącz zdarzenie z funkcją.',
  answerJS:
    'const przycisk = document.getElementById("pokaz");\nconst wynik = document.getElementById("wynik");\n\nfunction pokazKomunikat(event) {\n  wynik.textContent = "Przycisk działa!";\n}\n\nprzycisk.addEventListener("click", pokazKomunikat);',
  jsMarkup: namedHandlerMarkup,
  samples: [''],
  checks: [
    C.script('Przed kliknięciem komunikat jest pusty', (d) => d.start.output === ''),
    C.script('Kliknięcie wyświetla komunikat', (d) => d.runs[0]?.output === 'Przycisk działa!'),
    C.script('Przycisk otrzymuje nazwaną funkcję pokazKomunikat', (d) => d.namedClickHandler),
  ],
  hints: ['Użyj `przycisk.addEventListener("click", pokazKomunikat);`.'],
  theory: {
    what: 'Przeglądarka zgłasza zdarzenie, gdy ktoś kliknie przycisk. Funkcja obsługi zdarzenia to kod, który przeglądarka uruchamia w odpowiedzi na nie.',
    example: `const przycisk = document.getElementById("pokaz");
const wynik = document.getElementById("wynik");

function pokazKomunikat(event) {
  wynik.textContent = "Przycisk działa!";
}

przycisk.addEventListener("click", pokazKomunikat);`,
    steps: [
      '`addEventListener` przyjmuje nazwę zdarzenia i funkcję, którą ma później wywołać.',
      'Zapis `pokazKomunikat` przekazuje funkcję. Dopisanie nawiasów, `pokazKomunikat()`, wywołałoby ją od razu.',
      'Przeglądarka przekazuje do funkcji obiekt zdarzenia. Parametr `event` pozwala odczytać informacje o zdarzeniu. W kolejnym ćwiczeniu z formularzem użyjemy go do zatrzymania domyślnej akcji.',
    ],
    tip: 'Użyj `przycisk.addEventListener("click", pokazKomunikat);`.',
    extra: '',
  },
};

export default lesson;
