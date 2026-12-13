import type { Lesson, Theory } from '../../types';
import pageHTML from './technologie-2026.html?raw';
import basicCSS from './etap-1.css?raw';
import cardsCSS from './etap-2.css?raw';
import finalCSS from './etap-3.css?raw';

function demonstration(id: number, title: string, theory: Theory, css = ''): Lesson {
  return {
    id,
    chapter: 10,
    title,
    mode: css ? 'css' : 'html',
    livePreview: true,
    widePreview: true,
    goal: '',
    info: '',
    starterHTML: pageHTML,
    answerHTML: pageHTML,
    starterCSS: css,
    answerCSS: css,
    hints: [],
    checks: [],
    theory,
  };
}

export const wireframeLessons = [
  demonstration(77, 'Wireframe i semantyczny HTML', {
    what: 'Wireframe „Technologie 2026” pokazuje obszary strony i ich zawartość. Obejrzyj surową makietę, potem włącz obrysy bloków i sprawdź, jakie znaczniki HTML im odpowiadają.',
    example: pageHTML.trim(),
    steps: [
      'Rozpoznaj trzy główne obszary. W `<header>` umieść nazwę strony i menu, w `<main>` powitanie, aktualności i panel boczny, a w `<footer>` prawa autorskie i kontakt.',
      'Zapisz menu jako `<nav>` z listą `<ul>`. Każda pozycja `<li>` zawiera link `<a>`.',
      'W sekcji powitalnej użyj `<h1>`, akapitu `<p>` i linku `<a href="#news">`. Atrybut `href` wskazuje element z `id="news"`.',
      'W sekcji aktualności umieść osobny `<article>` na każdą wiadomość. Aktualności mają nagłówek `<h2>`, a tytuły wiadomości to `<h3>`.',
      'W `<aside>` zagnieźdź nawigację „Na skróty” i sekcję „Ciekawostka”. W stopce użyj `<small>` do zapisu praw autorskich i `<address>` do kontaktu.',
    ],
    tip: 'Przejdź do podglądu i prześledź kolejność elementów. Przeglądarka korzysta z domyślnych stylów, więc aktualności i panel boczny pojawią się jeden pod drugim.',
    extra: 'Atrybuty `class` przygotowują elementy do stylowania. „O nas”, „Galeria” i pozostałe linki do osobnych podstron pokazują przykładowe adresy.',
  }),
  demonstration(78, 'CSS 1. Układ, kolory i odstępy', {
    what: 'Mamy już dokument HTML. Teraz ustawimy kolory, ułożymy menu w rzędzie i postawimy aktualności obok panelu bocznego. Przełączaj „Ze zmianami kroku” i „Bez zmian z tego kroku”, żeby zobaczyć, za co odpowiada dany fragment arkusza.',
    example: '',
    steps: [],
    tip: 'Po obejrzeniu kroku otwórz edytor i zmień jedną wartość, np. odstęp w `gap: 16px`. W podglądzie zobaczysz, które elementy się rozsunęły.',
    extra: '',
  }, basicCSS),
  demonstration(79, 'CSS 2. Typografia, karty i interakcje', {
    what: 'Strona ma już układ z makiety. Teraz dopracujemy rozmiary tekstu, dodamy obramowania kart i sprawimy, że linki będą reagować na mysz i klawiaturę. Zobaczysz też, jak nadać nazwy miejscom w siatce.',
    example: '',
    steps: [],
    tip: 'W podglądzie kliknij puste miejsce, potem naciskaj Tab. Obserwuj, gdzie pojawia się obrys linku. To wskazówka, który link otworzy się po naciśnięciu Enter.',
    extra: '',
  }, cardsCSS),
  demonstration(80, 'CSS 3. Gradienty, płynne rozmiary i detale', {
    what: 'Na koniec ustawimy przejścia między kolorami, dopasujemy wielkość tytułu do szerokości ekranu i dodamy drobne ozdoby. Suwak pozwala zobaczyć tę samą stronę przy różnych szerokościach.',
    example: '',
    steps: [],
    tip: 'Przy porównywaniu rozmiaru tytułu zmieniaj szerokość jednym suwakiem. Zobacz, w którym wariancie wielkość liter zmienia się razem z szerokością. Żeby wypróbować zawijanie menu, wydłuż etykietę w HTML i dodaj w edytorze CSS `.nav a { max-width: 150px; }`. Porównaj ustawienia `text-wrap: balance` i `text-wrap: wrap`.',
    extra: '',
  }, finalCSS),
];
