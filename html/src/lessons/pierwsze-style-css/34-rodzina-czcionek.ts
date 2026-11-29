import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 34,
  chapter: 5,
  title: 'Rodzina czcionek',
  goal: 'Dla całego `<body>` ustaw `font-family: Arial, sans-serif`.',
  info: 'Zapis z przecinkiem podaje listę preferowanych czcionek. Jeśli Arial jest niedostępny, przeglądarka użyje zamiennika sans-serif.',
  starterHTML: SMALLSITE,
  answerHTML: SMALLSITE,
  starterCSS: `body {
  /* typ czcionki */
}`,
  answerCSS: `body {
  font-family: Arial, sans-serif;
}`,
  checks: [C.style('body', 'font-family', { contains: 'Arial' }, 'Body używa rodziny Arial')],
  hints: ['Ustaw `font-family: Arial, sans-serif;` wewnątrz reguły body.'],
  mode: 'css',
  theory: {
    what: '`font-family` wybiera krój pisma, czyli to, jak wyglądają litery. Trzy podstawowe rodziny to **szeryfowe** (`serif`, mają ozdobne zakończenia kresek), **bezszeryfowe** (`sans-serif`, mają proste kształty) oraz **o stałej szerokości** (`monospace`, każdy znak zajmuje tyle samo miejsca). Popularne przykłady to Georgia i Times New Roman, Arial i Verdana oraz Consolas i Courier New. Nazwy oddzielamy przecinkami: `font-family: Arial, sans-serif;`. Jeśli konkretnej czcionki nie ma na komputerze, przeglądarka użyje kolejnej z listy.',
    example: `body {
  font-family: Arial, Helvetica, sans-serif;
}`,
    steps: [
      '`font-family: Arial, sans-serif;` to lista preferowanych czcionek.',
      '`serif` — szeryfy; `sans-serif` — bez szeryfów; `monospace` — stała szerokość.',
      'Następna czcionka zostanie wybrana, jeśli wcześniejsza nie jest dostępna.',
    ],
    tip: '`sans-serif` i `monospace` to nazwy rodzin zastępczych, a nie jednej konkretnej czcionki. Nazwy zawierające spacje można zapisać w cudzysłowie, np. `"Times New Roman"`.',
    extra:
      'Porównaj trzy przykłady poniżej — wszystkie pokazują ten sam tekst. Zwróć uwagę szczególnie na małe litery i odstępy między znakami.',
  },
};

export default lesson;
