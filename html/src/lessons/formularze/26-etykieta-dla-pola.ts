import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 26,
  chapter: 4,
  title: 'Etykieta dla pola',
  goal: 'Dodaj pole tekstowe `<input id="imie">` i skojarzoną z nim etykietę `<label for="imie">Imię</label>` w istniejącym formularzu.',
  info: 'Etykieta `label` mówi, do czego służy pole. `for` musi wskazywać dokładnie ten sam identyfikator co `id` pola.',
  starterHTML: `<form>
  <!-- Etykieta i pole tekstowe -->
</form>`,
  answerHTML: `<form>
  <label for="imie">Imię</label>
  <input id="imie" type="text">
</form>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.attr('form input', 'id', 'imie', 'Pole ma id=imie'),
    C.attr('form label', 'for', 'imie', 'Etykieta wskazuje id=imie'),
    C.text('form label', 'Imię', 'Etykieta Imię'),
    C.labeled('Etykieta jest faktycznie połączona z polem'),
  ],
  hints: ['Połącz `label for="imie"` z `input id="imie"`.'],
  mode: 'html',
  theory: {
    what: 'Etykieta `label` informuje, do czego służy pole formularza. Najczęściej łączymy ją z polem poprzez `for` wskazujące na jego `id`. Gdy `for="imie"` i `id="imie"` są identyczne, kliknięcie etykiety może ustawić kursor w polu.',
    example: `<label for="imie">Twoje imię</label>
<input id="imie" name="imie" type="text">`,
    steps: [
      '`id` jest identyfikatorem elementu na stronie.',
      '`for` w `label` powinno mieć dokładnie tę samą wartość co `id` pola.',
      'Etykieta pomaga użytkownikom i technologiom wspomagającym.',
    ],
    tip: 'Nie myl `name` (nazwa przekazywanej wartości) z `id` (identyfikator w dokumencie).',
    extra: '',
  },
};

export default lesson;
