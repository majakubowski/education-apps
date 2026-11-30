import type { Lesson } from '../../types';
import { LAYOUT } from '../examples';
import { C, hasTwoToOneColumns } from '../checks';

const lesson: Lesson = {
  id: 40,
  chapter: 6,
  title: 'Grid — dwie kolumny',
  goal: 'Dla `.layout` ustaw `display: grid` i `grid-template-columns: 2fr 1fr`.',
  info: 'CSS Grid świetnie nadaje się do układów wielokolumnowych. `2fr 1fr` rozdziela wolne miejsce w proporcji 2:1.',
  starterHTML: LAYOUT,
  answerHTML: LAYOUT,
  starterCSS: `.layout {
  /* dwie kolumny */
}`,
  answerCSS: `.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
}`,
  checks: [
    C.style('.layout', 'display', 'grid', 'Kontener używa CSS Grid'),
    C.custom('Dwie kolumny, pierwsza dwa razy szersza', (_d, views) =>
      hasTwoToOneColumns(views[700]),
    ),
  ],
  hints: ['Zacznij od `.layout { display: grid; grid-template-columns: 2fr 1fr; }`.'],
  mode: 'css',
  checkWidths: [700],
  theory: {
    what: 'Flexbox świetnie nadaje się do jednego kierunku, a **Grid** do układu wierszy i kolumn jednocześnie. `display: grid;` włącza siatkę. W `grid-template-columns` określasz, ile kolumn powstanie i jak szerokie mają być. Zapis `2fr 1fr` oznacza dwie kolumny, z których pierwsza dostaje dwie części dostępnej przestrzeni, a druga jedną. W interaktywnym przykładzie zmień proporcje i zaobserwuj podział pudełek.',
    example: ` .layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
}`,
    steps: [
      '`display: grid;` włącza układ siatki.',
      '`grid-template-columns: 2fr 1fr;` dzieli obszar na dwie kolumny.',
      'Zmodyfikuj proporcje w demonstracji, by zobaczyć różnicę.',
    ],
    tip: '`grid-template-columns: repeat(3, 1fr)` tworzy trzy równe kolumny. Grid, podobnie jak Flexbox, ustawia bezpośrednie dzieci kontenera.',
    extra:
      'Przy `2fr 1fr` mamy dwie kolumny o szerokościach mniej więcej 2:1, jeśli inne ograniczenia nie wpływają na układ. Liczby przy `fr` opisują udziały dostępnego miejsca.',
  },
};

export default lesson;
