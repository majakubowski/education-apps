import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 4,
  chapter: 0,
  title: 'Artykuł w części głównej',
  goal: 'W `<main>` dodaj `<article>`, a w nim nagłówek `<h2>` o treści „Pierwszy wpis” i akapit `<p>` z dowolnym tekstem.',
  info: '`article` to samodzielna porcja treści, np. wpis blogowy. `h2` jest podtytułem, a `p` — akapitem.',
  starterHTML: `<header><h1>Mój blog</h1></header>
<main>
  <!-- Tu dodaj artykuł -->
</main>
<footer>Do zobaczenia!</footer>`,
  answerHTML: `<header><h1>Mój blog</h1></header>
<main>
  <article>
    <h2>Pierwszy wpis</h2>
    <p>Uczę się budować strony w HTML.</p>
  </article>
</main>
<footer>Do zobaczenia!</footer>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.inside('article', 'main', 'Article wewnątrz main'),
    C.inside('article h2', 'main', 'Nagłówek h2 w artykule'),
    C.text('article h2', 'Pierwszy wpis', 'Tytuł Pierwszy wpis'),
    C.exists('article p', 'Akapit w artykule'),
  ],
  hints: ['Wewnątrz main napisz `<article>...</article>`.'],
  mode: 'html',
  theory: {
    what: 'Artykuł `article` to treść, która może mieć sens także samodzielnie, na przykład wpis blogowy. W jego środku możesz zagnieżdżać kolejne elementy: tytuł `h2` i akapit `p`. Zagnieżdżanie przypomina pudełka umieszczone jedno w drugim.',
    example: `<main>
  <article>
    <h2>Pierwszy wpis</h2>
    <p>Witaj na moim blogu.</p>
  </article>
</main>`,
    steps: [
      'Znacznik wewnętrzny musi zostać zamknięty przed zewnętrznym.',
      'Poprawnie: `<article><p>Tekst</p></article>`.',
      'Niepoprawnie: `<article><p>Tekst</article></p>`.',
    ],
    tip: 'Wcięcia nie są obowiązkowe dla przeglądarki, ale znacznie ułatwiają czytanie kodu.',
    extra: '',
  },
};

export default lesson;
