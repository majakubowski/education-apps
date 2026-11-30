import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 11,
  chapter: 1,
  title: 'Hierarchia nagłówków',
  goal: 'Dodaj na stronie kolejno nagłówki `<h1>`, `<h2>` i `<h3>`, a pod każdym krótki akapit.',
  info: 'Nie wybieraj numeru nagłówka według wielkości czcionki. Wybieraj go według poziomu informacji, a wygląd ustawisz później w CSS.',
  starterHTML: `<main>
  <!-- Główny tytuł, temat i podtemat -->
</main>`,
  answerHTML: `<main>
  <h1>Podróże</h1><p>O moich podróżach.</p>
  <h2>Europa</h2><p>Moje ulubione kraje.</p>
  <h3>Polska</h3><p>Moje ulubione miasta.</p>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.exists('main h1', 'Główny h1'),
    C.exists('main h2', 'Nagłówek h2'),
    C.exists('main h3', 'Nagłówek h3'),
    C.order('h1', 'h2', 'H1 przed h2'),
    C.order('h2', 'h3', 'H2 przed h3'),
    C.many('main p', 3, 'Co najmniej trzy akapity'),
  ],
  hints: ['Najpierw h1, później h2, a na końcu h3.'],
  mode: 'html',
  theory: {
    what: 'Nagłówki HTML tworzą hierarchię od `h1` do `h6`. Nie chodzi tylko o rozmiar czcionki: poziomy pokazują, które tematy są nadrzędne, a które stanowią podtematy. Dobrze uporządkowana strona przypomina konspekt wypracowania.',
    example: `<h1>Podróże</h1>
<h2>Europa</h2>
<h3>Polska</h3>
<p>Moje ulubione miejsca.</p>`,
    steps: [
      '`h1` to główny temat.',
      '`h2` to dział, a `h3` to poddział.',
      'Nie przeskakuj poziomów bez potrzeby — np. bezpośrednio z `h1` na `h4`.',
    ],
    tip: 'Wygląd nagłówków zmienisz za pomocą CSS, więc nie dobieraj ich tylko po wielkości.',
    extra: '',
  },
};

export default lesson;
