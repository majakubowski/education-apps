import type { Lesson } from '../../types';
import { C } from '../checks';

const selectorLessonHTML = `<h2>Klub szkolny</h2>
<p>Akapit poza kartą</p>
<p class="karta">Akapit z klasą karta</p>

<section class="karta">
  <h2>Nagłówek w karcie</h2>
  <p>Bezpośrednio w karcie</p>
  <div>
    <p>Głębiej w karcie</p>
  </div>
</section>

<div id="kontakt">Kontakt</div>`;

const selectorExamples = [
  ['p', 'Wybiera wszystkie akapity, niezależnie od ich klas i położenia.'],
  ['.karta', 'Wybiera każdy element z klasą karta. W przykładzie pasują akapit i sekcja.'],
  ['#kontakt', 'Wybiera element z id="kontakt". Identyfikator powinien być unikalny w dokumencie.'],
  [
    'p.karta',
    'Bez spacji oba warunki dotyczą tego samego elementu. Pasuje tylko akapit, który sam ma klasę karta.',
  ],
  [
    '.karta p',
    'Spacja oznacza dowolne zagnieżdżenie. Pasują dwa akapity w sekcji, w tym ten wewnątrz div.',
  ],
  [
    '.karta > p',
    'Znak > wymaga bezpośredniego dziecka. Pasuje akapit umieszczony prosto w sekcji.',
  ],
  [
    'h2, p',
    'Przecinek tworzy listę selektorów. Wystarczy pasować do jednego z nich, więc zaznaczone są nagłówki i akapity.',
  ],
];

const selectorStyles = [
  ['p', 'font-size', '18px', '18 px dla wszystkich akapitów'],
  [
    '.karta',
    'background-color',
    '#e0e7ff',
    'Tło dla obu elementów z klasą karta',
    'rgb(224, 231, 255)',
  ],
  [
    '#kontakt',
    'border',
    '2px solid #2563eb',
    'Niebieska ramka tylko dla kontaktu',
    '2px solid rgb(37, 99, 235)',
  ],
  ['p.karta', 'border-radius', '12px', 'Zaokrąglenie tylko akapitu z klasą karta'],
  [
    '.karta p',
    'color',
    '#166534',
    'Zielony tekst we wszystkich akapitach wewnątrz karty',
    'rgb(22, 101, 52)',
  ],
  [
    '.karta > p',
    'border-left',
    '4px solid #d97706',
    'Pomarańczowa ramka tylko dla akapitu bezpośrednio w karcie',
    '4px solid rgb(217, 119, 6)',
  ],
  ['h2, p', 'margin-bottom', '12px', 'Odstęp pod wszystkimi nagłówkami h2 i akapitami'],
];

const selectorAnswer = selectorStyles
  .map(([selector, property, value]) => `${selector} {\n  ${property}: ${value};\n}`)
  .join('\n\n');

export { selectorLessonHTML, selectorExamples };

const lesson: Lesson = {
  id: 76,
  chapter: 5,
  title: 'Selektory CSS — znacznik, klasa i id',
  goal: 'Użyj selektorów pokazanych w teorii. Ustaw akapitom `font-size: 18px`, kartom `background-color: #e0e7ff`, a kontaktowi `border: 2px solid #2563eb`. Zaokrąglij tylko akapit z klasą karta przez `border-radius: 12px`. Akapitom wewnątrz karty nadaj `color: #166534`, a tylko bezpośredniemu dziecku dodaj `border-left: 4px solid #d97706`. Jedną regułą z przecinkiem ustaw `margin-bottom: 12px` dla `h2` i `p`.',
  info: 'Sprawdź, które elementy dostają dany styl. W HTML jest zarówno akapit z klasą karta, jak i sekcja z tą samą klasą, która zawiera inne akapity.',
  starterHTML: selectorLessonHTML,
  answerHTML: selectorLessonHTML,
  starterCSS: `/* Znacznik, klasa i identyfikator */

/* Zapis bez spacji, ze spacją i ze znakiem > */

/* Lista selektorów oddzielona przecinkiem */`,
  answerCSS: selectorAnswer,
  checks: [
    ...selectorStyles.map(([selector, property, value, label, computed = value]) =>
      C.custom(
        label,
        (d) =>
          !!d.body.querySelector(selector) &&
          [...d.body.querySelectorAll('*')].every(
            (element) =>
              (d.defaultView.getComputedStyle(element).getPropertyValue(property) === computed) ===
              element.matches(selector),
          ),
      ),
    ),
    C.cssRule(
      /(?:^|[\n}])\s*(?:h2,\s*p|p,\s*h2)\s*\{[^}]*\bmargin-bottom:\s*12px\b/i,
      'Nagłówki i akapity są w jednej regule z przecinkiem',
    ),
  ],
  hints: [
    'Zacznij od reguł p, .karta i #kontakt. Przed nazwą znacznika nie ma znaku, przed klasą jest kropka, a przed id jest #.',
    'Użyj p.karta dla akapitu z klasą, .karta p dla wszystkich akapitów wewnątrz karty oraz .karta > p dla bezpośredniego dziecka.',
    'Zapisz h2, p { margin-bottom: 12px; }. Przecinek pozwala użyć jednej reguły dla obu selektorów.',
  ],
  mode: 'css',
  theory: {
    what: 'Selektor to część reguły CSS przed klamrą. Określa, które elementy dostaną styl. Możesz wskazać element po nazwie znacznika, klasie lub identyfikatorze, a także połączyć kilka warunków.',
    example: `p { font-size: 18px; }
.karta { background-color: #e0e7ff; }
#kontakt { border: 2px solid #2563eb; }`,
    steps: [
      '`p` wybiera akapity po znaczniku, `.karta` wybiera elementy z klasą `karta`, a `#kontakt` wybiera element z `id="kontakt"`.',
      'Bez spacji w `p.karta` oba warunki dotyczą jednego elementu. Możesz też zapisać `.karta.wyrozniona`, aby wybrać element, który ma obie klasy.',
      'Spacja w `.karta p` oznacza, że akapit jest gdzieś wewnątrz karty. Znak > w `.karta > p` wybiera tylko akapity bezpośrednio w karcie.',
      '`h2, p` to lista dwóch selektorów. Wspólną deklarację dostają wszystkie elementy, które pasują do któregokolwiek z nich.',
    ],
    tip: 'Porównaj `p.karta` i `.karta p` w podglądzie. Pierwszy zapis pyta o klasę samego akapitu, a drugi o jego położenie w HTML.',
    extra:
      'Te same zapisy wykorzystasz później w JavaScript. Na przykład `document.querySelector("#kontakt")` znajdzie pierwszy element pasujący do tego selektora.',
  },
};

export default lesson;
