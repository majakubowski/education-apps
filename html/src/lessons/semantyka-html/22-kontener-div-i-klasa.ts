import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 22,
  chapter: 3,
  title: 'Kontener div i klasa',
  goal: 'W `<main>` utwórz kontener `<div class="card">`, a wewnątrz niego nagłówek `<h2>` i akapit `<p>`.',
  info: '`div` to uniwersalny pojemnik bez własnego znaczenia semantycznego. Przydaje się do grupowania elementów na potrzeby układu i stylowania. Gdy istnieje odpowiedni tag semantyczny, zwykle warto go wybrać.',
  starterHTML: `<main>
  <!-- Tutaj dodaj pojemnik z klasą card -->
</main>`,
  answerHTML: `<main>
  <div class="card">
    <h2>Karta ucznia</h2>
    <p>To jest przykładowa karta.</p>
  </div>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.inside('div.card', 'main', 'Div z klasą card w main'),
    C.exists('main div.card h2', 'Nagłówek h2 w karcie'),
    C.exists('main div.card p', 'Akapit w karcie'),
  ],
  hints: ['Dodaj `<div class="card">...</div>`, a w nim h2 i p.'],
  mode: 'html',
  theory: {
    what: '`div` jest ogólnym kontenerem bez szczególnego znaczenia. Przydaje się do grupowania elementów, kiedy nie ma lepszego znacznika semantycznego. Atrybut `class` pozwala nadać grupie nazwę, do której później odwołamy się w CSS przy pomocy kropki.',
    example: `<div class="karta">
  <h2>Wiadomość</h2>
  <p>Krótki opis.</p>
</div>

/* W CSS: .karta { ... } */`,
    steps: [
      '`class="karta"` to atrybut z nazwą klasy.',
      'W CSS wybierzesz taki element zapisem `.karta`.',
      'Wiele elementów może mieć tę samą klasę.',
    ],
    tip: 'Jeśli element ma własne znaczenie, np. `nav` czy `article`, lepiej użyć właśnie tego znacznika.',
    extra: '',
  },
};

export default lesson;
