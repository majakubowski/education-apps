import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 42,
  chapter: 6,
  title: 'Szerokość i wyśrodkowanie',
  goal: 'Wyśrodkuj `.container`, ustawiając `max-width: 800px`, `margin-left: auto` i `margin-right: auto`.',
  info: '`max-width` ogranicza szerokość dużych elementów. Automatyczne marginesy poziome mogą wyśrodkować blok o ograniczonej szerokości.',
  starterHTML:
    '<div class="container"><h1>Moja strona</h1><p>Treść nie powinna być zbyt szeroka.</p></div>',
  answerHTML:
    '<div class="container"><h1>Moja strona</h1><p>Treść nie powinna być zbyt szeroka.</p></div>',
  starterCSS: `.container {
  /* ogranicz i wyśrodkuj */
}`,
  answerCSS: `.container {
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}`,
  checks: [
    C.style('.container', 'max-width', '800px', 'Maksymalna szerokość 800px'),
    C.cssRule(/margin-left:\s*auto/i, 'Automatyczny lewy margines'),
    C.cssRule(/margin-right:\s*auto/i, 'Automatyczny prawy margines'),
  ],
  hints: ['Ustaw `max-width: 800px` i dwa marginesy o wartości `auto`.'],
  mode: 'css',
  theory: {
    what: 'Strona rozciągnięta na cały bardzo szeroki monitor bywa trudna do czytania. `max-width` nakłada górny limit szerokości, ale pozwala elementowi być węższym, jeśli miejsca brakuje. Z kolei `margin-left: auto;` i `margin-right: auto;` rozdzielają wolne miejsce po obu stronach, dzięki czemu blok można wyśrodkować. W demonstracji zmień limit szerokości i zobacz, co się dzieje.',
    example: `.container {
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}`,
    steps: [
      '`max-width` ustala górny limit szerokości.',
      'Dwa poziome marginesy ustawione na `auto` potrafią wyśrodkować blok.',
      'Użyj suwaka, aby zmienić limit szerokości przykładowego bloku.',
    ],
    tip: '`text-align: center` centruje tekst wewnątrz, ale nie cały blok. `max-width` nie oznacza, że element zawsze ma dokładnie tę szerokość.',
    extra:
      'Ustaw szerokość maksymalną na `240px` i włącz wyśrodkowanie. Potem zwiększ limit: gdy dostępnej przestrzeni jest mniej niż limit, element nie może już dalej rosnąć.',
  },
};

export default lesson;
