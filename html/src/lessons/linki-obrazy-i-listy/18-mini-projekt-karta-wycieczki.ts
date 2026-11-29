import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 18,
  chapter: 2,
  title: 'Mini-projekt: karta wycieczki',
  goal: 'W `<main>` umieść `<h1>` „Wycieczka”, obraz `krajobraz.svg` z niepustym `alt`, listę `<ul>` z trzema punktami i link do `https://pl.wikipedia.org`.',
  info: 'Obraz, lista i link to często spotykane elementy stron opisujących wydarzenie lub produkt.',
  starterHTML: `<main>
  <!-- Stwórz kartę wycieczki -->
</main>`,
  answerHTML: `<main>
  <h1>Wycieczka</h1>
  <img src="krajobraz.svg" alt="Górskie jezioro">
  <p>Co zabrać?</p>
  <ul><li>Wodę</li><li>Plecak</li><li>Mapę</li></ul>
  <a href="https://pl.wikipedia.org">Dowiedz się więcej</a>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.text('main h1', 'Wycieczka', 'Tytuł Wycieczka'),
    C.courseImage('Obraz krajobrazu'),
    C.allHave('main img', 'alt', 'Niepusty alt'),
    C.many('main ul > li', 3, 'Lista trzech elementów'),
    C.attr('main a', 'href', 'https://pl.wikipedia.org', 'Link do Wikipedii'),
  ],
  hints: ['Po nagłówku wstaw obraz, listę i link.'],
  mode: 'html',
  theory: {
    what: 'Karta wycieczki to mały projekt łączący elementy z poprzednich lekcji. Potrzebujesz nagłówka, opisu, grafiki z tekstem alternatywnym oraz listy rzeczy lub atrakcji. Taka kombinacja często występuje na prawdziwych stronach.',
    example: `<article>
  <h2>Wyprawa w góry</h2>
  <p>Plan naszej wycieczki.</p>
  <img src="krajobraz.svg" alt="Góry">
  <ul><li>Plecak</li><li>Mapa</li></ul>
</article>`,
    steps: [
      'Najpierw zadbaj o czytelną strukturę.',
      'Dołóż `img` ze `src` i sensownym `alt`.',
      'Dodaj listę `ul` z co najmniej dwoma pozycjami.',
    ],
    tip: 'Nawet bez CSS karta powinna dać się czytać od początku do końca.',
    extra: '',
  },
};

export default lesson;
