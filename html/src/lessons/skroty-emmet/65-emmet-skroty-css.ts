import type { Lesson } from '../../types';
import { C } from '../checks';

const EMMET_MENU_HTML = `<nav class="menu">
  <a href="#">Start</a>
  <a href="#">Kontakt</a>
</nav>`;

const lesson: Lesson = {
  id: 65,
  chapter: 9,
  title: 'Emmet — skróty CSS',
  goal: 'W regule `.menu` wpisz kolejno `df`, `gap12`, `jcc` i `p20`. Każdy skrót wpisz w osobnej linii i rozwiń klawiszem Tab.',
  info: 'Skróty CSS generują deklaracje właściwości.',
  starterHTML: EMMET_MENU_HTML,
  answerHTML: EMMET_MENU_HTML,
  starterCSS: '.menu {\n  \n}',
  answerCSS:
    '.menu {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  padding: 20px;\n}',
  checks: [
    C.style('.menu', 'display', 'flex', 'Flexbox'),
    C.style('.menu', 'gap', '12px', 'Odstęp 12px'),
    C.style('.menu', 'justify-content', 'center', 'Wyśrodkowanie'),
    C.style('.menu', 'padding-top', '20px', 'Padding 20px'),
  ],
  hints: [],
  mode: 'css',
  theory: {
    what: 'Emmet zamienia krótki zapis na deklarację CSS, czyli właściwość i jej wartość. Poniżej zbudujesz regułę, która ustawia wygląd i układ menu.',
    example: `.menu {
  display: flex;
  gap: 12px;
  justify-content: center;
  padding: 20px;
}`,
    steps: [
      'Przejdź do ćwiczenia i wybierz zakładkę CSS. W regule `.menu { ... }` ustaw kursor w pustej linii między klamrami. Jeżeli zaczynasz w pustym pliku, wpisz samodzielnie selektor `.menu` i klamry.',
      'Wpisz `df` i naciśnij Tab. Otrzymasz `display: flex;`, które włącza Flexbox.',
      'Naciśnij Enter. Wpisz `gap12` i naciśnij Tab, aby uzyskać `gap: 12px;`, czyli odstęp między linkami.',
      'W kolejnej linii wpisz `jcc` i naciśnij Tab. Deklaracja `justify-content: center;` wyśrodkuje linki w menu.',
      'W ostatniej linii wpisz `p20` i naciśnij Tab. Deklaracja `padding: 20px;` doda odstęp wewnętrzny po każdej stronie menu.',
    ],
    tip: 'Wpisuj po jednym skrócie w linii. Przed naciśnięciem Tab ustaw kursor bezpośrednio za ostatnim znakiem skrótu.',
    extra: '',
  },
};

export default lesson;
