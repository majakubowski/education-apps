import type { Lesson } from '../../types';
import { GALLERY, GRID_GALLERY } from '../examples';
import { C, gridTracks } from '../checks';

const lesson: Lesson = {
  id: 62,
  chapter: 6,
  title: 'Grid — pierwszy rząd i kolejne rzędy',
  goal: 'Ustaw pierwszy rząd na 120 px przez `grid-template-rows`. Nadaj kolejnym, tworzonym automatycznie rzędom, wysokość 70 px przez `grid-auto-rows`.',
  info: '`grid-template-rows` opisuje rzędy, które zaplanujesz. Gdy kart jest więcej, Grid dodaje kolejne rzędy i używa dla nich rozmiaru z `grid-auto-rows`.',
  starterHTML: GALLERY.replace('  <article>Wyspa</article>\n', ''),
  answerHTML: GALLERY.replace('  <article>Wyspa</article>\n', ''),
  starterCSS: GRID_GALLERY,
  answerCSS: GRID_GALLERY.replace(
    '  gap:',
    '  grid-template-rows: 120px;\n  grid-auto-rows: 70px;\n  gap:',
  ),
  checks: [
    C.style('.galeria', 'display', 'grid', 'Galeria używa Grida'),
    C.style('.galeria', 'grid-auto-rows', '70px', 'Automatyczne rzędy mają 70 px'),
    C.custom('Pierwszy rząd ma 120 px, a drugi 70 px', (_d, views) => {
      const [first, second] = gridTracks(views[700], '.galeria', 'Rows');
      return first === 120 && second === 70;
    }),
  ],
  hints: ['Obie właściwości wpisz w regule `.galeria`.'],
  mode: 'css',
  checkWidths: [700],
  theory: {
    what: '`grid-template-rows` opisuje rzędy, które zaplanujesz. Gdy kart jest więcej, Grid dodaje kolejne rzędy i używa dla nich rozmiaru z `grid-auto-rows`.',
    example: `.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 120px;
  grid-auto-rows: 70px;
  gap: 12px;
}`,
    steps: [
      'Ustaw wysokość pierwszego rzędu.',
      'Ustaw wysokość automatycznych rzędów.',
      'Dodaj w HTML siódmą kartę. Sprawdź, czy pojawił się trzeci rząd o wysokości 70 px.',
    ],
    tip: 'Obie właściwości wpisz w regule `.galeria`.',
    extra: '',
  },
};

export default lesson;
