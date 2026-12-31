import type { Lesson } from '../../types';
import { C } from '../checks';
import wireframe from './noc-muzeow-wireframe.html?raw';

function cards(doc: Document) {
  return [...doc.querySelectorAll('main article')];
}

function cardGrid(doc: Document) {
  const elements = cards(doc);
  const parent = elements[0]?.parentElement;
  if (elements.length !== 5 || !parent || elements.some(card => card.parentElement !== parent)) return null;
  const display = doc.defaultView.getComputedStyle(parent).display;
  return display === 'grid' || display === 'inline-grid' ? parent : null;
}

function columns(doc: Document) {
  const grid = cardGrid(doc);
  if (!grid) return 0;
  return doc.defaultView.getComputedStyle(grid).gridTemplateColumns
    .replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).filter(track => track.endsWith('px')).length;
}

function desktopCards(doc: Document) {
  if (columns(doc) !== 3) return false;
  const [big, topLeft, topRight, bottomLeft, bottomRight] = cards(doc).map(card => card.getBoundingClientRect());
  const near = (a: number, b: number) => Math.abs(a - b) <= 3;
  return big.width > 0 && topLeft.height > 0 &&
    near(big.top, topLeft.top) && near(topLeft.top, topRight.top) &&
    near(big.bottom, bottomLeft.bottom) && near(bottomLeft.top, bottomRight.top) &&
    big.right <= topLeft.left + 1 && topLeft.right <= topRight.left + 1 &&
    topLeft.bottom <= bottomLeft.top + 1 && near(topLeft.left, bottomLeft.left) &&
    near(topRight.left, bottomRight.left);
}

function hasFlexNavigation(doc: Document) {
  return [...doc.querySelectorAll('header, header nav, header nav ul, header > div')].some(element =>
    ['flex', 'inline-flex'].includes(doc.defaultView.getComputedStyle(element).display),
  );
}

function labeledFields(doc: Document) {
  const form = doc.querySelector('main form');
  if (!form) return false;
  const name = form.querySelector<HTMLInputElement>('input[type="text"], input:not([type])');
  const email = form.querySelector<HTMLInputElement>('input[type="email"]');
  return [name, email].every(input => input?.labels && [...input.labels].some(label => label.textContent.trim()));
}

