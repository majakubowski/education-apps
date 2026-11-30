import type { Lesson } from '../../types';
import { GALLERY, GRID_GALLERY } from '../examples';
import { C, gridTracks } from '../checks';

const lesson: Lesson = {
  id: 63,
  chapter: 6,
  title: 'Grid — galeria dopasowana do szerokości',
  goal: 'Zastąp stałą liczbę kolumn zapisem `repeat(auto-fit, minmax(140px, 1fr))`. Wypróbuj 460, 330 i 240 px w demonstracji.',
  info: '`minmax(140px, 1fr)` określa rozmiar kolumny. `auto-fit` dobiera liczbę kolumn, które mieszczą się w dostępnym miejscu. Zajęte kolumny mogą rosnąć, a puste zostają zwinięte.',
  starterHTML: GALLERY,
  answerHTML: GALLERY,
  starterCSS: GRID_GALLERY,
  answerCSS: GRID_GALLERY.replace('repeat(3, 1fr)', 'repeat(auto-fit, minmax(140px, 1fr))'),
  checks: [
    C.style('.galeria', 'display', 'grid', 'Galeria używa Grida'),
    C.custom('Podglądy 460, 330 i 240 px mają kolejno 3, 2 i 1 kolumnę', (_d, views) =>
      [460, 330, 240].every(
        (width, index) =>
          gridTracks(views[width], '.galeria', 'Columns').filter((track) => track > 0).length ===
          3 - index,
      ),
    ),
  ],
  hints: ['Wpisz `grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));`.'],
  mode: 'css',
  checkWidths: [460, 330, 240],
  widePreview: true,
  theory: {
    what: '`minmax(140px, 1fr)` określa rozmiar kolumny. `auto-fit` dobiera liczbę kolumn, które mieszczą się w dostępnym miejscu. Zajęte kolumny mogą rosnąć, a puste zostają zwinięte.',
    example: `.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}`,
    steps: [
      'Na 460 px poszukaj trzech kolumn.',
      'Zmniejsz szerokość do 330 px, aby zobaczyć dwie.',
      'Na 240 px sprawdź jedną kolumnę.',
    ],
    tip: 'Wpisz `grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));`.',
    extra:
      'Odstęp `gap` też się liczy. Trzy kolumny potrzebują minimum trzech szerokości kart i dwóch odstępów.',
  },
};

export default lesson;
