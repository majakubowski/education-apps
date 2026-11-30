import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 12,
  chapter: 1,
  title: 'Mini-projekt: opis hobby',
  goal: 'Napisz sekcję z `<h1>` „Moje pasje”, dwoma podtytułami `<h2>`, co najmniej dwoma akapitami oraz wyróżnieniami `<strong>` i `<em>`.',
  info: 'Tekst dobrze zorganizowanej strony powinien mieć czytelną strukturę również bez kolorów i stylów.',
  starterHTML: `<main>
  <!-- Opisz dwie swoje pasje -->
</main>`,
  answerHTML: `<main>
  <h1>Moje pasje</h1>
  <section><h2>Muzyka</h2><p><strong>Lubię</strong> grać na gitarze.</p></section>
  <section><h2>Sport</h2><p>Ruch jest <em>ważną</em> częścią dnia.</p></section>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.text('main h1', 'Moje pasje', 'Tytuł Moje pasje'),
    C.many('main h2', 2, 'Dwa podtytuły'),
    C.many('main p', 2, 'Dwa akapity'),
    C.exists('main strong', 'Wyróżnienie strong'),
    C.exists('main em', 'Wyróżnienie em'),
  ],
  hints: ['Zbuduj dwa elementy `<section>` z tytułami `<h2>`.'],
  mode: 'html',
  theory: {
    what: 'W tym projekcie połączysz tytuł, podtytuły, akapity i semantyczne wyróżnienia. Spróbuj napisać coś o własnych zainteresowaniach, zamiast kopiować gotową treść. Ważne jest, by kod jasno pokazywał strukturę tekstu.',
    example: `<main>
  <h1>Moje pasje</h1>
  <section>
    <h2>Muzyka</h2>
    <p>To <strong>ważne</strong> hobby.</p>
  </section>
  <section>
    <h2>Sport</h2>
    <p>Jest <em>ciekawy</em>.</p>
  </section>
</main>`,
    steps: [
      'Utwórz jeden nagłówek `h1`.',
      'Rozdziel tematy na dwa nagłówki `h2` i dwa akapity.',
      'Użyj po jednym `strong` i `em` wewnątrz tekstu.',
    ],
    tip: 'Wcięcia i czytelne nowe linie ułatwią znalezienie błędów składni.',
    extra: '',
  },
};

export default lesson;
