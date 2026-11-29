import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 24,
  chapter: 3,
  title: 'Mini-projekt: semantyczny blog',
  goal: 'Zbuduj stronę z `<header>` zawierającym `<nav>`, `<main>` z dwiema sekcjami `<article>`, a także `<aside>` i `<footer>`.',
  info: 'Semantyczny HTML ułatwia czytanie kodu, korzystanie z czytników ekranu i utrzymanie strony.',
  starterHTML: '<!-- Twoja strona z aktualnościami -->',
  answerHTML: `<header><h1>Szkolne newsy</h1><nav><a href="#">Start</a></nav></header>
<main>
  <article><h2>Sport</h2><p>Wyniki zawodów.</p></article>
  <article><h2>Nauka</h2><p>Nowe zajęcia.</p></article>
</main>
<aside><h2>Ogłoszenia</h2><p>Dodatkowe informacje.</p></aside>
<footer>Szkolne newsy</footer>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.inside('nav', 'header', 'Nav w header'),
    C.many('main article', 2, 'Dwa artykuły w main'),
    C.many('main article h2', 2, 'Dwa tytuły artykułów'),
    C.exists('aside', 'Treść poboczna aside'),
    C.exists('footer', 'Stopka strony'),
  ],
  hints: ['Rozpocznij od header, potem main z dwoma article, na końcu aside i footer.'],
  mode: 'html',
  theory: {
    what: 'Semantyczny blog łączy strukturę strony i odpowiednie znaczniki treści. Nagłówek, nawigacja, artykuły, panel dodatkowy i stopka powinny mieć swoje role. Dzięki temu od początku budujesz stronę zrozumiałą także bez CSS.',
    example: `<header><nav><a href="#wpisy">Wpisy</a></nav></header>
<main id="wpisy">
  <article><h2>Post</h2><p>Tekst</p></article>
</main>
<aside>Więcej o autorze</aside>
<footer>Koniec strony</footer>`,
    steps: [
      'Zbuduj najpierw główne regiony.',
      'Umieść samodzielne wpisy wewnątrz `article`.',
      'Sprawdź poprawność linków, nagłówków i zamknięć znaczników.',
    ],
    tip: 'Spróbuj samodzielnie uzasadnić, dlaczego używasz danego znacznika.',
    extra: '',
  },
};

export default lesson;
