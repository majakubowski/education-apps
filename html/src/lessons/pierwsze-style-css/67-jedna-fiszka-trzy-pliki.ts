import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 67,
  chapter: 5,
  title: 'Jedna fiszka, trzy pliki',
  goal: 'W zakładce CSS ustaw kolor `#4149a4` dla `h1` i rozmiar tekstu `18px` dla `p`.',
  info: 'Zakładka CSS odpowiada plikowi `style.css` z demonstracji. Zobacz w podglądzie, jak każda reguła zmienia wygląd tekstu.',
  starterHTML: '<h1>Jaka jest stolica Polski?</h1>\n<p>Warszawa</p>',
  answerHTML: '<h1>Jaka jest stolica Polski?</h1>\n<p>Warszawa</p>',
  starterCSS: '/* Dopisz style dla h1 i p */',
  answerCSS: 'h1 {\n  color: #4149a4;\n}\np {\n  font-size: 18px;\n}',
  checks: [
    C.style('h1', 'color', 'rgb(65, 73, 164)', 'Nagłówek ma ustawiony kolor'),
    C.style('p', 'font-size', '18px', 'Akapit ma ustawiony rozmiar tekstu'),
  ],
  hints: [
    'W zakładce CSS wpisz regułę `h1 { color: #4149a4; }`.',
    'Dodaj regułę `p { font-size: 18px; }`.',
  ],
  mode: 'css',
  theory: {
    what: 'Gdy strona rośnie, osobne pliki ułatwiają znalezienie kodu, który chcesz zmienić. W tej fiszce pytanie, przycisk i ukryta odpowiedź są w `index.html`. Wygląd zmieniasz w `style.css`, a reakcję na kliknięcie w `script.js`. Kilka podstron może korzystać z tych samych stylów i skryptów, więc wspólną zmianę wprowadzasz w jednym miejscu. Kliknij „Pokaż odpowiedź”, żeby zobaczyć, jak działa skrypt.',
    example: '',
    steps: [],
    tip: 'Gdy pliki leżą obok siebie, w `href` i `src` wystarczą ich nazwy. `defer` sprawia, że zewnętrzny skrypt uruchomi się po odczytaniu HTML. W wersji inline `<script>` jest na końcu `<body>`, już za przyciskiem i odpowiedzią.',
    extra: '',
  },
};

export default lesson;
