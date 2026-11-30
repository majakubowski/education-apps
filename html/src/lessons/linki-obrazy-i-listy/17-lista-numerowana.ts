import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 17,
  chapter: 2,
  title: 'Lista numerowana',
  goal: 'Utwórz listę `<ol>` z co najmniej trzema krokami przygotowania do lekcji.',
  info: '`ol` oznacza kolejność kroków. Przeglądarka sama pokaże numery przy elementach `li`.',
  starterHTML: `<h1>Plan przygotowania</h1>
<!-- Dodaj listę kroków -->`,
  answerHTML: `<h1>Plan przygotowania</h1>
<ol>
  <li>Otwórz edytor</li>
  <li>Przeczytaj zadanie</li>
  <li>Napisz kod</li>
</ol>`,
  starterCSS: '',
  answerCSS: '',
  checks: [C.exists('ol', 'Lista numerowana ol'), C.many('ol > li', 3, 'Co najmniej trzy kroki')],
  hints: ['Zamień `ul` na `ol`, jeśli kolejność punktów ma znaczenie.'],
  mode: 'html',
  theory: {
    what: 'Lista uporządkowana `ol` wygląda podobnie do `ul`, ale zwykle numeruje pozycje. Używamy jej, gdy kolejność jest ważna: przepis, instrukcja lub ranking. Pozycje nadal tworzymy elementami `li`.',
    example: `<ol>
  <li>Otwórz edytor</li>
  <li>Napisz kod</li>
  <li>Sprawdź wynik</li>
</ol>`,
    steps: [
      '`ol` obejmuje całą listę numerowaną.',
      '`li` tworzy pojedyncze kroki.',
      'Nie wpisuj numerków ręcznie — przeglądarka zrobi to za Ciebie.',
    ],
    tip: 'Rodzaj numeracji można zmieniać, ale na początek wystarczy standardowa lista.',
    extra: '',
  },
};

export default lesson;