const lesson: Lesson = {
  id: 81,
  chapter: 10,
  title: 'Projekt samodzielny: Noc Muzeów',
  mode: 'both',
  widePreview: true,
  wireframe,
  hasSolution: false,
  goal: 'Odtwórz makietę „Noc Muzeów” w semantycznym HTML i CSS. Zbuduj nagłówek z menu, pięć kart wydarzeń, tabelę programu, formularz zapisu i stopkę. Użyj Gridu w kartach i Flexboxa w nagłówku lub menu. Na komputerze duża karta zajmuje dwa wiersze, a cztery pozostałe tworzą siatkę 2 × 2. Przy 768 px siatka ma dwie kolumny, a przy 390 px jedną. Zastosuj media queries, zmienne CSS, odstępy i maksymalną szerokość strony ok. 1100 px.',
  info: 'To samodzielne ćwiczenie bez wzorcowego kodu HTML i CSS. Możesz wracać do makiety w zakładce Teoria oraz korzystać z podpowiedzi. Formularz ma tylko poprawnie wyglądać i mieć etykiety — nie trzeba wysyłać danych ani pisać JavaScriptu. Automatyczne sprawdzanie ocenia wybrane warunki; resztę porównaj z makietą.',
  starterHTML: '',
  starterCSS: '',
  answerHTML: '',
  answerCSS: '',
  checkWidths: [390, 768, 1100],
  checks: [
    C.custom('Nagłówek, jeden main i stopka na poziomie strony', d =>
      !!d.querySelector('body > header') && d.querySelectorAll('main').length === 1 &&
      !!d.querySelector('body > main') && !!d.querySelector('body > footer')),
    C.inside('nav', 'header', 'Menu w nagłówku'),
    C.many('header nav a[href]', 3, 'Co najmniej trzy linki w menu'),
    C.custom('Jeden główny nagłówek h1', d =>
      d.querySelectorAll('h1').length === 1 && !!d.querySelector('main h1')),
    C.custom('Pięć wydarzeń jako article z własnym tytułem', d =>
      cards(d).length === 5 && cards(d).every(card => card.querySelector('h2, h3'))),
    C.custom('Każda karta ma obraz z opisem alt', d =>
      cards(d).length === 5 && cards(d).every(card => card.querySelector('img[alt]:not([alt=""])'))),
    C.exists('main table', 'Program jest tabelą HTML'),
    C.many('main table th', 3, 'Tabela ma nagłówki kolumn'),
    C.many('main table tbody tr', 3, 'Tabela ma co najmniej trzy wiersze wydarzeń'),
    C.custom('Pola imienia i e-maila mają etykiety', labeledFields),
    C.exists('main form button:not([type]), main form button[type="submit"], main form input[type="submit"]', 'Formularz ma przycisk wysłania'),
    C.custom('Nagłówek lub menu wykorzystuje Flexbox', (_d, views) => hasFlexNavigation(views[1100])),
    C.custom('Komputer: trzy kolumny i duża karta na dwa wiersze', (_d, views) => desktopCards(views[1100])),
    C.custom('Tablet: dwie kolumny Grid', (_d, views) => columns(views[768]) === 2),
    C.custom('Telefon: jedna kolumna Grid', (_d, views) => columns(views[390]) === 1),
    C.cssMedia('Arkusz zawiera media query'),
  ],
  hints: [
    'Najpierw zaplanuj strukturę dokumentu bez CSS. Zwróć uwagę, które elementy mają własną treść i nagłówek.',
    'Pomyśl, jak sprawić, żeby jedna karta zajęła dwa miejsca w pionie, bez ustawiania jej pozycji na sztywno.',
    'Węższy ekran wymaga zmiany liczby kolumn i przywrócenia naturalnej wysokości wyróżnionej karty.',
    'Połącz pola formularza z etykietami. Z tabeli korzystaj do prezentacji danych, a nie do rozmieszczania całej strony.',
  ],
  theory: {
    what: 'Wykonaj od podstaw fikcyjną stronę „Noc Muzeów” (15 maja 2027). Makieta przedstawia ten sam dokument w dwóch rozmiarach. Zacznij od surowego widoku i samodzielnie wybierz znaczniki. W razie potrzeby odsłoń podział na bloki lub znaczniki HTML.',
    example: '',
    steps: [
      'Rozplanuj nagłówek, część główną i stopkę. Ustal hierarchię nagłówków i dodaj nawigację do odpowiednich fragmentów strony.',
      'Utwórz pięć kart wydarzeń z obrazami, tytułami i godzinami. Możesz wykorzystać dostępny w kursie obraz krajobraz.svg jako tymczasowy obraz lub własne grafiki. Duża karta ma dodatkowy opis i link.',
      'Dodaj tabelę programu wieczoru oraz formularz zapisu z polem imienia i nazwiska, e-mailem i przyciskiem.',
      'Zaprojektuj szeroki układ: nagłówek i stopka z elementami obok siebie, asymetryczna siatka kart, program i formularz obok siebie.',
      'Dopasuj układ do tabletu (dwie kolumny kart) i telefonu (jedna kolumna, program przed formularzem). Sprawdź czytelność, marginesy, obrazy, odstępy i brak poziomego przewijania całej strony.',
    ],
    tip: 'Kolory i typografia są dowolne. Zastosuj własną spójną paletę, maksymalną szerokość treści, Grid i Flexbox. Nie używaj JavaScriptu ani frameworków CSS.',
    extra: 'Makieta pokazuje fikcyjne wydarzenia tylko na potrzeby ćwiczenia. Porównaj swój podgląd z jej wersją komputerową i telefoniczną; automat sprawdza strukturę i najważniejsze wymagania dotyczące układu, nie ocenia estetyki.',
  },
};

export default lesson;
