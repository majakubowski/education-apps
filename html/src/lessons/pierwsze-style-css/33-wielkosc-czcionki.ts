import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 33,
  chapter: 5,
  title: 'Wielkość czcionki',
  goal: 'Ustaw wielkość tekstu we wszystkich `<p>` na `20px`.',
  info: '`font-size` ustala rozmiar liter. `px` oznacza piksele CSS. Dzięki selektorowi p zmiana dotknie wszystkich akapitów.',
  starterHTML: SMALLSITE,
  answerHTML: SMALLSITE,
  starterCSS: '/* Zmień rozmiar akapitów */',
  answerCSS: `p {
  font-size: 20px;
}`,
  checks: [C.style('p', 'font-size', '20px', 'Akapity mają font-size 20px')],
  hints: ['Przykład składni: `p { font-size: 20px; }`.'],
  mode: 'css',
  theory: {
    what: '`font-size` określa wielkość tekstu, np. `font-size: 16px;`. `px` to jednostka pikseli CSS. Zwykły tekst na stronie często ma około `16px`, nagłówek może mieć `32px`, a wielki tytuł nawet `64px`. Różnicę najlepiej zobaczyć na żywo: niżej ten sam napis jest wyświetlony w kilku wielkościach. Duże litery nie oznaczają automatycznie ważniejszego nagłówka — za znaczenie odpowiada znacznik HTML, np. `h1`.',
    example: `h1 {
  font-size: 28px;
}`,
    steps: [
      '`font-size` oznacza wielkość liter, np. `font-size: 32px;`.',
      '`16px` to typowy rozmiar zwykłego tekstu, `32px` — większy nagłówek.',
      'Wartość musi mieć jednostkę, np. `px` (wyjątek: zero).',
    ],
    tip: 'Piksel CSS nie musi odpowiadać jednemu fizycznemu pikselowi ekranu. Powiększanie strony w przeglądarce również zmienia odbierany rozmiar. Inne jednostki, np. `rem` i `%`, poznasz później.',
    extra:
      'Porównaj `16px`, `32px` i `64px`. Rozmiar liter wpływa również na zajmowaną przestrzeń i liczbę wierszy. Używaj większego tekstu z umiarem.',
  },
};

export default lesson;
