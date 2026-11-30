import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 13,
  chapter: 2,
  title: 'Pierwszy link',
  goal: 'Dodaj odnośnik `<a>` z tekstem „Wikipedia”, prowadzący do `https://pl.wikipedia.org`.',
  info: 'Odnośnik potrzebuje `href`, aby wiedzieć, dokąd kieruje. W podglądzie linki są tylko elementem ćwiczenia — nie musisz ich otwierać.',
  starterHTML: '<p>Sprawdź tę stronę:</p>',
  answerHTML: '<p>Sprawdź tę stronę: <a href="https://pl.wikipedia.org">Wikipedia</a></p>',
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.text('a', 'Wikipedia', 'Tekst linku Wikipedia'),
    C.attr('a', 'href', 'https://pl.wikipedia.org', 'Prawidłowy adres w href'),
  ],
  hints: ['Użyj `<a href="https://pl.wikipedia.org">Wikipedia</a>`.'],
  mode: 'html',
  theory: {
    what: 'Link, czyli odnośnik, tworzymy za pomocą elementu `a`. Skrót pochodzi od „anchor”. Użytkownik widzi tekst między tagami, a przeglądarka odczytuje miejsce docelowe z atrybutu `href`. Atrybut zapisujemy w tagu otwierającym w postaci `nazwa="wartość"`.',
    example: `<a href="https://pl.wikipedia.org">Wikipedia</a>

<a href="#kontakt">Do sekcji</a>
<a href="o-mnie.html">Inny plik</a>
<a href="mailto:ola@example.com">Wyślij e-mail</a>

<section id="kontakt">Kontakt</section>`,
    steps: [
      '`https://...` oznacza pełny adres zewnętrznej witryny.',
      '`#kontakt` prowadzi do elementu o `id="kontakt"` w tej samej stronie.',
      '`o-mnie.html` prowadzi do innego pliku; `mailto:` rozpoczyna pisanie e-maila.',
    ],
    tip: 'Uważaj na dwukropek w `https:` i `mailto:` oraz na `=` i cudzysłowy w `href="..."`. W podglądzie przejścia są wyłączone, żeby nie opuścić ćwiczenia.',
    extra:
      'Adres może też prowadzić do podstrony w katalogu, np. `href="lekcje/temat.html"` albo do sekcji na innej stronie: `href="o-mnie.html#kontakt"`.',
  },
};

export default lesson;
