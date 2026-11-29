import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 15,
  chapter: 2,
  title: 'Obraz z opisem alternatywnym',
  goal: 'Dodaj `<img>` z `src="krajobraz.svg"` i opisem `alt="Góry i jezioro"`.',
  info: '`src` podaje źródło obrazu. `alt` opisuje go osobom korzystającym z czytników ekranu oraz wtedy, gdy obraz się nie załaduje. Wbudowany obraz `krajobraz.svg` działa offline.',
  starterHTML: `<main>
  <h1>Moja galeria</h1>
  <!-- Tutaj wstaw obraz -->
</main>`,
  answerHTML: `<main>
  <h1>Moja galeria</h1>
  <img src="krajobraz.svg" alt="Góry i jezioro">
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.inside('img', 'main', 'Obraz w main'),
    C.courseImage('Źródło krajobraz.svg'),
    C.attr('main img', 'alt', 'Góry i jezioro', 'Opis alternatywny obrazu'),
  ],
  hints: [
    '`img` nie ma osobnego znacznika zamykającego.',
    'Wstaw `<img src="krajobraz.svg" alt="Góry i jezioro">`.',
  ],
  mode: 'html',
  theory: {
    what: 'Obraz umieszczamy znacznikiem `img`. Nie ma on osobnego tagu zamykającego. Ważne atrybuty to `src`, czyli lokalizacja grafiki, oraz `alt`, czyli tekstowy opis obrazka dla osób, które go nie widzą lub gdy plik się nie ładuje.',
    example: '<img src="krajobraz.svg" alt="Góry nad jeziorem">',
    steps: [
      '`src="krajobraz.svg"` wskazuje nazwę pliku graficznego.',
      '`alt="Góry nad jeziorem"` opisuje sens zdjęcia, a nie tylko mówi „obrazek”.',
      'W kursie plik `krajobraz.svg` jest dostępny bez internetu.',
    ],
    tip: 'W prawdziwej witrynie obraz może mieć również `src="obrazy/zdjecie.jpg"` albo adres `https://...`.',
    extra: '',
  },
};

export default lesson;
