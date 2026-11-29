import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 38,
  chapter: 6,
  title: 'Gap — odstęp między elementami',
  goal: 'W `<nav>` ustaw `display: flex` oraz `gap: 18px`.',
  info: '`gap` tworzy odstępy pomiędzy elementami Flexboxa lub Grida. Jest często wygodniejszy niż marginesy na każdym elemencie.',
  starterHTML: SMALLSITE,
  answerHTML: SMALLSITE,
  starterCSS: `nav {
  /* flex i odstępy */
}`,
  answerCSS: `nav {
  display: flex;
  gap: 18px;
}`,
  checks: [
    C.style('nav', 'display', 'flex', 'Nawigacja jest flex'),
    C.style('nav', 'column-gap', '18px', 'Odstęp 18px między linkami'),
  ],
  hints: ['Dodaj dwie deklaracje: `display: flex;` i `gap: 18px;`.'],
  mode: 'css',
  theory: {
    what: 'Kiedy elementy leżą obok siebie, często potrzebujemy między nimi przestrzeni. W Flexboxie służy do tego `gap`. Ustawiając `gap: 18px;` na kontenerze, otrzymasz równe przerwy między jego bezpośrednimi dziećmi. Nie musisz dodawać osobnego marginesu do każdego pudełka. Zmień wartość suwaka w demonstracji, aby sprawdzić, jak rosną odstępy.',
    example: `nav {
  display: flex;
  gap: 18px;
}`,
    steps: [
      '`display: flex;` włącza elastyczny układ.',
      '`gap: 18px;` dodaje równe odstępy między dziećmi.',
      'Użyj suwaka, aby porównać odległości przy `0`, `18` i `32` pikselach.',
    ],
    tip: '`gap` działa zarówno w Flexboxie, jak i w Gridzie. Przy zawijaniu elementów odstępy pojawią się też pomiędzy kolejnymi rzędami.',
    extra:
      '`gap` wpływa na odległości **między** elementami, a nie między elementami i zewnętrzną krawędzią kontenera. Zobacz różnicę między `gap: 0` a `gap: 24px`.',
  },
};

export default lesson;
