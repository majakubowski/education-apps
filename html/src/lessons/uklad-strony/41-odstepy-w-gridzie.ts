import type { Lesson } from '../../types';
import { LAYOUT } from '../examples';
import { C, hasTwoToOneColumns } from '../checks';

const lesson: Lesson = {
  id: 41,
  chapter: 6,
  title: 'Odstępy w Gridzie',
  goal: 'Stwórz układ `.layout` z `display: grid`, `grid-template-columns: 2fr 1fr` i `gap: 20px`.',
  info: 'W Gridzie `gap` działa między wierszami i kolumnami. Dzięki temu panel boczny nie styka się z główną treścią.',
  starterHTML: LAYOUT,
  answerHTML: LAYOUT,
  starterCSS: `.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  /* odstęp */
}`,
  answerCSS: `.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}`,
  checks: [
    C.style('.layout', 'display', 'grid', 'Kontener grid'),
    C.custom('Dwie kolumny w proporcji 2:1', (_d, views) => hasTwoToOneColumns(views[700])),
    C.style('.layout', 'column-gap', '20px', 'Odstęp kolumn 20px'),
    C.style('.layout', 'row-gap', '20px', 'Odstęp wierszy 20px'),
  ],
  hints: ['Wpisz `gap: 20px;` w regule .layout.'],
  mode: 'css',
  checkWidths: [700],
  theory: {
    what: 'W CSS Grid elementy układają się w komórkach siatki. `gap` pozwala zostawić między nimi przerwę, bez pisania marginesów na każdym z nich. Przykładowo `gap: 20px;` daje 20 pikseli pomiędzy kolumnami i pomiędzy wierszami. Dzięki temu główna treść i panel boczny nie sklejają się wizualnie. W demonstracji ustaw różne wartości przerw.',
    example: `.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}`,
    steps: [
      '`gap: 20px;` to przerwa 20 pikseli między komórkami.',
      '`row-gap` steruje przerwą pionową, `column-gap` — poziomą.',
      'Przerwy nie powiększają automatycznie marginesów wokół całej siatki.',
    ],
    tip: 'Możesz oddzielnie ustawiać `row-gap` (między wierszami) i `column-gap` (między kolumnami).',
    extra:
      '`gap` nie dodaje przerwy po zewnętrznej stronie całego kontenera. Porównaj `gap: 0` i `gap: 24px`.',
  },
};

export default lesson;
