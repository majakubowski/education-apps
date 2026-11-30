import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 30,
  chapter: 4,
  title: 'Mini-projekt: formularz kontaktowy',
  goal: 'Zbuduj `<form>` z oznaczonym etykietą polem `email`, listą `<select>` zawierającą co najmniej dwie opcje `<option>`, polem `<textarea>` i przyciskiem `type="submit"`.',
  info: 'W prawdziwej aplikacji HTML określa strukturę formularza, a wysłanie i obsługa danych wymagają dodatkowego rozwiązania po stronie aplikacji.',
  starterHTML: `<h1>Kontakt z nami</h1>
<!-- Wstaw formularz -->`,
  answerHTML: `<h1>Kontakt z nami</h1>
<form>
  <label for="email">E-mail</label>
  <input id="email" type="email" required>
  <label for="temat">Temat</label>
  <select id="temat"><option>Pytanie</option><option>Opinia</option></select>
  <label for="tresc">Wiadomość</label>
  <textarea id="tresc"></textarea>
  <button type="submit">Wyślij</button>
</form>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.exists('form', 'Formularz'),
    C.exists('form input[type="email"]', 'Pole email'),
    C.exists('form select', 'Lista rozwijana select'),
    C.many('form select option', 2, 'Co najmniej dwie opcje'),
    C.exists('form textarea', 'Pole wiadomości'),
    C.exists('form button[type="submit"]', 'Przycisk wysyłania'),
    C.allHave('form input', 'id', 'Input ma id'),
  ],
  hints: [
    'W select umieść np. `<option>Pytanie</option>`.',
    'Dodaj `<button type="submit">Wyślij</button>` na końcu form.',
  ],
  mode: 'html',
  theory: {
    what: 'Formularz kontaktowy to suma mniejszych umiejętności. Użyj `form`, widocznych etykiet, odpowiednich typów pól, pola wielowierszowego i przycisku. Nawet gdy formularz nie wysyła danych, jego HTML powinien być zrozumiały.',
    example: `<form>
  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" required>
  <label for="tresc">Treść</label>
  <textarea id="tresc" name="tresc"></textarea>
  <button type="submit">Wyślij</button>
</form>`,
    steps: [
      'Wszystkie pola umieść w `form`.',
      'Dopasuj `for` etykiet do `id` pól.',
      'Zadbaj o wymagane pola i sensowne etykiety.',
    ],
    tip: 'Pamiętaj: w tej aplikacji JavaScript formularza jest wyłączony, więc nic nie jest wysyłane.',
    extra: '',
  },
};

export default lesson;
