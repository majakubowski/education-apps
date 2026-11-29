import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 21,
  chapter: 3,
  title: 'Informacje poboczne',
  goal: 'Dodaj `<aside>` poza `<main>`, a wewnątrz niego nagłówek `<h2>` „Czy wiesz, że...?” i akapit.',
  info: '`aside` mieści treść związaną z głównym tematem, ale niebędącą jego najważniejszą częścią.',
  starterHTML: '<main><h1>Życie szkoły</h1><p>Dziś rozmawiamy o nauce.</p></main>',
  answerHTML: `<main><h1>Życie szkoły</h1><p>Dziś rozmawiamy o nauce.</p></main>
<aside><h2>Czy wiesz, że...?</h2><p>HTML opisuje strukturę strony.</p></aside>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.exists('aside', 'Element aside'),
    C.text('aside h2', 'Czy wiesz, że', 'Nagłówek ciekawostki'),
    C.exists('aside p', 'Akapit w aside'),
    C.custom(
      'Aside nie znajduje się wewnątrz main',
      (d) => !!d.querySelector('aside') && !d.querySelector('main aside'),
    ),
  ],
  hints: ['Umieść aside po zamknięciu `</main>`.'],
  mode: 'html',
  theory: {
    what: '`aside` oznacza treść dodatkową, związaną z zawartością strony, ale niebędącą jej głównym przekazem. Może mieścić ciekawostki, cytaty lub listę przydatnych odnośników. Nie oznacza, że musi być po prawej stronie: o położeniu zadecyduje CSS.',
    example: `<main><h1>Artykuł</h1><p>Treść.</p></main>
<aside>
  <h2>Ciekawostki</h2>
  <p>Dodatkowa informacja.</p>
</aside>`,
    steps: [
      '`main` zawiera treść zasadniczą.',
      '`aside` zawiera kontekst lub dodatki.',
      'Stosuj logiczne nagłówki również w panelu pobocznym.',
    ],
    tip: 'Semantyka opisuje znaczenie; wygląd i pozycja to zadanie CSS.',
    extra: '',
  },
};

export default lesson;
