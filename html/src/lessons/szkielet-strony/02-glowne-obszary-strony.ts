import type { Lesson } from '../../types';
import { DOCSTART } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 2,
  chapter: 0,
  title: 'Główne obszary strony',
  goal: 'Wewnątrz `<body>` dodaj po kolei: `<header>`, `<main>`, `<aside>` i `<footer>`. W nagłówku umieść element `<nav>`.',
  info: 'Uwaga na podobne nazwy: `head` zawiera informacje techniczne o dokumencie, natomiast `header` to widoczny nagłówek strony lub sekcji wewnątrz `body`. `main` oznacza główną treść, `aside` treść poboczną, a `footer` stopkę.',
  starterHTML: DOCSTART,
  answerHTML: DOCSTART.replace(
    '  <!-- Tutaj dodaj elementy -->',
    '  <header>\n    <nav></nav>\n  </header>\n  <main></main>\n  <aside></aside>\n  <footer></footer>',
  ),
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.exists('header', 'Nagłówek header'),
    C.inside('nav', 'header', 'Menu nav wewnątrz header'),
    C.exists('main', 'Główna treść main'),
    C.exists('aside', 'Panel boczny aside'),
    C.exists('footer', 'Stopka footer'),
    C.order('main', 'footer', 'Stopka znajduje się za main'),
  ],
  hints: [
    'Nazwy tagów to `header`, `nav`, `main`, `aside` i `footer`.',
    'Każdy tag ma otwarcie i zamknięcie, np. `<main></main>`.',
  ],
  mode: 'html',
  theory: {
    what: 'Nazwy `<head>` i `<header>` są podobne, ale oznaczają zupełnie inne rzeczy. `<head>` to niewidoczna część dokumentu z informacjami dla przeglądarki, a `<header>` to nagłówek strony lub konkretnej sekcji — jego zawartość widzimy na stronie. `<header>` umieszczamy wewnątrz `<body>`, a nie wewnątrz `<head>`. Znaczniki semantyczne mówią, jaką rolę pełni dany fragment strony. Na przykład `header` oznacza nagłówek, a `nav` oznacza nawigację. Więcej o doborze znaczników dowiesz się w dziale „Semantyka HTML”.',
    example: `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Szkolna strona</title>
</head>
<body>
  <header>
    <h1>Szkolna strona</h1>
    <nav>Tu będzie menu</nav>
  </header>
  <main>Najważniejsza treść</main>
  <aside>Treść dodatkowa</aside>
  <footer>Informacje w stopce</footer>
</body>
</html>`,
    steps: [
      '`<head>` stoi przed `<body>`. Przechowuje np. `<title>` (nazwę karty przeglądarki) i `<meta>` (informacje techniczne). Nie wyświetla nagłówka na stronie.',
      '`<header>` znajduje się wewnątrz `<body>`. Można w nim umieścić widoczny tytuł `<h1>`, logo lub menu `<nav>`.',
      '`<title>` w `<head>` nazywa kartę przeglądarki; `<h1>` w `<header>` to nagłówek, który czytelnik zobaczy na stronie.',
      '`<nav>` grupuje linki; `<main>` zawiera główną treść; `<aside>` — informacje dodatkowe; `<footer>` — stopkę.',
    ],
    tip: 'Nie pomyl `<head>` z `<header>`! Błędne jest `<head><header>...</header></head>`. Poprawnie: `<head>...</head><body><header>...</header></body>`. Same tagi nie ustawiają kolorów ani kolumn — tym zajmie się CSS.',
    extra:
      'Na jednej stronie mamy zazwyczaj jeden `<head>`, ale możemy mieć wiele `<header>` — np. jeden dla całej strony i kolejne jako nagłówki poszczególnych artykułów.',
  },
};

export default lesson;
