import type { Lesson } from '../../types';
import { C } from '../checks';

const lessonResetCSS = `/* Skrócony reset do ćwiczenia */
body, h1, ul {
  margin: 0;
  padding: 0;
}

ul {
  list-style: none;
}`;

const resetBody = `<h1>Klub szkolny</h1>
<ul>
  <li>Planszówki</li>
  <li>Robotyka</li>
</ul>`;

const resetAnswerHTML = `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Klub szkolny</title>
  <link rel="stylesheet" href="reset.css">
  <link rel="stylesheet" href="style.css">
</head>
<body>
${resetBody}
</body>
</html>`;

const resetAnswerCSS = 'h1 {\n  margin-bottom: 16px;\n}';

export { lessonResetCSS, resetBody };

const lesson: Lesson = {
  id: 69,
  chapter: 5,
  title: 'Reset CSS — zacznij od wspólnych ustawień',
  goal: 'W zakładce HTML podepnij `reset.css` przed `style.css`. W zakładce CSS ustaw pod nagłówkiem `margin-bottom: 16px`.',
  info: 'Gotowy reset jest dostępny w tym ćwiczeniu. Zakładka CSS odpowiada zawartości pliku style.css.',
  starterHTML: resetAnswerHTML.replace(
    '  <link rel="stylesheet" href="reset.css">',
    '  <!-- Podepnij reset.css tutaj. -->',
  ),
  answerHTML: resetAnswerHTML,
  starterCSS: '/* Dopisz odstęp pod nagłówkiem. */',
  answerCSS: resetAnswerCSS,
  checks: [
    C.order(
      'head link[rel~="stylesheet"][href="reset.css"]',
      'head link[rel~="stylesheet"][href="style.css"]',
      'Reset jest podpięty przed style.css',
    ),
    C.style('body', 'margin', '0px', 'Reset usuwa domyślny margines strony'),
    C.style('ul', 'padding', '0px', 'Reset usuwa domyślne wcięcie listy'),
    C.style('ul', 'list-style-type', 'none', 'Reset usuwa punktory listy'),
    C.style('h1', 'margin-bottom', '16px', 'Własny styl dodaje 16 px pod nagłówkiem'),
  ],
  hints: [
    'W head dodaj <link rel="stylesheet" href="reset.css"> nad linkiem do style.css.',
    'W zakładce CSS dodaj h1 { margin-bottom: 16px; }.',
  ],
  mode: 'both',
  theory: {
    what: 'Przeglądarka sama nadaje stronie część wyglądu. Nawet bez naszego CSS nagłówki mają odstępy, a lista ma wcięcie i punktory. Te wbudowane reguły mogą się różnić między przeglądarkami. Reset CSS to arkusz, który usuwa wybrane ustawienia, aby łatwiej zacząć od podobnego wyglądu.',
    example: `<link rel="stylesheet" href="reset.css">
<link rel="stylesheet" href="style.css">`,
    steps: [
      'Pobierz gotowy reset, np. Meyer Reset, skopiuj jego kod do pliku `reset.css` i zapisz plik obok `index.html`. W ćwiczeniu używamy krótkiej wersji, którą można przeczytać w całości.',
      '`<link>` podłącza osobny plik. `rel="stylesheet"` mówi, że to arkusz stylów, a `href` podaje jego nazwę.',
      'Podłącz `reset.css` jako pierwszy. Przy regułach o tej samej sile, np. dwóch regułach dla `h1`, późniejsza reguła z `style.css` może przywrócić wybrany odstęp.',
    ],
    tip: 'Gdy reset usuwa punktory lub odstępy, połączone z nimi wskazówki wizualne zaprojektuj we własnym CSS.',
    extra:
      'W podglądzie tego ćwiczenia oba pliki są dostępne lokalnie. W swoim projekcie zapisz je w folderze strony.',
  },
};

export default lesson;
