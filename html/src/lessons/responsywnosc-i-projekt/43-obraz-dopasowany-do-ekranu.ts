import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 43,
  chapter: 7,
  title: 'Obraz dopasowany do ekranu',
  goal: 'Ustaw dla `<img>` `max-width: 100%` oraz `height: auto`, aby obraz nie wychodził poza kontener i zachowywał proporcje.',
  info: 'Obrazy z szerokością ograniczoną do 100% kontenera lepiej dostosowują się do małych ekranów.',
  starterHTML:
    '<main><h1>Moje zdjęcie</h1><img src="krajobraz.svg" alt="Górski krajobraz" width="850"></main>',
  answerHTML:
    '<main><h1>Moje zdjęcie</h1><img src="krajobraz.svg" alt="Górski krajobraz" width="850"></main>',
  starterCSS: `img {
  /* responsywny obraz */
}`,
  answerCSS: `img {
  max-width: 100%;
  height: auto;
}`,
  checks: [
    C.style('img', 'max-width', '100%', 'Obraz ma max-width 100%'),
    C.cssRule(/height:\s*auto/i, 'Wysokość obrazu jest automatyczna'),
  ],
  hints: ['Dodaj `max-width: 100%;` oraz `height: auto;`.'],
  mode: 'css',
  theory: {
    what: 'Obrazy potrafią być szersze niż ekran telefonu. Jeśli grafika ma np. `560px`, a dostępne miejsce tylko `320px`, bez dodatkowego CSS może wystawać poza kontener. Reguła `max-width: 100%;` sprawia, że grafika nie przekroczy dostępnej szerokości, a `height: auto;` pomaga utrzymać jej proporcje. Włącz i wyłącz tę regułę w demonstracji, aby porównać efekty.',
    example: `img {
  max-width: 100%;
  height: auto;
}`,
    steps: [
      '`max-width: 100%;` ogranicza szerokość obrazu do szerokości rodzica.',
      '`height: auto;` zachowuje proporcje przy zmianie rozmiaru.',
      'Wyłącz styl w przykładzie, by zobaczyć, jak duży obraz wystaje poza mały ekran.',
    ],
    tip: 'Opis obrazka `alt` dodajemy w HTML dla dostępności, a CSS steruje rozmiarami. W realnym projekcie najlepiej używać obrazów, które są wystarczająco ostre w docelowych rozmiarach.',
    extra:
      'Porównaj obraz z regułą `max-width: 100%` i bez niej. Przy dopasowaniu obraz maleje, ale nie powinien ulec zniekształceniu.',
  },
};

export default lesson;
