import type { Lesson } from '../../types';
import { LAYOUT } from '../examples';
import { C, gridTracks, hasTwoToOneColumns } from '../checks';

const lesson: Lesson = {
  id: 46,
  chapter: 7,
  title: 'Media query — jedna kolumna',
  goal: 'Dodaj regułę `@media (max-width: 600px)`, która ustawia `.layout { grid-template-columns: 1fr; }`. Porównaj podgląd „Komputer” i „Telefon”.',
  info: 'Media query pozwala stosować inne style zależnie od szerokości ekranu. Szeroki układ może mieć dwie kolumny, a wąski jedną.',
  starterHTML: LAYOUT,
  answerHTML: LAYOUT,
  starterCSS: '.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }',
  answerCSS: `.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}
@media (max-width: 600px) {
  .layout { grid-template-columns: 1fr; }
}`,
  checks: [
    C.cssMedia('W kodzie jest reguła @media'),
    C.custom('Układ ma dwie kolumny przy 601 px', (_d, views) => hasTwoToOneColumns(views[601])),
    C.custom(
      'Układ ma jedną kolumnę przy 600 px',
      (_d, views) => gridTracks(views[600], '.layout', 'Columns').length === 1,
    ),
  ],
  hints: [
    'Na końcu CSS napisz `@media (max-width: 600px) { ... }`.',
    'Wewnątrz media query powtórz selektor .layout i ustaw `grid-template-columns: 1fr;`.',
  ],
  mode: 'css',
  checkWidths: [600, 601],
  widePreview: true,
  theory: {
    what: 'Responsywność oznacza, że strona potrafi dopasować układ do dostępnej szerokości. Na dużym ekranie artykuł i panel boczny mogą znajdować się obok siebie, a na telefonie — jeden pod drugim. **Media query** to warunek w CSS, np. `@media (max-width: 600px)`, który uruchamia dodatkowe reguły przy szerokości obszaru wyświetlania nie większej niż 600px. Przesuń suwak demonstracji i zobacz prawdziwy podgląd w mniejszej ramce.',
    example: `.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
}
@media (max-width: 600px) {
  .layout {
    grid-template-columns: 1fr;
  }
}`,
    steps: [
      '`@media (max-width: 600px)` sprawdza szerokość podglądu.',
      'Wewnętrzna reguła `.layout` określa inną liczbę kolumn.',
      'Przesuń suwak z 700px na 400px, obserwując układ.',
    ],
    tip: 'W regule `@media` występują dwie pary klamer: zewnętrzna zamyka warunek, wewnętrzna zwykłą regułę. Umiejętne media queries nie wymagają osobnej mobilnej wersji HTML.',
    extra:
      'W tej demonstracji reguła `@media` działa wewnątrz osobnego podglądu. Ustaw szerokość 700px, a potem 400px i obserwuj zmianę z dwóch kolumn na jedną.',
  },
};

export default lesson;
