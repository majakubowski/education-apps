import type { Lesson } from '../../types';
import { C } from '../checks';

const lesson: Lesson = {
  id: 66,
  chapter: 0,
  title: 'Meta — informacje o stronie',
  goal: 'W sekcji `<head>` dodaj znaczniki `meta` dla kodowania UTF-8, widoku mobilnego i krótkiego opisu strony.',
  info: 'Znacznik `<meta>` przekazuje przeglądarce i innym programom informacje o stronie. Nie wyświetla zwykłej treści. Najczęściej używane ustawienia dodajemy w `<head>`, blisko początku dokumentu.',
  starterHTML: `<!DOCTYPE html>
<html lang="pl">
<head>
  <title>Moja strona</title>
  <!-- Tutaj dodaj znaczniki meta -->
</head>
<body>
  <h1>Witaj!</h1>
  <p>To jest moja strona.</p>
</body>
</html>`,
  answerHTML: `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Moja pierwsza strona internetowa.">
  <title>Moja strona</title>
</head>
<body>
  <h1>Witaj!</h1>
  <p>To jest moja strona.</p>
</body>
</html>`,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.attr('head meta[charset]:not([data-course-preview])', 'charset', 'UTF-8', 'Kodowanie ustawione na UTF-8'),
    C.attr(
      'head meta:not([data-course-preview])[name="viewport"]',
      'content',
      'width=device-width, initial-scale=1.0',
      'Strona dopasowuje się do szerokości ekranu',
    ),
    C.attr('head meta:not([data-course-preview])[name="description"]', 'content', undefined, 'Strona ma krótki opis'),
  ],
  hints: [
    'Wewnątrz `<head>` dodaj `<meta charset="UTF-8">`.',
    'Dodaj `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.',
    'Dodaj opis strony przez `name="description"` i własny tekst w `content`.',
  ],
  mode: 'html',
  theory: {
    what: 'Znacznik `<meta>` opisuje stronę za pomocą ustawień i krótkich informacji. Wpisujemy go w `<head>`, bo nie jest treścią, którą czytelnik ma zobaczyć na stronie. Skrót Emmet `!` tworzy podstawowy szkielet HTML; część edytorów dodaje do niego te znaczniki automatycznie.',
    example: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Opis strony w jednym zdaniu.">
  <title>Moja strona</title>
</head>`,
    steps: [
      '`charset="UTF-8"` pozwala poprawnie wyświetlać polskie znaki, takie jak ą, ę i ł.',
      '`viewport` mówi przeglądarce w telefonie, żeby dopasowała szerokość strony do szerokości ekranu. `initial-scale=1.0` oznacza początkowe powiększenie 100%.',
      '`description` to krótki opis, który wyszukiwarki mogą wykorzystać jako podpowiedź w wynikach wyszukiwania.',
      '`<meta>` jest pustym znacznikiem — nie ma osobnego tagu zamykającego. Atrybuty `name` i `content` mówią, jakiego rodzaju informację podajemy i jaka jest jej wartość.',
    ],
    tip: 'Zapisuj `charset` blisko początku `<head>`. W HTML5 poprawny jest zapis `<meta charset="UTF-8">` — ukośnik przed `>` nie jest potrzebny.',
    extra:
      'Inne informacje, np. ikona karty (`<link rel="icon" href="favicon.ico">`) albo podłączenie CSS, również umieszczamy zwykle w `<head>`. Tytuł karty zapisujemy osobnym znacznikiem `<title>`, a nie w `meta`.',
  },
};

export default lesson;
