import type { Lesson } from '../../types';
import { JS_FORM } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 55,
  chapter: 8,
  title: 'Uruchom kod po kliknięciu',
  goal: 'Przenieś linię zmieniającą akapit do miejsca oznaczonego komentarzem wewnątrz obsługi kliknięcia. Napis ma pojawić się dopiero po naciśnięciu „Pokaż”.',
  info: 'Wytnij linię z `wynik.textContent` nad obsługą kliknięcia i wklej ją między klamry.',
  mode: 'javascript',
  starterHTML: JS_FORM,
  answerHTML: JS_FORM,
  starterCSS: '',
  answerCSS: '',
  starterJS:
    'const wynik = document.getElementById("wynik");\nconst przycisk = document.getElementById("pokaz");\n\nwynik.textContent = "Kliknięto przycisk!";\n\nprzycisk.addEventListener("click", function () {\n  // Tutaj ma trafić linia zmieniająca tekst.\n});',
  answerJS:
    'const wynik = document.getElementById("wynik");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  wynik.textContent = "Kliknięto przycisk!";\n});',
  jsMarkup: JS_FORM,
  samples: [''],
  checks: [
    C.script('Akapit jest pusty przed kliknięciem', (d) => d.start.output === ''),
    C.script(
      'Po kliknięciu pojawia się komunikat',
      (d) => d.runs[0]?.output === 'Kliknięto przycisk!',
    ),
  ],
  hints: ['Wytnij linię z `wynik.textContent` nad obsługą kliknięcia i wklej ją między klamry.'],
  theory: {
    what: '`addEventListener` mówi przeglądarce, na jakie działanie ma reagować. Tu działaniem jest kliknięcie przycisku. Kod wewnątrz klamer zostanie wykonany za każdym razem, gdy ktoś naciśnie „Pokaż”.',
    example: `przycisk.addEventListener("click", function () {
  wynik.textContent = "Kliknięto przycisk!";
});`,
    steps: [
      '`przycisk` wskazuje element, którego kliknięcia słuchamy.',
      '`"click"` to nazwa zdarzenia.',
      'W klamrach po `function ()` wpisujemy instrukcje do wykonania po kliknięciu.',
    ],
    tip: 'Wytnij linię z `wynik.textContent` nad obsługą kliknięcia i wklej ją między klamry.',
    extra: '',
  },
};

export default lesson;
