import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 16,
  chapter: 2,
  title: 'Lista nieuporządkowana',
  goal: 'Utwórz listę `<ul>` zawierającą trzy elementy `<li>`: „HTML”, „CSS” i „JavaScript”.',
  info: '`ul` to lista bez numeracji, a `li` to pojedynczy punkt. Lista jest czytelniejsza i bardziej semantyczna niż trzy zwykłe akapity.',
  starterHTML: '<h1>Tematy do nauki</h1>',
  answerHTML: `<h1>Tematy do nauki</h1>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.exists('ul', 'Lista ul'),
    C.many('ul > li', 3, 'Trzy punkty li'),
    C.text('ul li', 'HTML', 'Punkt HTML'),
    C.text('ul li', 'CSS', 'Punkt CSS'),
    C.text('ul li', 'JavaScript', 'Punkt JavaScript'),
  ],
  hints: ['`ul` to kontener, a każdy punkt otocz `<li>...</li>`.'],
  mode: 'html',
  theory: {
    what: 'Lista nieuporządkowana `ul` służy do wymieniania elementów bez istotnej kolejności. Każdą pozycję zapisujemy wewnątrz osobnego `li`. Przeglądarka domyślnie wyświetla przy takich pozycjach kropki.',
    example: `<ul>
  <li>Jabłka</li>
  <li>Gruszki</li>
  <li>Śliwki</li>
</ul>`,
    steps: [
      '`ul` otwiera i zamyka całą listę.',
      'Każde `li` to jedna pozycja.',
      'W ramach kursu zamykaj pozycje przez `</li>`, choć HTML bywa pod tym względem elastyczny.',
    ],
    tip: 'Jeśli kolejność ma znaczenie, np. instrukcja krok po kroku, wybierz `ol`.',
    extra: '',
  },
};

export default lesson;
