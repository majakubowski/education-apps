import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 7,
  chapter: 1,
  title: 'Tytuł i akapit',
  goal: 'W sekcji `<main>` umieść `<h1>` „Moje hobby” i `<p>` z dowolnym opisem.',
  info: '`h1` to najważniejszy nagłówek strony. `p` reprezentuje osobny akapit tekstu.',
  starterHTML: `<main>
  <!-- Dodaj tytuł i opis -->
</main>`,
  answerHTML: `<main>
  <h1>Moje hobby</h1>
  <p>Moim hobby jest fotografia.</p>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.inside('h1', 'main', 'Nagłówek w main'),
    C.text('h1', 'Moje hobby', 'Tytuł Moje hobby'),
    C.inside('p', 'main', 'Akapit w main'),
    C.custom('Akapit nie jest pusty', (d) => !!d.querySelector('main p')?.textContent.trim()),
  ],
  hints: ['Użyj `<h1>Moje hobby</h1>` i `<p>...</p>`.'],
  mode: 'html',
  theory: {
    what: 'Nagłówki i akapity to podstawa każdej czytelnej strony. `h1` oznacza główny tytuł, natomiast `p` — zwykły akapit. W przeciwieństwie do samego pogrubienia, nagłówek niesie informację o znaczeniu tekstu.',
    example: `<main>
  <h1>Moje hobby</h1>
  <p>Lubię rysować i jeździć na rowerze.</p>
</main>`,
    steps: [
      'Tekst nagłówka umieszcza się pomiędzy `<h1>` i `</h1>`.',
      'Akapit zaczyna się od `<p>` i kończy `</p>`.',
      'Na początku nauki pamiętaj: `h1` oznacza tytuł najważniejszy, nie tylko największe litery.',
    ],
    tip: 'Jeśli wstawisz tekst do `head`, nie będzie zwykłą treścią widoczną w `body`.',
    extra: '',
  },
};

export default lesson;
