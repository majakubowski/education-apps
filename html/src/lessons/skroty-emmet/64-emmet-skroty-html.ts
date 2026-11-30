import type { Lesson } from '../../types';
import { DOCSTART } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 64,
  chapter: 9,
  title: 'Emmet — skróty HTML',
  goal: 'W pustej linii w body wpisz `nav>ul>li*3` i naciśnij Tab. Następnie dodaj `p{Witaj}` w osobnej linii i ponownie naciśnij Tab.',
  info: 'Emmet rozwija skróty do kodu HTML.',
  starterHTML: DOCSTART,
  answerHTML: DOCSTART.replace(
    '  <!-- Tutaj dodaj elementy -->',
    '  <nav><ul><li></li><li></li><li></li></ul></nav>\n  <p>Witaj</p>',
  ),
  starterCSS: '',
  answerCSS: '',
  checks: [C.many('nav ul li', 3, 'Trzy elementy listy'), C.text('p', 'Witaj', 'Akapit Witaj')],
  hints: [],
  mode: 'html',
  theory: {
    what: 'Emmet pozwala wpisywać krótkie wyrażenia zamiast całych znaczników. Poniższe tabele opisują możliwości pełnego silnika Emmet.',
    example: `<nav>
  <ul>
    <li></li>
    <li></li>
    <li></li>
  </ul>
</nav>`,
    steps: [
      'Wybierz zakładkę HTML.',
      'Wpisz skrót w osobnej linii, np. `nav>ul>li*3`.',
      'Naciśnij Tab.',
    ],
    tip: 'Skróty można łączyć, aby szybko budować nawet rozbudowane struktury HTML.',
    extra: '',
  },
};

export default lesson;
