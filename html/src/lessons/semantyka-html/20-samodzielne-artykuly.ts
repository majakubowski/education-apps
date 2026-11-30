import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 20,
  chapter: 3,
  title: 'Samodzielne artykuły',
  goal: 'Dodaj w `<main>` dwa elementy `<article>`, każdy z `<h2>` oraz `<p>`.',
  info: '`article` pasuje do samodzielnych wpisów, wiadomości czy recenzji — takich, które mają sens również po wyjęciu z całej strony.',
  starterHTML: `<main>
  <h1>Nowości</h1>
</main>`,
  answerHTML: `<main>
  <h1>Nowości</h1>
  <article><h2>Wycieczka</h2><p>W piątek jedziemy w góry.</p></article>
  <article><h2>Konkurs</h2><p>Zgłoszenia do końca miesiąca.</p></article>
</main>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.many('main article', 2, 'Dwa artykuły'),
    C.custom('Tytuł w każdym artykule', (d) => {
      const a = [...d.querySelectorAll('main article')];
      return a.length >= 2 && a.every((el) => !!el.querySelector('h2'));
    }),
    C.custom('Akapit w każdym artykule', (d) => {
      const a = [...d.querySelectorAll('main article')];
      return a.length >= 2 && a.every((el) => !!el.querySelector('p'));
    }),
  ],
  hints: ['`article` może zawierać nagłówek i zwykły akapit.'],
  mode: 'html',
  theory: {
    what: '`article` opisuje samodzielną treść, np. wiadomość, wpis blogowy lub post na forum. Gdy na stronie są dwie niezależne wiadomości, naturalnym wyborem są dwa elementy `article`. Każdy może mieć własny nagłówek i akapit.',
    example: `<main>
  <article>
    <h2>Pierwsza wiadomość</h2>
    <p>Coś nowego w szkole.</p>
  </article>
  <article>
    <h2>Druga wiadomość</h2>
    <p>Plan na weekend.</p>
  </article>
</main>`,
    steps: [
      'Powtórz strukturę `article` dla każdego wpisu.',
      'Wewnątrz umieść jego własny tytuł i tekst.',
      'Artykuł może zawierać też zdjęcia lub listy.',
    ],
    tip: 'Gdy dzielisz jeden temat na podrozdziały, zwykle bardziej pasuje `section`.',
    extra: '',
  },
};

export default lesson;
