import type { Lesson } from '../../types';
import { C, gridAreas, gridItemNamed, gridTracks, inHorizontalOrder } from '../checks';

const namedGridHTML = `<header class="klub">
  <h1 class="tytul">Klub</h1>
  <nav class="nawigacja">
    <ul>
      <li><a href="#start">Start</a></li>
      <li><a href="#kontakt">Kontakt</a></li>
    </ul>
  </nav>
</header>`;

const namedGridCSS = `.klub {
  display: grid;
  grid-template-columns: auto 1fr auto;
  grid-template-areas: "tytul . menu";
  align-items: center;
  gap: 8px;
}

.tytul {
  grid-area: tytul;
}

.nawigacja {
  grid-area: menu;
}

.nawigacja ul {
  display: flex;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}`;

const lesson: Lesson = {
  id: 70,
  chapter: 6,
  title: 'Grid — nazwane obszary',
  goal: 'W nagłówku ułóż trzy kolumny `auto 1fr auto`. Wpisz obszary `"tytul . menu"`, przypisz im tytuł i nawigację, a linki menu ułóż Flexboxem w rzędzie.',
  info: 'Kropka pozostawia pustą komórkę. Środkowa kolumna zabiera wolne miejsce między tytułem i menu.',
  starterHTML: namedGridHTML,
  answerHTML: namedGridHTML,
  starterCSS: `.klub {
  /* Siatka nagłówka */
}
.tytul {
  /* Obszar tytułu */
}
.nawigacja {
  /* Obszar menu */
}
.nawigacja ul {
  margin: 0;
  padding: 0;
  list-style: none;
  /* Układ linków */
}`,
  answerCSS: namedGridCSS,
  checks: [
    C.style('.klub', 'display', 'grid', 'Nagłówek używa Grid'),
    C.custom('Siatka ma obszary tytul i menu oraz pustą środkową komórkę', (d) =>
      gridAreas(d, '.klub', ['tytul . menu']),
    ),
    C.custom(
      'Przy szerszym oknie rośnie środkowa kolumna, a boczne dopasowują się do treści',
      (_d, views) => {
        const narrow = gridTracks(views[480], '.klub', 'Columns');
        const wide = gridTracks(views[700], '.klub', 'Columns');
        return (
          narrow.length === 3 &&
          wide.length === 3 &&
          Math.abs(narrow[0] - wide[0]) < 1 &&
          wide[1] > narrow[1] &&
          Math.abs(narrow[2] - wide[2]) < 1
        );
      },
    ),
    C.custom(
      'Tytuł i nawigacja są przypisane do obszarów i stoją obok siebie',
      (d) =>
        gridItemNamed(d, '.tytul', 'tytul') &&
        gridItemNamed(d, '.nawigacja', 'menu') &&
        inHorizontalOrder(d, '.tytul', '.nawigacja'),
    ),
    C.style('.nawigacja ul', 'display', 'flex', 'Lista nawigacji używa Flexboxa'),
    C.custom('Linki leżą w rzędzie w kolejności Start, Kontakt', (d) =>
      inHorizontalOrder(d, '.nawigacja li:first-child', '.nawigacja li:last-child'),
    ),
  ],
  hints: [
    'Zacznij od display: grid i grid-template-columns: auto 1fr auto.',
    'Dodaj grid-template-areas: "tytul . menu". Ustaw grid-area: tytul na .tytul i grid-area: menu na .nawigacja.',
    'Dodaj display: flex w regule .nawigacja ul.',
  ],
  mode: 'css',
  checkWidths: [480, 700],
  theory: {
    what: 'Nazwany obszar Grid to miejsce w siatce, któremu nadajemy nazwę. Zacznij od dwóch elementów w nagłówku: jednego tytułu i jednego menu.',
    example: `.klub {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas: "tytul menu";
}

.tytul {
  grid-area: tytul;
}

.nawigacja {
  grid-area: menu;
}`,
    steps: [
      '`display: grid` zamienia nagłówek w siatkę. `grid-template-columns: 1fr 1fr` dzieli wolne miejsce między dwie kolumny po równo.',
      'W `grid-template-areas: "tytul menu"` jeden tekst w cudzysłowie opisuje jeden wiersz. Pierwsze słowo to nazwa lewej komórki, a drugie słowo to nazwa prawej.',
      'Tytuł z klasą `.tytul` dostaje `grid-area: tytul`, a nawigacja z klasą `.nawigacja` dostaje `grid-area: menu`. Wartość po `grid-area:` ma pasować do nazwy na mapie.',
    ],
    tip: 'W ćwiczeniu zostawisz jedną nienazwaną komórkę między tytułem i menu. Na mapie oznaczysz ją kropką w `"tytul . menu"`. Przy `auto 1fr auto` dwie boczne kolumny dopasują się do treści, a środkowa zajmie wolne miejsce.',
    extra: 'Siatka rozmieści tytuł i całe menu. Flexbox wewnątrz menu ułoży linki obok siebie.',
  },
};

export default lesson;
