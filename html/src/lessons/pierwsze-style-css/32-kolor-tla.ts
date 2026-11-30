import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 32,
  chapter: 5,
  title: 'Kolor tła',
  goal: 'Ustaw dla `<main>` właściwość `background-color` na `#eff6ff`.',
  info: '`color` zmienia kolor tekstu, a `background-color` kolor tła elementu.',
  starterHTML: SMALLSITE,
  answerHTML: SMALLSITE,
  starterCSS: `main {
  /* kolor tła */
}`,
  answerCSS: `main {
  background-color: #eff6ff;
}`,
  checks: [C.style('main', 'background-color', 'rgb(239, 246, 255)', 'Tło main ma kolor #eff6ff')],
  hints: ['Użyj `background-color: #eff6ff;`.'],
  mode: 'css',
  theory: {
    what: 'Kolory są jednym z najprostszych sposobów zmiany wyglądu strony. Właściwość `color` zmienia kolor tekstu, a `background-color` — tła elementu. Na początek wystarczy znać kilka gotowych nazw: `red`, `royalblue`, `tomato`, `gold`, `seagreen` czy `white`. Nazwy wpisujemy po dwukropku, tak jak inne wartości CSS. Wybierz kolor z palety poniżej i zobacz, jak zmienia się przykład. Inne sposoby zapisywania kolorów (HEX, RGB i HSL) znajdziesz w rozwijanej sekcji „Dowiedz się więcej” — nie są wymagane do tego ćwiczenia.',
    example: `body {
  background-color: #f0f4ff;
}`,
    steps: [
      '`color: royalblue;` ustawia kolor tekstu wybranych elementów.',
      '`background-color: lightyellow;` ustawia kolor powierzchni elementu.',
      'Możesz użyć nazwy koloru albo innej notacji — w tym zadaniu wystarczą nazwy.',
    ],
    tip: 'Pamiętaj o kontraście: bardzo jasny tekst na białym tle będzie trudny do przeczytania. Nazwy kolorów nie są tłumaczone — pisz `red`, a nie `czerwony`.',
    extra:
      'Najprościej zacznij od nazwy koloru: `color: royalblue;`. Zobacz różnicę między kolorem liter i tłem. Dopiero gdy poczujesz się pewnie, zajrzyj do zapisu HEX i RGB.',
  },
};

export default lesson;
