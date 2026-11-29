import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 44,
  chapter: 7,
  title: 'Efekt po najechaniu',
  goal: 'Zdefiniuj regułę `a:hover`, która ustawia `color: tomato`. Potem najedź kursorem na link w podglądzie.',
  info: 'Pseudoklasa `:hover` opisuje stan elementu po najechaniu myszą. Na urządzeniach dotykowych taki stan nie zawsze jest dostępny.',
  starterHTML: '<nav><a href="#">Najedź na mnie</a></nav>',
  answerHTML: '<nav><a href="#">Najedź na mnie</a></nav>',
  starterCSS: '/* Kolor linku po najechaniu */',
  answerCSS: `a:hover {
  color: tomato;
}`,
  checks: [
    C.cssRule(
      /a:hover\s*\{[^}]*color:\s*(tomato|rgb\(255,\s*99,\s*71\))/i,
      'Poprawna reguła a:hover zmieniająca kolor',
    ),
  ],
  hints: ['Zapisz `a:hover { color: tomato; }`.'],
  mode: 'css',
  theory: {
    what: 'Niektóre style mają działać tylko w określonym stanie elementu. `:hover` oznacza stan, w którym wskaźnik myszy znajduje się nad elementem. Możesz dzięki niemu zmienić kolor linku lub tło przycisku. To nie osobny element HTML, lecz **pseudoklasa** dopisana do selektora, np. `a:hover`. Najedź na demonstracyjny link — zobaczysz zmianę bez klikania.',
    example: `a:hover {
  color: tomato;
}`,
    steps: [
      '`a:hover` wybiera link podczas wskazywania myszą.',
      'Zmiana `color` wewnątrz reguły działa tylko w tym stanie.',
      'Przetestuj demonstracyjny link myszą i klawiszem Tab.',
    ],
    tip: 'Na telefonach nie ma typowego wskaźnika myszy, więc ważnych informacji nie należy pokazywać **wyłącznie** przez `:hover`.',
    extra:
      'W CSS zapisz najpierw selektor `a`, potem `:hover`, a następnie reguły w `{ }`. Wypróbuj też przechodzenie klawiszem Tab — fokus może mieć oddzielne style.',
  },
};

export default lesson;
