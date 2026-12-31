import type { Lesson } from './types';
import lesson1 from './lessons/szkielet-strony/01-pierwszy-dokument-html';
import lesson2 from './lessons/szkielet-strony/02-glowne-obszary-strony';
import lesson3 from './lessons/szkielet-strony/03-nawigacja-w-naglowku';
import lesson4 from './lessons/szkielet-strony/04-artykul-w-czesci-glownej';
import lesson5 from './lessons/szkielet-strony/05-panel-boczny-i-stopka';
import lesson6 from './lessons/szkielet-strony/06-mini-projekt-szkielet-strony';
import lesson7 from './lessons/tekst-i-naglowki/07-tytul-i-akapit';
import lesson8 from './lessons/tekst-i-naglowki/08-podtytuly-i-sekcje';
import lesson9 from './lessons/tekst-i-naglowki/09-wyroznianie-slow';
import lesson10 from './lessons/tekst-i-naglowki/10-nowa-linia-i-nowy-akapit';
import lesson11 from './lessons/tekst-i-naglowki/11-hierarchia-naglowkow';
import lesson12 from './lessons/tekst-i-naglowki/12-mini-projekt-opis-hobby';
import lesson13 from './lessons/linki-obrazy-i-listy/13-pierwszy-link';
import lesson14 from './lessons/linki-obrazy-i-listy/14-menu-z-linkow';
import lesson15 from './lessons/linki-obrazy-i-listy/15-obraz-z-opisem-alternatywnym';
import lesson16 from './lessons/linki-obrazy-i-listy/16-lista-nieuporzadkowana';
import lesson17 from './lessons/linki-obrazy-i-listy/17-lista-numerowana';
import lesson18 from './lessons/linki-obrazy-i-listy/18-mini-projekt-karta-wycieczki';
import lesson19 from './lessons/semantyka-html/19-sekcje-tematyczne';
import lesson20 from './lessons/semantyka-html/20-samodzielne-artykuly';
import lesson21 from './lessons/semantyka-html/21-informacje-poboczne';
import lesson22 from './lessons/semantyka-html/22-kontener-div-i-klasa';
import lesson23 from './lessons/semantyka-html/23-span-fragment-tekstu';
import lesson24 from './lessons/semantyka-html/24-mini-projekt-semantyczny-blog';
import lesson25 from './lessons/formularze/25-pierwszy-formularz';
import lesson26 from './lessons/formularze/26-etykieta-dla-pola';
import lesson27 from './lessons/formularze/27-adres-e-mail';
import lesson28 from './lessons/formularze/28-wymagane-pole';
import lesson29 from './lessons/formularze/29-wiadomosc-wielowierszowa';
import lesson30 from './lessons/formularze/30-mini-projekt-formularz-kontaktowy';
import lesson31 from './lessons/pierwsze-style-css/31-pierwszy-kolor';
import lesson32 from './lessons/pierwsze-style-css/32-kolor-tla';
import lesson33 from './lessons/pierwsze-style-css/33-wielkosc-czcionki';
import lesson34 from './lessons/pierwsze-style-css/34-rodzina-czcionek';
import lesson35 from './lessons/pierwsze-style-css/35-odstepy-padding-i-margin';
import lesson36 from './lessons/pierwsze-style-css/36-klasy-i-zaokraglenia';
import lesson37 from './lessons/uklad-strony/37-flexbox-elementy-w-rzedzie';
import lesson38 from './lessons/uklad-strony/38-gap-odstep-miedzy-elementami';
import lesson39 from './lessons/uklad-strony/39-wyrownanie-w-flexboxie';
import lesson40 from './lessons/uklad-strony/40-grid-dwie-kolumny';
import lesson41 from './lessons/uklad-strony/41-odstepy-w-gridzie';
import lesson42 from './lessons/uklad-strony/42-szerokosc-i-wysrodkowanie';
import lesson43 from './lessons/responsywnosc-i-projekt/43-obraz-dopasowany-do-ekranu';
import lesson44 from './lessons/responsywnosc-i-projekt/44-efekt-po-najechaniu';
import lesson45 from './lessons/responsywnosc-i-projekt/45-model-pudelkowy';
import lesson46 from './lessons/responsywnosc-i-projekt/46-media-query-jedna-kolumna';
import lesson47 from './lessons/responsywnosc-i-projekt/47-menu-na-telefon';
import lesson48 from './lessons/responsywnosc-i-projekt/48-projekt-koncowy-wlasna-witryna';
import lesson49 from './lessons/javascript/49-pierwszy-console-log';
import lesson50 from './lessons/javascript/50-zapisz-tekst-w-zmiennej';
import lesson51 from './lessons/javascript/51-zmien-wartosc-zmiennej';
import lesson52 from './lessons/javascript/52-znajdz-pole-w-dokumencie';
import lesson53 from './lessons/javascript/53-odczytaj-tekst-z-pola';
import lesson54 from './lessons/javascript/54-zmien-tekst-na-stronie';
import lesson55 from './lessons/javascript/55-uruchom-kod-po-kliknieciu';
import lesson56 from './lessons/javascript/56-pokaz-wpisane-imie';
import lesson57 from './lessons/uklad-strony/57-flexbox-zawijanie-kart';
import lesson58 from './lessons/uklad-strony/58-flexbox-wyrownanie-jednego-elementu';
import lesson59 from './lessons/uklad-strony/59-flexbox-pole-ktore-zajmuje-wolne-miejsce';
import lesson60 from './lessons/uklad-strony/60-grid-osobne-odstepy-rzedow-i-kolumn';
import lesson61 from './lessons/uklad-strony/61-grid-karta-na-dwie-kolumny';
import lesson62 from './lessons/uklad-strony/62-grid-pierwszy-rzad-i-kolejne-rzedy';
import lesson63 from './lessons/uklad-strony/63-grid-galeria-dopasowana-do-szerokosci';
import lesson64 from './lessons/skroty-emmet/64-emmet-skroty-html';
import lesson65 from './lessons/skroty-emmet/65-emmet-skroty-css';
import lesson66 from './lessons/szkielet-strony/66-meta-informacje-o-stronie';
import lesson67 from './lessons/pierwsze-style-css/67-jedna-fiszka-trzy-pliki';
import lesson68 from './lessons/semantyka-html/68-napraw-semantyczny-html';
import lesson69 from './lessons/pierwsze-style-css/69-reset-css-zacznij-od-wspolnych-ustawien';
import lesson70 from './lessons/uklad-strony/70-grid-nazwane-obszary';
import lesson71 from './lessons/javascript/71-pierwsza-funkcja-parametr-i-wynik';
import lesson72 from './lessons/javascript/72-funkcja-uruchamiana-przez-zdarzenie';
import lesson73 from './lessons/javascript/73-zasieg-zmiennych-i-czytelne-nazwy';
import lesson74 from './lessons/javascript/74-formularz-odczytaj-dane-po-wyslaniu';
import lesson75 from './lessons/javascript/75-projekt-strona-zapisow-na-zajecia';
import lesson76 from './lessons/pierwsze-style-css/76-selektory-css-znacznik-klasa-i-id';

