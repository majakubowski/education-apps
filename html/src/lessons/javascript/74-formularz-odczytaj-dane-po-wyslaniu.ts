import type { Lesson } from '../../types';
import { signupForm, signupSamples, signupScript, signupStarter } from '../examples';
import { signupChecks } from '../checks';

const lesson: Lesson = {
  id: 74,
  chapter: 8,
  title: 'Formularz — odczytaj dane po wysłaniu',
  goal: 'Obsłuż wysłanie formularza i pokaż pod nim np. „Ola — wybrana aktywność: robotyka.”. Wstaw aktualne imię i wybraną aktywność.',
  info: 'Podepnij zdarzenie do formularza, a odczyt obu pól umieść w środku funkcji, aby pobrać dane w chwili wysłania.',
  mode: 'javascript',
  starterHTML: '<h1>Zapisy do klubu</h1>\n' + signupForm,
  answerHTML: '<h1>Zapisy do klubu</h1>\n' + signupForm,
  starterCSS: '',
  answerCSS: '',
  starterJS: signupStarter,
  answerJS: signupScript,
  jsMarkup: '<h1>Zapisy do klubu</h1>\n' + signupForm,
  samples: signupSamples,
  checks: signupChecks,
  hints: [
    'Podepnij zdarzenie do formularza, a odczyt obu pól umieść w środku funkcji, aby pobrać dane w chwili wysłania.',
  ],
  theory: {
    what: 'Gdy użytkownik wyśle poprawnie wypełniony formularz, przeglądarka zgłasza zdarzenie `submit` na elemencie `<form>`. Może je wywołać przycisk `type="submit"` albo Enter w polu tekstowym.',
    example: `const formularz = document.querySelector("#zapisy");
const wynik = document.querySelector("#wynik");

function obsluzFormularz(event) {
  event.preventDefault();
  const imie = formularz.elements.imie.value;
  const aktywnosc = formularz.elements.aktywnosc.value;
  wynik.textContent = imie + " — wybrana aktywność: " + aktywnosc + ".";
}

formularz.addEventListener("submit", obsluzFormularz);`,
    steps: [
      '`document.querySelector("#zapisy")` szuka elementu pasującego do selektora CSS. Znak # oznacza identyfikator, więc szukamy formularza z `id="zapisy"`.',
      'W `formularz.addEventListener("submit", obsluzFormularz)` przekazujemy funkcję do późniejszego wywołania. `event.preventDefault()` zatrzymuje domyślną akcję, która mogłaby przenieść na inną stronę.',
      '`formularz.elements` daje dostęp do kontrolek. `formularz.elements.imie.value` odczytuje aktualną wartość pola z `name="imie"`. Tak samo odczytujemy wybraną opcję z listy `aktywnosc`.',
      '`+` łączy kawałki tekstu. `wynik.textContent` wstawia gotowy tekst do akapitu pod formularzem.',
    ],
    tip: 'Podepnij zdarzenie do formularza, a odczyt obu pól umieść w środku funkcji, aby pobrać dane w chwili wysłania.',
    extra:
      'Atrybut required wymaga uzupełnienia imienia. Wypróbuj wysłanie pustego formularza, potem wpisz imię i naciśnij Enter.',
  },
};

export default lesson;
