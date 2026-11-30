import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 31,
  chapter: 5,
  title: 'Pierwszy kolor',
  goal: 'W zakładce CSS ustaw kolor tekstu wszystkich nagłówków `<h1>` na `#2563eb`.',
  info: 'CSS opisuje wygląd. Reguła ma selektor, nawiasy klamrowe i deklarację, np. `h1 { color: blue; }`.',
  starterHTML: SMALLSITE,
  answerHTML: SMALLSITE,
  starterCSS: `/* Ustaw kolor nagłówka h1 */
h1 {
  \n\
}`,
  answerCSS: `h1 {
  color: #2563eb;
}`,
  checks: [C.style('h1', 'color', 'rgb(37, 99, 235)', 'Nagłówek h1 ma kolor #2563eb')],
  hints: ['Wewnątrz h1 wpisz `color: #2563eb;`.'],
  mode: 'css',
  theory: {
    what: 'CSS odpowiada za wygląd strony: kolory, wielkości liter, odstępy i układ elementów. HTML mówi przeglądarce, **co** znajduje się na stronie, a CSS — **jak ma to wyglądać**. Każda reguła zaczyna się od selektora wskazującego elementy, np. `p`, i ma deklaracje zamknięte w nawiasach klamrowych `{ }`. Deklaracja to para `właściwość: wartość;`: dwukropek rozdziela nazwę od wartości, a średnik kończy wpis. W jednej regule możesz zapisać kilka deklaracji, każdą najczęściej w osobnym wierszu.',
    example: `h1 {
  color: blue;
}`,
    steps: [
      '`p` to selektor, czyli wskazanie, co zmieniamy.',
      'W `{ }` zapisujemy deklaracje, np. `color: navy;`.',
      'Dwukropek `:` stoi pomiędzy właściwością i wartością, a średnik `;` kończy deklarację.',
    ],
    tip: 'Bardzo częste pomyłki: `color; red` zamiast `color: red;` oraz przecinek zamiast średnika między deklaracjami. Kolor `red` to nazwa wartości, nie nazwa właściwości.',
    extra:
      'Najpierw wskaż element, który ma się zmienić, a potem wpisz reguły w nawiasach klamrowych. Pomyśl o CSS jak o instrukcji: „Wszystkim akapitom nadaj granatowy kolor i większe litery”.',
  },
};

export default lesson;
