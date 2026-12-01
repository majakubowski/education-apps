import type { Lesson } from '../../types';
import { C, headerNavigation, mainAtPageLevel, oneVisibleMain } from '../checks';

const semanticArticle = `  <section>
    <h2>Nasze zajęcia</h2>
    <article>
      <h3>Klub gier planszowych</h3>
      <p>Spotykamy się w piątki.</p>
    </article>
  </section>
  <aside>Przynieś swoją ulubioną grę.</aside>`;

const semanticNav = '  <nav><a href="#zajecia">Zajęcia</a></nav>';

const semanticFooter = '<footer>Kontakt z klubem</footer>';

const semanticStart = `<header><h1>Klub szkolny</h1></header>
<nav>
  <a href="#zajecia">Zajęcia</a>
  <main id="zajecia">
${semanticArticle}
  </main>
</nav>
<main>${semanticFooter}</main>`;

const semanticAnswer = `<header>
  <h1>Klub szkolny</h1>
${semanticNav}
</header>
<main id="zajecia">
${semanticArticle}
</main>
${semanticFooter}`;

const lesson: Lesson = {
  id: 68,
  chapter: 3,
  title: 'Napraw semantyczny HTML',
  goal: 'Przenieś nawigację do nagłówka, zostaw jeden widoczny `<main>` na jego właściwą treść, a stopkę umieść pod nim. Zachowaj teksty i nagłówki.',
  info: 'Znacznik otwierający i zamykający wyznaczają, które elementy są w środku. Popraw układ znaczników w kodzie.',
  starterHTML: semanticStart,
  answerHTML: semanticAnswer,
  starterCSS: '',
  answerCSS: '',
  checks: [
    oneVisibleMain,
    mainAtPageLevel,
    headerNavigation,
    C.text('header h1', 'Klub szkolny', 'Nagłówek zachowuje tytuł klubu'),
    C.text('header nav a', 'Zajęcia', 'Menu zachowuje link do zajęć'),
    C.text('main section h2', 'Nasze zajęcia', 'Sekcja zachowuje swój nagłówek'),
    C.text('main section article h3', 'Klub gier planszowych', 'Artykuł zachowuje swój nagłówek'),
    C.text('main article p', 'Spotykamy się w piątki.', 'Artykuł zachowuje opis spotkań'),
    C.text('main aside, body > aside', 'Przynieś swoją ulubioną grę.', 'Treść poboczna pozostaje w aside'),
    C.text('body > footer', 'Kontakt z klubem', 'Stopka strony zachowuje dane kontaktowe'),
    C.order('header', 'main', 'Nagłówek jest przed treścią główną'),
    C.order('main', 'body > footer', 'Stopka jest po treści głównej'),
  ],
  hints: [
    'W nagłówku, pod <h1>, wstaw <nav> z linkiem. Zamknij nawigację, zanim otworzysz <main>.',
    'Usuń znaczniki <main> i </main> otaczające samą stopkę. Zostaw <footer> po głównej treści.',
  ],
  mode: 'html',
  theory: {
    what: 'Semantyka to znaczenie elementów. Z samych znaczników przeglądarka i czytnik ekranu mogą rozpoznać menu, treść główną i stopkę, nawet gdy strona nie ma jeszcze stylów.',
    example: `<header>
  <h1>Klub szkolny</h1>
  <nav><a href="#zajecia">Zajęcia</a></nav>
</header>
<main id="zajecia">
  <section>
    <h2>Nasze zajęcia</h2>
    <article>
      <h3>Klub gier planszowych</h3>
      <p>Spotykamy się w piątki.</p>
    </article>
  </section>
  <aside>Przynieś swoją ulubioną grę.</aside>
</main>
<footer>Kontakt z klubem</footer>`,
    steps: [
      '`<header>` wprowadza do strony, a `<nav>` grupuje ważne linki. Na tej stronie menu jest w nagłówku. W innych układach może wystąpić także w treści głównej.',
      '`<main>` obejmuje najważniejszą treść. Dokument może mieć tylko jeden widoczny `<main>`. Nie umieszczaj go w `<nav>` ani wewnątrz nagłówka czy stopki.',
      '`<section>` grupuje treść o jednym temacie i zwykle ma nagłówek. `<article>` może być czytany samodzielnie, a `<aside>` służy na treść poboczną.',
      '`<footer>` zamyka stronę lub wybraną część, np. artykuł. W tym ćwiczeniu kolejność na poziomie `<body>` to nagłówek, główna treść i stopka.',
    ],
    tip: 'Wcięcie pokazuje w kodzie, co leży wewnątrz innego elementu. O zagnieżdżeniu decydują znaczniki, nie spacje.',
    extra:
      'Przeglądarka może wyświetlić stronę pomimo błędów. Sprawdź znaczenie i położenie elementów także w kodzie.',
  },
};

export default lesson;
