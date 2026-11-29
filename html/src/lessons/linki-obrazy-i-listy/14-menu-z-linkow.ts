import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 14,
  chapter: 2,
  title: 'Menu z linków',
  goal: 'Wewnątrz `<nav>` dodaj trzy linki: „Start”, „Oferta”, „Kontakt”. Każdy niech ma `href` zaczynający się od `#`.',
  info: 'Linki zaczynające się od `#` odsyłają do wskazanego identyfikatora na stronie, np. `href="#oferta"` do `id="oferta"`.',
  starterHTML: `<nav>
  <!-- Linki menu -->
</nav>`,
  answerHTML: `<nav>
  <a href="#start">Start</a>
  <a href="#oferta">Oferta</a>
  <a href="#kontakt">Kontakt</a>
</nav>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.many('nav a[href^="#"]', 3, 'Trzy linki do sekcji'),
    C.text('nav a', 'Start', 'Start'),
    C.text('nav a', 'Oferta', 'Oferta'),
    C.text('nav a', 'Kontakt', 'Kontakt'),
  ],
  hints: ['Przykład: `<a href="#oferta">Oferta</a>`.'],
  mode: 'html',
  theory: {
    what: 'Menu nawigacyjne to grupa linków w elemencie `nav`. Jeśli chcesz skoczyć do fragmentu tej samej strony, użyj `href="#nazwa"`, a we wskazanym fragmencie ustaw `id="nazwa"`. Znak `#` oznacza odwołanie do identyfikatora.',
    example: `<nav>
  <a href="#start">Start</a>
  <a href="#oferta">Oferta</a>
  <a href="#kontakt">Kontakt</a>
</nav>
<section id="oferta">Nasza oferta</section>`,
    steps: [
      'Po `#` wpisz dokładnie identyfikator celu.',
      '`id` powinno być unikalne w obrębie dokumentu.',
      'Tekst linku może być dowolny, ale warto, by mówił, dokąd prowadzi.',
    ],
    tip: 'Pusty `href="#"` prowadzi zwykle na początek strony, a nie do konkretnej sekcji.',
    extra: '',
  },
};

export default lesson;
