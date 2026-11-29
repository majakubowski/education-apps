import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 19,
  chapter: 3,
  title: 'Sekcje tematyczne',
  goal: 'W `<main>` utwórz dwie sekcje `<section>`. Każda powinna mieć własny nagłówek `<h2>`.',
  info: '`section` grupuje treści o jednym temacie. Warto nadawać takim sekcjom nagłówki, które opisują ich zawartość.',
  starterHTML: `<main>
  <h1>Gazetka szkolna</h1>
  <!-- Dwie sekcje -->
</main>`,
  answerHTML: `<main>
  <h1>Gazetka szkolna</h1>
  <section><h2>Wydarzenia</h2><p>Aktualności.</p></section>
  <section><h2>Sport</h2><p>Wyniki zawodów.</p></section>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.many('main section', 2, 'Dwie sekcje w main'),
    C.custom('Każda sekcja ma nagłówek h2', (d) => {
      const sections = [...d.querySelectorAll('main section')];
      return sections.length >= 2 && sections.every((s) => !!s.querySelector('h2'));
    }),
  ],
  hints: ['Stwórz dwa fragmenty `<section><h2>Temat</h2></section>`.'],
  mode: 'html',
  theory: {
    what: '**Semantyka HTML polega na dobieraniu znacznika do roli treści.** Na przykład `nav` mówi, że grupa linków służy do poruszania się po stronie. Ten sam zestaw linków w `div` może wyglądać identycznie. Dzięki `nav` osoba czytająca kod łatwo rozpozna menu, a czytnik ekranu może pomóc użytkownikowi do niego przejść. W tej lekcji poznasz `section`, czyli część strony poświęconą jednemu tematowi, np. „Sport” lub „Muzyka”.',
    example: `<main>
  <section>
    <h2>Sport</h2><p>Ruch na co dzień.</p>
  </section>
  <section>
    <h2>Muzyka</h2><p>Ulubione utwory.</p>
  </section>
</main>`,
    steps: [
      '`main` obejmuje zasadniczą treść.',
      'Dwie różne tematycznie części mogą być dwiema sekcjami.',
      'Dodaj nagłówek, aby jasno określić temat każdej sekcji.',
    ],
    tip: 'Zanim wybierzesz znacznik, zapytaj: jaką rolę pełni ten fragment strony? Jeśli grupuje treści o wspólnym temacie, wybierz `section` i dodaj nagłówek, który nazywa ten temat. Wygląd ustawisz później w CSS.',
    extra: '',
  },
};

export default lesson;
