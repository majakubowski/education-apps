import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 28,
  chapter: 4,
  title: 'Wymagane pole',
  goal: 'Dodaj do formularza pole tekstowe z atrybutem `required`. Pole powinno mieć etykietę „Nazwisko”.',
  info: 'Atrybut `required` oznacza, że użytkownik musi wypełnić pole przed wysłaniem formularza.',
  starterHTML: `<form>
  <label for="nazwisko">Nazwisko</label>
  <input id="nazwisko" type="text">
</form>`,
  answerHTML: `<form>
  <label for="nazwisko">Nazwisko</label>
  <input id="nazwisko" type="text" required>
</form>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.exists('input[required]', 'Pole wymagane required'),
    C.attr('input[required]', 'id', 'nazwisko', 'Wymagane pole nazwisko'),
    C.labeled('Pole ma etykietę'),
  ],
  hints: ['Dopisz samo słowo `required` wewnątrz otwierającego tagu input.'],
  mode: 'html',
  theory: {
    what: 'Atrybut `required` oznacza pole wymagane. Jest to atrybut logiczny: sama jego obecność ma znaczenie, nie potrzebuje specjalnej wartości. Przeglądarka może zablokować wysłanie formularza, jeśli pole jest puste.',
    example: `<label for="nick">Pseudonim</label>
<input id="nick" name="nick" required>`,
    steps: [
      'Możesz zapisać po prostu `required`.',
      'Dla czytelności możesz także zapisać `required="required"`.',
      'Pamiętaj, że użytkownik musi wiedzieć, które pola są obowiązkowe.',
    ],
    tip: 'Nie wszystkie atrybuty są logiczne. Dla `href`, `src` czy `type` wartość jest konieczna.',
    extra: '',
  },
};

export default lesson;
