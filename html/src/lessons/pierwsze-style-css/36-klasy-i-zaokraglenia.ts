import type { Lesson } from '../../types';
import { SMALLSITE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 36,
  chapter: 5,
  title: 'Klasy i zaokrąglenia',
  goal: 'Dla elementów z klasą `.card` ustaw obramowanie `2px solid #7c83ff` oraz `border-radius: 12px`.',
  info: 'Kropka przed nazwą oznacza klasę CSS. Klasa `.card` pasuje do HTML `class="card"`. Jeden styl może objąć wiele elementów.',
  starterHTML: SMALLSITE,
  answerHTML: SMALLSITE,
  starterCSS: `.card {
  /* ramka karty */
}`,
  answerCSS: `.card {
  border: 2px solid #7c83ff;
  border-radius: 12px;
}`,
  checks: [
    C.style('.card', 'border-top-width', '2px', 'Obramowanie szerokości 2px'),
    C.style('.card', 'border-top-style', 'solid', 'Linia obramowania ciągła'),
    C.style('.card', 'border-top-color', 'rgb(124, 131, 255)', 'Kolor obramowania'),
    C.style('.card', 'border-top-left-radius', '12px', 'Zaokrąglenie 12px'),
  ],
  hints: ['Selektor to `.card`, a właściwości to `border` i `border-radius`.'],
  mode: 'css',
  theory: {
    what: '`class` w HTML pozwala nadać nazwę jednemu lub wielu elementom, np. `class="card"`. W CSS wybieramy je kropką: `.card`. Dzięki temu możemy nadać takim elementom ten sam wygląd. Właściwość `border` rysuje ramkę (grubość, rodzaj i kolor), a `border-radius` zaokrągla jej rogi. Zmieniaj zaokrąglenie w przykładzie, a zobaczysz, co dzieje się z ramką.',
    example: `<div class="card">Moja karta</div>

/* CSS */
.card {
  border: 1px solid gray;
  border-radius: 12px;
}`,
    steps: [
      'W HTML nadaj nazwę `class="card"`.',
      'W CSS użyj `.card`, aby wskazać element z tą klasą.',
      '`border` podaje grubość, styl i kolor obramowania.',
    ],
    tip: '`id` jest zwykle unikatowe na stronie i w CSS zapisujemy je z `#`, np. `#menu`. Klasy powtarzamy dla wielu elementów i zapisujemy z kropką. Nie myl `#menu` z kolorem HEX, np. `#ff8800`.',
    extra:
      'Przeczytaj dwie strony zapisu: HTML nadaje klasę `card`, a CSS wskazuje ją przez `.card`. To wygodny sposób na stylowanie wielu kart jedną regułą.',
  },
};

export default lesson;
