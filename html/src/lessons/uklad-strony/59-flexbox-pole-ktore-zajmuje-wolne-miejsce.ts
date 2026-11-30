import type { Lesson } from '../../types';
import { C } from '../checks';

const SEARCH_HTML = `<div class="wyszukiwarka">
  <input class="pole" type="search" aria-label="Szukana fraza" placeholder="Wpisz hasło">
  <button type="button">Szukaj</button>
</div>
<style>
  .wyszukiwarka { max-width: 540px; border: 2px dashed #8796ce; padding: 8px; }
  .wyszukiwarka > * { padding: 8px; font: inherit; }
  .wyszukiwarka > .pole { width: 120px; min-width: 0; }
</style>`;

const SEARCH_START = '.wyszukiwarka {\n  display: flex;\n  gap: 8px;\n}';

const lesson: Lesson = {
  id: 59,
  chapter: 6,
  title: 'Flexbox — pole, które zajmuje wolne miejsce',
  goal: 'Ustaw `flex-grow: 1` tylko na polu `.pole`. Pole ma wypełnić wolne miejsce, a przycisk „Szukaj” ma pozostać przy swojej szerokości.',
  info: '`flex-grow` określa, ile wolnego miejsca może dostać element Flexboxa. Gdy tylko pole ma wartość `1`, dostaje całą dodatkową przestrzeń.',
  starterHTML: SEARCH_HTML,
  answerHTML: SEARCH_HTML,
  starterCSS: SEARCH_START,
  answerCSS: SEARCH_START + '\n.pole {\n  flex-grow: 1;\n}',
  checks: [
    C.style('.wyszukiwarka', 'display', 'flex', 'Pasek używa Flexboxa'),
    C.style('.pole', 'flex-grow', '1', 'Pole zajmuje wolne miejsce'),
    C.style('.wyszukiwarka > button', 'flex-grow', '0', 'Przycisk zachowuje swoją szerokość'),
  ],
  hints: ['Dodaj `.pole { flex-grow: 1; }` poniżej reguły kontenera.'],
  mode: 'css',
  checkWidths: [],
  theory: {
    what: '`flex-grow` określa, ile wolnego miejsca może dostać element Flexboxa. Gdy tylko pole ma wartość `1`, dostaje całą dodatkową przestrzeń.',
    example: `.wyszukiwarka {
  display: flex;
  gap: 8px;
}
.pole {
  flex-grow: 1;
}`,
    steps: [
      'Przyjrzyj się wolnemu miejscu za przyciskiem.',
      'Dodaj osobną regułę dla pola.',
      'Odśwież podgląd i porównaj szerokość pola oraz przycisku.',
    ],
    tip: 'Dodaj `.pole { flex-grow: 1; }` poniżej reguły kontenera.',
    extra:
      'Dodatkowy eksperyment: daj polu `flex-grow: 1`, a przyciskowi `flex-grow: 2`. Przycisk dostanie dwie części wolnego miejsca, a pole jedną. Przed zaliczeniem usuń regułę przycisku.',
  },
};

export default lesson;
