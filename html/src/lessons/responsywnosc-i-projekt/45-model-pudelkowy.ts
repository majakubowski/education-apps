import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 45,
  chapter: 7,
  title: 'Model pudełkowy',
  goal: 'Ustaw `.card` właściwości `box-sizing: border-box`, `width: 250px` oraz `padding: 20px`.',
  info: '`border-box` sprawia, że zadana szerokość zawiera również padding i obramowanie. To ułatwia projektowanie układu.',
  starterHTML: '<div class="card"><h2>Wizytówka</h2><p>Moja pierwsza karta.</p></div>',
  answerHTML: '<div class="card"><h2>Wizytówka</h2><p>Moja pierwsza karta.</p></div>',
  starterCSS: `.card {
  /* rozmiar i odstęp wewnętrzny */
}`,
  answerCSS: `.card {
  box-sizing: border-box;
  width: 250px;
  padding: 20px;
}`,
  checks: [
    C.style('.card', 'box-sizing', 'border-box', 'Model border-box'),
    C.style('.card', 'width', '250px', 'Szerokość całkowita 250px'),
    C.style('.card', 'padding-left', '20px', 'Wewnętrzny odstęp 20px'),
  ],
  hints: ['Dodaj trzy deklaracje: box-sizing, width i padding.'],
  mode: 'css',
  theory: {
    what: 'Każdy element ma tzw. **model pudełkowy**: treść, padding, border i margin. Domyślnie `width: 200px` (`content-box`) oznacza samą szerokość treści, więc padding i ramka powiększają całe pudełko. Gdy ustawisz `box-sizing: border-box;`, ta sama szerokość 200px uwzględnia już padding i ramkę. Porównaj oba warianty poniżej — to przydatne szczególnie przy tworzeniu kart i kolumn.',
    example: `.card {
  box-sizing: border-box;
  width: 250px;
  padding: 20px;
}`,
    steps: [
      '`content-box` mierzy szerokość samej treści.',
      '`border-box` wlicza padding i border do zadanej szerokości.',
      'Porównaj całkowite szerokości dla obu wariantów.',
    ],
    tip: '`margin` znajduje się poza szerokością obramowanego pudełka także przy `border-box`. W praktyce często ustawia się `box-sizing: border-box` dla wszystkich elementów.',
    extra:
      'Przy `content-box`: 200px treści + po 20px paddingu i po 4px ramki daje razem 248px. Przy `border-box` całe obramowane pudełko ma 200px, a miejsce na treść jest mniejsze.',
  },
};

export default lesson;
