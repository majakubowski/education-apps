import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 1,
  chapter: 0,
  title: 'Pierwszy dokument HTML',
  goal: 'Przyjrzyj się szkieletowi strony. W sekcji `<head>` dodaj `<title>` z tekstem „Moja pierwsza strona”. Zobacz, które elementy dokumentu są już przygotowane.',
  info: 'Każda pełna strona ma część techniczną `head` i widoczną część `body`. `title` to tytuł karty przeglądarki.',
  starterHTML: `<!DOCTYPE html>
<html lang="pl">
<head>
  <!-- Tu dodaj tytuł strony -->
</head>
<body>
  <p>Witaj! Ten tekst pochodzi z body.</p>
</body>
</html>`,
  answerHTML: `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Moja pierwsza strona</title>
</head>
<body>
  <p>Witaj! Ten tekst pochodzi z body.</p>
</body>
</html>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.doctype('Deklaracja DOCTYPE HTML'),
    C.lang('pl', 'Język strony ustawiony na polski'),
    C.exists('head', 'Istnieje element head'),
    C.title('Tytuł strony w head'),
    C.exists('body', 'Istnieje element body'),
  ],
  hints: [
    'Zacznij od `<!DOCTYPE html>`, a następnie otwórz `<html lang="pl">`.',
    'W środku umieść `head` z `title` i `body`.',
  ],
  mode: 'html',
  theory: {
    what: 'Strona internetowa jest dokumentem HTML. Przeglądarka odczytuje jego znaczniki (tagi), aby wiedzieć, co jest treścią, a co informacją o stronie. Dokument zwykle zaczyna się od `<!DOCTYPE html>` i ma dwa obszary: `head` oraz `body`. Wiele znaczników występuje parami: otwierający `<p>` i zamykający `</p>`. Są też znaczniki puste, które nie obejmują treści — np. `<br>` (nowa linia) i `<hr>` (przerwa tematyczna). W HTML zapisujemy je bez osobnego znacznika zamykającego: `<br>`, a nie `<br></br>`. Zapis `<br />` także jest dopuszczalny, ale ukośnik nie jest potrzebny.',
    example: `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Moja strona</title>
</head>
<body>
  <p>To zobaczysz na stronie!</p>
</body>
</html>`,
    steps: [
      '`<html lang="pl">` obejmuje dokument; `lang` określa język treści.',
      '`<head>` przechowuje informacje techniczne, np. kodowanie znaków i tytuł karty.',
      '`<body>` zawiera treść wyświetlaną na stronie — tekst, obrazy, menu i formularze.',
    ],
    tip: '`<title>` NIE pojawia się na powierzchni strony: w prawdziwej karcie przeglądarki to nazwa karty. W tym kursie pasek „Tytuł karty” nad podglądem pokazuje tę samą informację. Po zmianie tytułu kliknij „Tylko podgląd” i zobacz, co pojawi się na pasku.',
    extra:
      'Dodaj do `<body>` np. `<p>Witaj!</p>` i kliknij „Tylko podgląd”. Tekst powinien się wyświetlić.',
  },
};

export default lesson;
