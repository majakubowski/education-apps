import type { Lesson } from '../../types';
import { GALLERY } from '../examples';
import { C } from '../checks';

const FLEX_GALLERY = `.galeria {
  display: flex;
  gap: 12px;
}
.galeria > article {
  flex: 0 0 120px;
}`;

const lesson: Lesson = {
  id: 57,
  chapter: 6,
  title: 'Flexbox — zawijanie kart',
  goal: 'Dodaj do `.galeria` właściwość `flex-wrap: wrap`. Najpierw przewidź, gdzie znajdzie się karta „Jezioro” w podglądzie „Telefon”. Potem porównaj oba widoki.',
  info: 'Flexbox domyślnie tworzy jedną linię (`nowrap`). Gdy włączysz `wrap`, kolejna karta przejdzie do nowej linii, jeśli się nie zmieści.',
  starterHTML: GALLERY,
  answerHTML: GALLERY,
  starterCSS: FLEX_GALLERY,
  answerCSS: FLEX_GALLERY.replace('  display: flex;', '  display: flex;\n  flex-wrap: wrap;'),
  checks: [
    C.style('.galeria', 'display', 'flex', 'Galeria używa Flexboxa'),
    C.style('.galeria', 'flex-wrap', 'wrap', 'Zawijanie jest włączone'),
    C.custom('Na 390 px część kart schodzi do kolejnego rzędu', (_d, views) => {
      const cards = [...views[390].querySelectorAll<HTMLElement>('.galeria > article')];
      return cards.length >= 2 && cards.at(-1).offsetTop > cards[0].offsetTop;
    }),
  ],
  hints: ['Wpisz `flex-wrap: wrap;` w regule `.galeria`.'],
  mode: 'css',
  checkWidths: [390],
  widePreview: true,
  theory: {
    what: 'Flexbox domyślnie tworzy jedną linię (`nowrap`). Gdy włączysz `wrap`, kolejna karta przejdzie do nowej linii, jeśli się nie zmieści.',
    example: `.galeria {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.galeria > article {
  flex: 0 0 120px;
}`,
    steps: [
      'Zostaw `display: flex` i szerokość kart.',
      'Dodaj `flex-wrap: wrap` na kontenerze.',
      'Porównaj liczbę kart w pierwszym rzędzie w obu widokach.',
    ],
    tip: 'Wpisz `flex-wrap: wrap;` w regule `.galeria`.',
    extra:
      'Przy `flex-direction: row` możesz osobno regulować odstępy między liniami przez `row-gap` i między kartami w linii przez `column-gap`.',
  },
};

export default lesson;
