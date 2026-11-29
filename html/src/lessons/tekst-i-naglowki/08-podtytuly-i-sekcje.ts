import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 8,
  chapter: 1,
  title: 'Podtytuły i sekcje',
  goal: 'W `<section>` dodaj nagłówek `<h2>` „Sport” i akapit opisujący sport.',
  info: 'Nagłówki `h1`–`h6` wyznaczają hierarchię. Podsekcje zwykle mają nagłówki niższego poziomu niż główny tytuł.',
  starterHTML: `<main>
  <h1>Moje zainteresowania</h1>
  <section>
  </section>
</main>`,
  answerHTML: `<main>
  <h1>Moje zainteresowania</h1>
  <section>
    <h2>Sport</h2>
    <p>Regularnie jeżdżę na rowerze.</p>
  </section>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.inside('section h2', 'main', 'Nagłówek h2 w sekcji'),
    C.text('section h2', 'Sport', 'Nagłówek Sport'),
    C.exists('section p', 'Akapit wewnątrz section'),
  ],
  hints: ['Wpisz elementy między `<section>` i `</section>`.'],
  mode: 'html',
  theory: {
    what: 'Długi tekst warto podzielić na tematy. Znacznik `section` tworzy sekcję, a `h2` oznacza tytuł poziomu drugiego, podporządkowany `h1`. W każdej sekcji możesz dodać akapity opisujące dany temat.',
    example: `<main>
  <h1>Moje zainteresowania</h1>
  <section>
    <h2>Sport</h2>
    <p>Gram w siatkówkę.</p>
  </section>
</main>`,
    steps: [
      '`section` grupuje treść o wspólnym temacie.',
      'W tej lekcji jej nagłówkiem będzie `h2`.',
      'Zwróć uwagę na poprawne domknięcie `</section>` po zawartości.',
    ],
    tip: 'Nie twórz sekcji dla każdego pojedynczego słowa. Sekcja powinna mieć własny sensowny temat.',
    extra: '',
  },
};

export default lesson;
