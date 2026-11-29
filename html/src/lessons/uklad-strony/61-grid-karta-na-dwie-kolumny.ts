import type { Lesson } from '../../types';
import { GALLERY, GRID_GALLERY } from '../examples';
import { C, gridTracks } from '../checks';

const lesson: Lesson = {
  id: 61,
  chapter: 6,
  title: 'Grid — karta na dwie kolumny',
  goal: 'Nadaj karcie `.wyrozniona` właściwość `grid-column: span 2`. Przed odświeżeniem przewidź, która karta zmieści się obok niej.',
  info: 'Grid może rozciągnąć jedno dziecko na kilka kolumn. `grid-column: span 2` rezerwuje dla karty dwie sąsiednie kolumny wraz z odstępem pomiędzy nimi.',
  starterHTML: GALLERY,
  answerHTML: GALLERY,
  starterCSS: GRID_GALLERY,
  answerCSS: GRID_GALLERY + '\n.wyrozniona {\n  grid-column: span 2;\n}',
  checks: [
    C.custom(
      'Galeria ma trzy kolumny',
      (_d, views) => gridTracks(views[700], '.galeria', 'Columns').length === 3,
    ),
    C.style('.wyrozniona', 'grid-column-start', 'span 2', 'Wyróżniona karta zajmuje dwie kolumny'),
  ],
  hints: ['Dodaj `.wyrozniona { grid-column: span 2; }`.'],
  mode: 'css',
  checkWidths: [700],
  theory: {
    what: 'Grid może rozciągnąć jedno dziecko na kilka kolumn. `grid-column: span 2` rezerwuje dla karty dwie sąsiednie kolumny wraz z odstępem pomiędzy nimi.',
    example: `.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.wyrozniona {
  grid-column: span 2;
}`,
    steps: [
      'Znajdź klasę wyróżnionej karty w HTML.',
      'Dodaj regułę dla tej karty.',
      'Przenieś klasę na inną kartę i zobacz, gdzie Grid ją umieści.',
    ],
    tip: 'Dodaj `.wyrozniona { grid-column: span 2; }`.',
    extra: '',
  },
};

export default lesson;
