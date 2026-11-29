import type { Lesson } from '../../types';
import { C, hasMenuDirection } from '../checks';

const lesson: Lesson = {
  id: 47,
  chapter: 7,
  title: 'Menu na telefon',
  goal: 'Dla `.menu` ustaw `display: flex`. W `@media (max-width: 600px)` ustaw `flex-direction: column`, aby na małym ekranie linki układały się pionowo.',
  info: '`flex-direction: column` zmienia kierunek z poziomego na pionowy. To prosty sposób dostosowania menu do telefonu.',
  starterHTML:
    '<nav class="menu"><a href="#">Start</a><a href="#">Galeria</a><a href="#">Kontakt</a></nav>',
  answerHTML:
    '<nav class="menu"><a href="#">Start</a><a href="#">Galeria</a><a href="#">Kontakt</a></nav>',
  starterCSS: '.menu { display: flex; gap: 12px; }',
  answerCSS: `.menu { display: flex; gap: 12px; }
@media (max-width: 600px) {
  .menu { flex-direction: column; }
}`,
  checks: [
    C.cssMedia('W kodzie jest reguła @media'),
    C.style('.menu', 'display', 'flex', 'Menu używa Flexboxa'),
    C.custom('Menu jest poziome przy 601 px', (_d, views) => hasMenuDirection(views[601], 'row')),
    C.custom('Menu jest pionowe przy 600 px', (_d, views) =>
      hasMenuDirection(views[600], 'column'),
    ),
  ],
  hints: ['Umieść `.menu { flex-direction: column; }` wewnątrz media query.'],
  mode: 'css',
  checkWidths: [600, 601],
  widePreview: true,
  theory: {
    what: 'Domyślnie Flexbox układa dzieci w rzędzie (`flex-direction: row`). Na małym ekranie menu może jednak lepiej wyglądać w kolumnie. Wtedy wpisujemy `flex-direction: column;` na kontenerze, a przy pomocy `@media` możemy robić to tylko poniżej wybranej szerokości. W demonstracji zmień `row` na `column` i sprawdź, jak zmienia się kierunek głównej osi oraz zachowanie `justify-content`.',
    example: `.menu { display: flex; }
@media (max-width: 600px) {
  .menu {
    flex-direction: column;
  }
}`,
    steps: [
      'Flexbox zaczyna od `flex-direction: row;`.',
      '`flex-direction: column;` układa dzieci pionowo.',
      'W media query możemy zmieniać tę właściwość tylko na telefonie.',
    ],
    tip: 'Dla menu mobilnego oprócz układu pionowego warto zadbać o duży obszar klikania i czytelne odstępy.',
    extra:
      'Po ustawieniu `column` `justify-content: center` przemieszcza pudełka **w pionie**. Zwróć uwagę, że zmieniasz kierunek na kontenerze, nie na każdym linku osobno.',
  },
};

export default lesson;