import { wireframeLessons } from './lessons/od-wireframe-do-strony/lekcje';
import lesson81 from './lessons/od-wireframe-do-strony/81-noc-muzeow';

export const wireframeHTMLLessonId = wireframeLessons[0].id;

export const chapters = [
  { name: 'Szkielet strony', short: 'Podstawy HTML', icon: '01' },
  { name: 'Tekst i nagłówki', short: 'Czytelna treść', icon: '02' },
  { name: 'Linki, obrazy i listy', short: 'Elementy strony', icon: '03' },
  { name: 'Semantyka HTML', short: 'Znaczenie elementów', icon: '04' },
  { name: 'Formularze', short: 'Dane od użytkownika', icon: '05' },
  { name: 'Pierwsze style CSS', short: 'Kolory i wygląd', icon: '06' },
  { name: 'Układ strony', short: 'Flexbox i Grid', icon: '07' },
  { name: 'Responsywność i projekt', short: 'Projekt HTML i CSS', icon: '08' },
  { name: 'JavaScript', short: 'Formularz i zmiany na stronie', icon: '09' },
  { name: 'Skróty Emmet', short: 'Szybsze pisanie kodu', icon: '10' },
  { name: 'Od wireframe do strony', short: 'Projekty HTML i CSS', icon: '11' },
];

