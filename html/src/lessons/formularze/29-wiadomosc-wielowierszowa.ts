import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 29,
  chapter: 4,
  title: 'Wiadomość wielowierszowa',
  goal: 'Dodaj do formularza `<textarea id="wiadomosc">` oraz etykietę „Wiadomość” ze zgodnym `for`.',
  info: '`textarea` pozwala wpisać wiele linii tekstu. W odróżnieniu od `input` ma osobny znacznik zamykający.',
  starterHTML: `<form>
  <!-- Pole na długą wiadomość -->
</form>`,
  answerHTML: `<form>
  <label for="wiadomosc">Wiadomość</label>
  <textarea id="wiadomosc" rows="4"></textarea>
</form>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.exists('form textarea', 'Pole textarea'),
    C.attr('form textarea', 'id', 'wiadomosc', 'Id wiadomość'),
    C.attr('form label', 'for', 'wiadomosc', 'Label powiązany z textarea'),
    C.text('label', 'Wiadomość', 'Opis Wiadomość'),
  ],
  hints: ['Użyj `<textarea id="wiadomosc"></textarea>`.'],
  mode: 'html',
  theory: {
    what: 'Pole `textarea` służy do wpisywania wielu linii, np. wiadomości do autora. W przeciwieństwie do `input` ma znacznik zamykający. Możesz mu nadać `id`, `name` oraz powiązać z `label`.',
    example: `<label for="wiadomosc">Wiadomość</label>
<textarea id="wiadomosc" name="wiadomosc"></textarea>`,
    steps: [
      'Tekst użytkownika może mieć kilka wierszy.',
      '`textarea` ma otwarcie `<textarea>` i zamknięcie `</textarea>`.',
      'Podobnie jak input, warto połączyć je z opisową etykietą.',
    ],
    tip: 'Nie pisz `<textarea />` — tu potrzebny jest osobny znacznik zamykający.',
    extra: '',
  },
};

export default lesson;
