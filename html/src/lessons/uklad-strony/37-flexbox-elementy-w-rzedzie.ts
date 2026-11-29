import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 37,
  chapter: 6,
  title: 'Flexbox — elementy w rzędzie',
  goal: 'Ustaw dla `<nav>` `display: flex`, aby linki znajdowały się w jednym rzędzie.',
  info: 'Flexbox ułatwia ustawianie elementów w linii lub kolumnie. Jego podstawą jest `display: flex` na kontenerze.',
  starterHTML: SMALLSITE.replaceAll('<a href=', '<a style="display: block" href='),
  answerHTML: SMALLSITE.replaceAll('<a href=', '<a style="display: block" href='),
  starterCSS: `nav {
  /* Ustaw flex */
}`,
  answerCSS: `nav {
  display: flex;
}`,
  checks: [C.style('nav', 'display', 'flex', 'Nawigacja używa Flexboxa')],
  hints: ['`nav { display: flex; }`.'],
  mode: 'css',
  theory: {
    what: 'Flexbox to sposób układania elementów obok siebie albo jeden pod drugim. Wyobraź sobie większe pudełko, które zawiera kilka mniejszych. Gdy na **większym (rodzicu)** ustawisz `display: flex;`, jego bezpośrednie dzieci tworzą elastyczny układ. Domyślnie ustawiają się w rzędzie (`flex-direction: row`). W demonstracji poniżej możesz zmieniać kierunek, wyrównanie i odstępy — wszystkie te właściwości wpisuje się na kontenerze.',
    example: `nav {
  display: flex;
}`,
    steps: [
      'Na rodzicu wpisujemy `display: flex;`.',
      '`flex-direction: row;` to domyślny kierunek, czyli elementy obok siebie.',
      'W demonstracji przełącz `column`, aby ustawić elementy jeden pod drugim.',
    ],
    tip: '`justify-content` ustawia elementy wzdłuż *głównej osi*, a `align-items` w poprzek niej. Gdy zmienisz `row` na `column`, osie zamienią role.',
    extra:
      'Kontener to obrysowane duże pudełko. Jego dzieci to numerowane małe pudełka. Na początek ustaw `row`, `flex-start` i `gap: 0`, a potem zmieniaj parametry po kolei.',
  },
};

export default lesson;