// Identyfikatory są trwałe. Zapisane postępy i szkice odwołują się do nich.
export const lessons: Lesson[] = [
  lesson1,
  lesson2,
  lesson3,
  lesson4,
  lesson5,
  lesson6,
  lesson7,
  lesson8,
  lesson9,
  lesson10,
  lesson11,
  lesson12,
  lesson13,
  lesson14,
  lesson15,
  lesson16,
  lesson17,
  lesson18,
  lesson19,
  lesson20,
  lesson21,
  lesson22,
  lesson23,
  lesson24,
  lesson25,
  lesson26,
  lesson27,
  lesson28,
  lesson29,
  lesson30,
  lesson31,
  lesson32,
  lesson33,
  lesson34,
  lesson35,
  lesson36,
  lesson37,
  lesson38,
  lesson39,
  lesson40,
  lesson41,
  lesson42,
  lesson43,
  lesson44,
  lesson45,
  lesson46,
  lesson47,
  lesson48,
  lesson49,
  lesson50,
  lesson51,
  lesson52,
  lesson53,
  lesson54,
  lesson55,
  lesson56,
  lesson57,
  lesson58,
  lesson59,
  lesson60,
  lesson61,
  lesson62,
  lesson63,
  lesson64,
  lesson65,
  lesson66,
  lesson67,
  lesson68,
  lesson69,
  lesson70,
  lesson71,
  lesson72,
  lesson73,
  lesson74,
  lesson75,
  lesson76,
  ...wireframeLessons,
  lesson81,
];
export const courseOrder = lessons
  .map((task) => task.id)
  .sort((a, b) => lessons[a - 1].chapter - lessons[b - 1].chapter);
export const lessonPosition = (id: number) => courseOrder.indexOf(id) + 1;

export const autoFitLessonId = lesson63.id;
export const cssResetLessonId = lesson69.id;
export const cssSelectorsLessonId = lesson76.id;
export const emmetCSSLessonId = lesson65.id;
export const emmetHTMLLessonId = lesson64.id;
export const eventFunctionLessonId = lesson72.id;
export const firstFunctionLessonId = lesson71.id;
export const flashcardLessonId = lesson67.id;
export const namedGridLessonId = lesson70.id;
export const repairSemanticsId = lesson68.id;
export const scopeLessonId = lesson73.id;
export const splitGapLessonId = lesson60.id;
export const submitLessonId = lesson74.id;
export const wrapLessonId = lesson57.id;

export { GALLERY } from './lessons/examples';
export { GALLERY_HTML } from './lessons/examples';
export { IMG } from './lessons/examples';
export { escapeHTML } from './lessons/examples';
export { lessonResetCSS } from './lessons/pierwsze-style-css/69-reset-css-zacznij-od-wspolnych-ustawien';
export { resetBody } from './lessons/pierwsze-style-css/69-reset-css-zacznij-od-wspolnych-ustawien';
export { selectorExamples } from './lessons/pierwsze-style-css/76-selektory-css-znacznik-klasa-i-id';
export { selectorLessonHTML } from './lessons/pierwsze-style-css/76-selektory-css-znacznik-klasa-i-id';
