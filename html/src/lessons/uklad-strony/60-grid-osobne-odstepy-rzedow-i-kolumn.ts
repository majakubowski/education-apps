import type { Lesson } from '../../types';
import { GALLERY } from '../examples';
import { C } from '../checks';

const TRACKS_START = '.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}';

const lesson: Lesson = {
  id: 60,
  chapter: 6,
  title: 'Grid — osobne odstępy rzędów i kolumn',
  goal: 'W galerii ustaw 24 px między rzędami i 8 px między kolumnami. Spróbuj osobnych właściwości, a potem uzyskaj to samo skrótem `gap`.',
  info: '`row-gap` steruje odstępem między rzędami, a `column-gap` między kolumnami. W zapisie `gap: 24px 8px` pierwsza wartość oznacza odstęp między rzędami.',
  starterHTML: GALLERY,
  answerHTML: GALLERY,
  starterCSS: TRACKS_START,
  answerCSS: TRACKS_START.replace('\n}', '\n  row-gap: 24px;\n  column-gap: 8px;\n}'),
  checks: [
    C.style('.galeria', 'display', 'grid', 'Galeria używa Grida'),
    C.style('.galeria', 'row-gap', '24px', 'Między rzędami są 24 px'),
    C.style('.galeria', 'column-gap', '8px', 'Między kolumnami jest 8 px'),
  ],
  hints: ['Pierwsza wartość skrótu `gap` odpowiada `row-gap`, druga odpowiada `column-gap`.'],
  mode: 'css',
  checkWidths: [],
  theory: {
    what: '`row-gap` steruje odstępem między rzędami, a `column-gap` między kolumnami. W zapisie `gap: 24px 8px` pierwsza wartość oznacza odstęp między rzędami.',
    example: `.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  row-gap: 24px;
  column-gap: 8px;
}`,
    steps: [
      'Zmień jeden suwak w demonstracji i nazwij odstęp, który się zmienia.',
      'Wpisz obie właściwości w regule kontenera.',
      'Zamień je na `gap: 24px 8px` i sprawdź ponownie.',
    ],
    tip: 'Pierwsza wartość skrótu `gap` odpowiada `row-gap`, druga odpowiada `column-gap`.',
    extra: '',
  },
};

export default lesson;
