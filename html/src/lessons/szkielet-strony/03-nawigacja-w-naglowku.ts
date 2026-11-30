import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 3,
  chapter: 0,
  title: 'Nawigacja w nagłówku',
  goal: 'W elemencie `<nav>` utwórz trzy odnośniki `<a>` z tekstami „Start”, „O nas” i „Kontakt”. Każdy musi mieć niepusty `href`.',
  info: 'Nawigacja zawiera odnośniki do innych stron lub części bieżącej strony. `href="#kontakt"` oznacza link do sekcji na tej samej stronie.',
  starterHTML: `<header>
  <h1>Szkolna strona</h1>
  <nav>
    <!-- Dodaj linki -->
  </nav>
</header>`,
  answerHTML: `<header>
  <h1>Szkolna strona</h1>
  <nav>
    <a href="#start">Start</a>
    <a href="#onas">O nas</a>
    <a href="#kontakt">Kontakt</a>
  </nav>
</header>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.many('nav a', 3, 'Co najmniej trzy linki w menu'),
    C.allHave('nav a', 'href', 'Każdy link ma href'),
    C.text('nav a', 'Start', 'Link Start'),
    C.text('nav a', 'O nas', 'Link O nas'),
    C.text('nav a', 'Kontakt', 'Link Kontakt'),
  ],
  hints: ['Link wygląda tak: `<a href="#start">Start</a>`.'],
  mode: 'html',
  theory: {
    what: 'Menu nawigacyjne budujemy za pomocą `nav`. W jego wnętrzu umieszczamy linki `a` (od angielskiego „anchor”). Link działa dzięki atrybutowi `href`, w którym zapisujemy adres docelowy. Atrybut wpisujemy wewnątrz otwierającego znacznika.',
    example: `<nav>
  <a href="#start">Start</a>
  <a href="#onas">O nas</a>
  <a href="#kontakt">Kontakt</a>
</nav>`,
    steps: [
      'Ogólny zapis atrybutu to `nazwa="wartość"`, np. `href="#start"`.',
      'Tekst widoczny dla odbiorcy umieszczamy między `<a>` i `</a>`.',
      '`href="#kontakt"` szuka elementu z `id="kontakt"` w tym dokumencie.',
    ],
    tip: 'Każdy element `<a>` musi być prawidłowo zamknięty przez `</a>`.',
    extra:
      'Inne miejsca docelowe: `href="podstrona.html"` (inny plik), `href="https://example.com"` (zewnętrzna strona), `href="mailto:ania@example.com"` (e-mail).',
  },
};

export default lesson;
