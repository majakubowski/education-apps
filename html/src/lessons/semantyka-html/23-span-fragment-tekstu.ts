import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 23,
  chapter: 3,
  title: 'Span — fragment tekstu',
  goal: 'W akapicie otocz słowo „niebieskie” znacznikiem `<span class="kolor">`.',
  info: '`span` to neutralny semantycznie znacznik używany wewnątrz tekstu. Klasa CSS pozwoli później zmienić wygląd tego jednego fragmentu. `strong` i `em` mają dodatkowo znaczenie, którego sam span nie nadaje.',
  starterHTML: '<p>Moje ulubione niebieskie buty.</p>',
  answerHTML: '<p>Moje ulubione <span class="kolor">niebieskie</span> buty.</p>',
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.text('p span.kolor', 'niebieskie', 'Słowo niebieskie wewnątrz span'),
    C.exists('p span[class="kolor"]', 'Span posiada klasę kolor'),
  ],
  hints: ['Otocz tylko jedno słowo: `<span class="kolor">niebieskie</span>`.'],
  mode: 'html',
  theory: {
    what: '`span` to niewielki, ogólny znacznik dla fragmentu tekstu. Nie zaczyna nowej linii, dlatego dobrze nadaje się do wyróżniania słowa wewnątrz akapitu. Dodając klasę, możesz później nadać temu słowu indywidualny wygląd.',
    example: `<p>Mój ulubiony kolor to
  <span class="kolor">niebieski</span>.
</p>`,
    steps: [
      '`span` obejmuje tylko wybrany fragment.',
      '`class="kolor"` pozwala go znaleźć w CSS jako `.kolor`.',
      '`div` jest zwykle blokowym kontenerem; `span` działa w tekście.',
    ],
    tip: 'Nie używaj `span` tylko po to, by zastąpić semantyczne `strong` lub `em`.',
    extra: '',
  },
};

export default lesson;
