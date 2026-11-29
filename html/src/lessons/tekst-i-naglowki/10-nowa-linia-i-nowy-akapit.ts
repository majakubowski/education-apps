import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 10,
  chapter: 1,
  title: 'Nowa linia i nowy akapit',
  goal: 'Utwórz dwa osobne akapity `<p>`. W pierwszym dodaj znacznik `<br>`, który przenosi część tekstu do następnej linii.',
  info: '`br` łamie linię wewnątrz tej samej wypowiedzi. Dla nowego akapitu lepiej użyć kolejnego `p`.',
  starterHTML: `<main>
  <!-- Dwa akapity i jedno złamanie linii -->
</main>`,
  answerHTML: `<main>
  <p>Pierwsza linia<br>Druga linia</p>
  <p>To jest drugi akapit.</p>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.many('main p', 2, 'Dwa akapity'),
    C.exists('main p br', 'Łamanie linii br w akapicie'),
  ],
  hints: ['Znacznik `<br>` nie wymaga znacznika zamykającego.'],
  mode: 'html',
  theory: {
    what: 'Nowy akapit i nowa linia nie oznaczają tego samego. Znacznik `p` wyznacza oddzielny fragment tekstu. `br` łamie linię w środku bieżącej wypowiedzi — jest to znacznik pusty, więc nie zapisuje się do niego `</br>`.',
    example: `<p>Pierwsza linia<br>Druga linia</p>
<p>To osobny akapit.</p>`,
    steps: [
      'Nowy `p` twórz, kiedy zaczynasz nową myśl.',
      '`br` stosuj np. w adresach lub krótkich wierszach.',
      'Po `br` tekst nadal należy do tego samego akapitu.',
    ],
    tip: 'Nie używaj wielu `br` do robienia dużych odstępów. Później nauczysz się `margin` i `padding`.',
    extra: '',
  },
};

export default lesson;
