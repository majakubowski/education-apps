import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 25,
  chapter: 4,
  title: 'Pierwszy formularz',
  goal: 'Utwórz `<form>` zawierający pole `<input>` i przycisk `<button>Wyślij</button>`.',
  info: 'Formularze pozwalają użytkownikowi wpisywać i wysyłać dane. W tym kursie ich wysyłanie jest zablokowane w podglądzie.',
  starterHTML: `<h1>Kontakt</h1>
<!-- Formularz -->`,
  answerHTML: `<h1>Kontakt</h1>
<form>
  <input type="text">
  <button type="submit">Wyślij</button>
</form>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.exists('form', 'Element form'),
    C.exists('form input', 'Pole input'),
    C.text('form button', 'Wyślij', 'Przycisk Wyślij'),
  ],
  hints: ['Form otwiera się przez `<form>` i zamyka przez `</form>`.'],
  mode: 'html',
  theory: {
    what: 'Formularz pozwala użytkownikowi wprowadzać dane. Jego kontenerem jest `form`; poszczególne pola tworzymy przez `input`, a przycisk przez `button`. W tym kursie uczymy się budowy formularza — nie wysyłamy danych do serwera.',
    example: `<form>
  <input type="text" name="imie">
  <button type="submit">Wyślij</button>
</form>`,
    steps: [
      '`form` otwiera i zamyka formularz.',
      '`input` to element pusty — nie potrzebuje `</input>`.',
      '`type="text"` oznacza zwykłe jednoliniowe pole tekstowe.',
    ],
    tip: 'Na razie wpisywanie danych nie spowoduje ich zapisania poza podglądem.',
    extra: '',
  },
};

export default lesson;
