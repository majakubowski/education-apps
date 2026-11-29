import type { Lesson } from '../../types';
import { C, gridTracks } from '../checks';

const lesson: Lesson = {
  id: 48,
  chapter: 7,
  title: 'Projekt końcowy: własna witryna',
  goal: 'Zbuduj w HTML stronę z `header` i `nav` (minimum 2 linki), `main` z `article`, obrazem `krajobraz.svg` i opisem `alt`, oraz `aside` i `footer`. W CSS ustaw układ `.layout` jako Grid z dwiema kolumnami, `gap: 16px`, kolor tła dla `body` `#f8fafc` i media query `max-width: 600px` przełączające Grid na jedną kolumnę.',
  info: 'To finał kursu. Przełączaj zakładki HTML i CSS, żeby połączyć semantyczną strukturę z responsywnym wyglądem. Nie musisz przepisywać identycznego tekstu — liczy się poprawny efekt.',
  starterHTML: `<header>
  <h1>Szkolny magazyn</h1>
  <!-- Tu nawigacja -->
</header>
<div class="layout">
  <main>
    <!-- Artykuł i obraz -->
  </main>
  <!-- Panel boczny -->
</div>
<!-- Stopka -->`,
  answerHTML: `<header>
  <h1>Szkolny magazyn</h1>
  <nav><a href="#start">Start</a> <a href="#kontakt">Kontakt</a></nav>
</header>
<div class="layout">
  <main>
    <article>
      <h2>Nasza wycieczka</h2>
      <p>Wspominamy szkolną wyprawę.</p>
      <img src="krajobraz.svg" alt="Jezioro między górami">
    </article>
  </main>
  <aside><h2>Warto przeczytać</h2><p>Polecane artykuły.</p></aside>
</div>
<footer>Szkolny magazyn</footer>`,
  starterCSS: '/* Twój CSS */',
  answerCSS: `body { font-family: Arial, sans-serif; background-color: #f8fafc; }
header, footer { padding: 16px; background: #e0e7ff; }
nav { display: flex; gap: 16px; }
.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; padding: 16px; }
main, aside { padding: 16px; background: white; border-radius: 12px; }
img { max-width: 100%; height: auto; }
@media (max-width: 600px) {
  .layout { grid-template-columns: 1fr; }
}`,
  checks: [
    C.inside('nav', 'header', 'Menu nav wewnątrz header'),
    C.many('nav a[href]', 2, 'Dwa linki w menu'),
    C.inside('article', 'main', 'Artykuł w main'),
    C.exists('main article img', 'Obraz w artykule'),
    C.allHave('main article img', 'alt', 'Obraz posiada opis alt'),
    C.exists('aside', 'Panel aside'),
    C.exists('footer', 'Stopka footer'),
    C.style('.layout', 'display', 'grid', 'Układ jest CSS Grid'),
    C.style('.layout', 'column-gap', '16px', 'Odstęp w Gridzie 16px'),
    C.style('body', 'background-color', 'rgb(248, 250, 252)', 'Kolor tła body'),
    C.cssMedia('Reguła responsywna @media'),
    C.custom(
      'Dwie kolumny przy 601 px',
      (_d, views) => gridTracks(views[601], '.layout', 'Columns').length === 2,
    ),
    C.custom(
      'Jedna kolumna przy 600 px',
      (_d, views) => gridTracks(views[600], '.layout', 'Columns').length === 1,
    ),
  ],
  hints: [
    'Zacznij od kodu HTML: nav, article z obrazem, aside i footer.',
    'CSS: `.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; }`.',
    'Dodaj media query z `grid-template-columns: 1fr;` dla .layout.',
  ],
  mode: 'both',
  checkWidths: [600, 601],
  widePreview: true,
  theory: {
    what: 'W projekcie końcowym połączysz HTML i CSS w jedną, czytelną stronę. Zacznij od sensownej struktury: `header` i `nav`, treść główna w `main`, niezależny wpis `article`, panel `aside` oraz `footer`. Potem dodaj kolory, odstępy i układ: na szerokim ekranie dwie kolumny, a przy mniejszej szerokości jedną. W przykładzie poniżej zobaczysz schemat, do którego można dążyć. Nie musisz kopiować każdego koloru czy wymiaru — liczy się poprawny HTML i działający CSS.',
    example: `<!DOCTYPE html>
<html lang="pl">
<head><title>Szkolny magazyn</title></head>
<body>
  <header><nav>...</nav></header>
  <div class="layout">
    <main><article>...</article></main>
    <aside>...</aside>
  </div>
  <footer>Stopka</footer>
</body>
</html>

/* CSS: .layout { display: grid; ... } */`,
    steps: [
      'Najpierw uzupełnij treść w zakładce HTML i sprawdź składnię.',
      'Potem w zakładce CSS zaprojektuj kolumny, odstępy i kolory.',
      'Na koniec dodaj `@media` i przetestuj oba widoki.',
    ],
    tip: 'Projekt możesz modyfikować po ukończeniu zadania. Jeśli układ nie wygląda tak, jak oczekujesz, w pierwszej kolejności sprawdź, które elementy są dziećmi kontenera `.layout`.',
    extra:
      'Zacznij od struktury, potem dodaj kolory i układ Grid. Na koniec zwęź podgląd i sprawdź, czy tekst oraz obrazy mieszczą się na ekranie.',
  },
};

export default lesson;
