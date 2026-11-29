import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 39,
  chapter: 6,
  title: 'Wyrównanie w Flexboxie',
  goal: 'W `<nav>` ustaw `display: flex` i `justify-content: space-between`.',
  info: '`justify-content` określa rozmieszczenie elementów wzdłuż głównej osi Flexboxa. `space-between` rozsuwa je ku brzegom.',
  starterHTML: SMALLSITE,
  answerHTML: SMALLSITE,
  starterCSS: `nav {
  /* rozmieszczenie linków */
}`,
  answerCSS: `nav {
  display: flex;
  justify-content: space-between;
}`,
  checks: [
    C.style('nav', 'display', 'flex', 'Nawigacja jest flex'),
    C.style('nav', 'justify-content', 'space-between', 'Linki rozmieszczone przez space-between'),
  ],
  hints: ['Użyj właściwości `justify-content: space-between;`.'],
  mode: 'css',
  theory: {
    what: 'Flexbox ma własności do rozstawiania pudełek w wolnym miejscu. `justify-content` steruje rozmieszczeniem wzdłuż **głównej osi**. Gdy `flex-direction: row`, osią główną jest poziom, więc `space-between` odsuwa skrajne pudełka ku bokom, a środkowe rozkłada między nimi. Dla porównania `center` skupia pudełka pośrodku, a `space-around` dodaje wolne miejsce wokół każdego. Przetestuj je w interaktywnym przykładzie.',
    example: `nav {
  display: flex;
  justify-content: space-between;
}`,
    steps: [
      '`justify-content: flex-start;` grupuje elementy na początku osi głównej.',
      '`center` umieszcza je pośrodku, a `space-between` rozsuwa do brzegów.',
      '`align-items` wyrównuje elementy w drugim kierunku (osi poprzecznej).',
    ],
    tip: '`align-items` ustawia elementy na osi poprzecznej, np. góra–dół dla `row`. Nie myl `justify-content` z `text-align`, które wyrównuje tekst wewnątrz elementu.',
    extra:
      'Porównaj `flex-start`, `center`, `space-between` i `space-evenly`. Następnie ustaw `column` i zobacz, że te same wartości zaczynają działać pionowo.',
  },
};

export default lesson;
