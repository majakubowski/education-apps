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
    what: 'Wireframe „Technologie 2026” pokazuje obszary strony i ich zawartość. Przełącz widok z komputera na telefon. Sprawdź, gdzie trafia panel boczny. Włącz „Bloki i znaczniki HTML” i porównaj kolejność elementów w obu układach.',
    example: pageHTML.trim(),
    steps: [
      'Rozpoznaj trzy główne obszary. W `<header>` umieść nazwę strony i menu, w `<main>` powitanie, aktualności i panel boczny, a w `<footer>` prawa autorskie i kontakt.',
      'Oznacz bieżącą stronę atrybutem `aria-current="page"` na jej linku. Zapisz menu jako `<nav>` z listą `<ul>`. Każda pozycja `<li>` zawiera link `<a>`.',
      'W sekcji powitalnej użyj `<h1>`, akapitu `<p>` i linku `<a href="#news">`. Atrybut `href` wskazuje element z `id="news"`.',
      'W sekcji aktualności umieść osobny `<article>` na każdą wiadomość. Aktualności mają nagłówek `<h2>`, a tytuły wiadomości to `<h3>`.',
      'W `<aside>` zagnieźdź nawigację „Na skróty” i sekcję „Ciekawostka”. W stopce użyj `<small>` do zapisu praw autorskich i `<address>` do kontaktu.',
    ],
    questions: [
      [
        'Dlaczego nazwa witryny jest linkiem ze znacznikami `<span>`? Kiedy użyć `<h1>` lub `<p>`?',
        'Kliknięcie nazwy prowadzi do powitania. Dwa elementy `<span>` pozwalają osobno stylować podpis i nazwę w jednym linku. `<p>` oznacza akapit tekstu. Tu obie linie tworzą jeden znak marki. Gdyby nazwa była głównym tytułem treści, mogłaby być w `<h1>`. W tej makiecie tę rolę pełni powitanie. Tytuł karty przeglądarki określa osobny element `<title>`.',
      ],
      [
        'Czy na stronie może być kilka elementów `<header>`?',
        'Tak. Pierwszy wprowadza całą stronę, a dwa kolejne grupują kategorię i tytuł każdego artykułu. W CSS `header` wybierze wszystkie trzy. Selektor `body > header` wybierze wyłącznie bezpośrednie dziecko `<body>`. Poziom tytułu określają znaczniki od `<h1>` do `<h6>`.',
      ],
      [
        'Po co dwa elementy `<nav>` i atrybuty `aria-label` oraz `aria-labelledby`?',
        'Menu główne i skróty to dwa odrębne zestawy odnośników. Czytnik ekranu pozwala przeskakiwać między obszarami nawigacji. Atrybut `aria-label="Menu główne"` podaje nazwę pierwszego wprost. Drugi ma już widoczny tytuł, więc `aria-labelledby="shortcuts-heading"` wskazuje jego `id`. Zmiana tekstu nagłówka zmienia też nazwę nawigacji. Przy linkach „Czytaj więcej” dodaliśmy do dostępnej nazwy tytuł artykułu, aby rozróżnić je na liście linków.',
      ],
      [
        'Co oznacza `aria-current="page"`?',
        'Atrybut informuje technologie asystujące, która pozycja w zestawie jest bieżąca. Czytnik ekranu może ogłosić „Strona główna, bieżąca strona”. W tym menu oznaczamy tak tylko jeden link. Na podstronie „O nas” przenieś atrybut do jej linku. Do oznaczenia aktualnej sekcji w obrębie dokumentu służy `aria-current="location"`. Przeglądarka sama nie przenosi atrybutu po kliknięciu ani przewinięciu. Wygląd ustalimy w CSS w lekcji 79.',
      ],
      [
        'Dlaczego „Dowiedz się więcej” to `<a>`, choć wygląda jak przycisk?',
        'Link z `href="#news"` przenosi do elementu z `id="news"`. Przycisk `<button>` wywołuje czynność, np. rozwija opis lub wysyła formularz. Klasa `.button` nadaje kilku linkom podobny wygląd i zachowuje ich funkcję nawigacyjną.',
      ],
      [
        'Dlaczego każda wiadomość to `<article>` z `<h3>`?',
        'Wiadomość z własnym tytułem i linkiem ma sens także po przeniesieniu na inną stronę. `<article>` przekazuje tę samodzielność. Zwykły `<div>` tylko grupuje elementy. Sekcja „Aktualności” ma tytuł `<h2>`, więc tytuły jej wiadomości są o poziom niżej. Zobacz, że druga karta zachowuje tę hierarchię nawet bez opisu.',
      ],
      [
        'Dlaczego panel to `<aside>`, a ciekawostka to `<section>`?',
        'Po usunięciu skrótów i ciekawostki wiadomości nadal są zrozumiałe. Panel uzupełnia główną treść, dlatego używamy `<aside>`. Ciekawostka tworzy w nim osobną część tematyczną z nagłówkiem. Na telefonie panel może znaleźć się pod wiadomościami i nadal pełnić tę samą funkcję.',
      ],
      [
        'Dlaczego kolumny nie potrzebują dodatkowego `<div>`?',
        'Powitanie, aktualności i panel są bezpośrednimi dziećmi `<main>`, więc Grid może rozmieścić całą trójkę. W stopce `<div>` przydaje się do innego zadania. Grupuje podpis i kontakt, żeby w lekcji 80 można było ustawić między nimi mniejszy odstęp niż pod etykietą stopki.',
      ],
      [
        'Czy w stopce można użyć `<h2>`, `<h3>` albo `<p>`?',
        'Tak. „Stopka strony” jest tu krótką etykietą z makiety, więc zapisaliśmy ją jako `<p>`. Sam element `<footer>` już określa rolę obszaru. Gdyby stopka miała osobne działy „Pomoc” i „Kontakt”, mogłyby mieć tytuły `<h2>`, a ich poddziały `<h3>`. Wielkość liter ustawisz w CSS.',
      ],
      [
        'Dlaczego prawa autorskie są w `<small>`?',
        '`<small>` oznacza dopisek, np. informację prawną. Może zawierać link do polityki prywatności. Nie potrzebujemy dodatkowego akapitu wokół tak krótkiego podpisu. W lekcji 80 `font-size: inherit` wyrówna jego rozmiar z resztą stopki. `<address>` obok zawiera kontakt do autora lub właściciela witryny.',
      ],
    ],
    tip: 'Przejdź do podglądu i prześledź kolejność elementów. Przeglądarka korzysta z domyślnych stylów, więc aktualności i panel boczny pojawią się jeden pod drugim.',
    extra: 'W CSS wybierzemy `main`, `aside` i `footer` po nazwach znaczników. Klasa `.button` połączy linki o wspólnym wyglądzie. „O nas”, „Galeria” i pozostałe linki do osobnych podstron pokazują przykładowe adresy.',
  }),
  demonstration(78, 'CSS 1. Układ, kolory i odstępy', {
    what: 'Mamy już dokument HTML. Teraz ustawimy kolory, ułożymy menu w rzędzie i postawimy aktualności obok panelu bocznego. Przełączaj „Ze zmianami kroku” i „Bez zmian z tego kroku”, żeby zobaczyć, za co odpowiada dany fragment arkusza.',
    example: '',
    steps: [],
    questions: [
      [
        'Czym różnią się `height: 100vh`, `min-height: 100vh` i `min-height: 100dvh`?',
        'Przy wysokości okna 800 px i treści na 1200 px stałe `height: 100vh` może pozostawić pudełko body wysokie na 800 px. Treść może wystawać i strona nadal może się przewijać. `min-height` wyznacza dolną granicę, więc pudełko może urosnąć wraz z treścią. Na telefonie `vh` odnosi się do dużego widoku z ukrytymi paskami przeglądarki. `dvh` dopasowuje się do widocznego obszaru, gdy paski pojawiają się lub znikają. Przy krótkim tekście środkowy wiersz `1fr` wypełnia wolne miejsce i przesuwa stopkę w dół.',
      ],
      [
        'Po co `box-sizing: border-box`?',
        'Ustaw szerokość karty na 300 px, padding na 20 px i ramkę na 2 px. Przy domyślnym `content-box` karta zajmie 344 px. Przy `border-box` zmieści się w 300 px, z czego 256 px zostanie na treść. Margines pozostaje na zewnątrz w obu wariantach.',
      ],
      [
        'Jak działa `line-height: 1.6`?',
        'Liczba bez jednostki mnoży rozmiar pisma. Przy 16 px wysokość wiersza wyniesie 25,6 px. Dziecko z tekstem 20 px odziedziczy mnożnik i uzyska wiersz 32 px. Zmień wartość na 1.2 i porównaj czytelność kilku linii opisu na wąskim ekranie.',
      ],
      [
        'Co zmieniają `text-decoration` i `text-transform`?',
        '`text-decoration: underline` podkreśla tekst. W linkach z tłem używamy `none`, bo kształt i kolor wskazują możliwość kliknięcia. W zwykłym akapicie warto zachować podkreślenie linku. `text-transform: uppercase` wyświetla „Aktualności” jako „AKTUALNOŚCI”. Sprawdź w HTML, że zapis tekstu pozostał bez zmian.',
      ],
      [
        'Jak czytać skróty `padding` i `margin`?',
        '`padding` tworzy miejsce wewnątrz ramki, a `margin` na zewnątrz. Oba skróty mają tę samą kolejność. `16px` ustawia wszystkie boki. `8px 12px` daje 8 px u góry i dołu oraz 12 px po bokach. `28px 24px 40px` daje 28 px u góry, 24 px po obu bokach i 40 px na dole. Cztery wartości czytaj zgodnie z ruchem wskazówek zegara od góry. Wypróbuj `padding: 4px 8px 16px 32px` w karcie.',
      ],
      [
        'Jak działa zagnieżdżanie reguł CSS?',
        'Reguła `ul` wewnątrz `header nav` działa jak `header nav ul`. Dzięki temu lista skrótów w panelu zachowuje własny wygląd. Znak `&` wskazuje element wybrany przez regułę nadrzędną. W lekcji 79 zobaczysz, że `&:hover` wewnątrz `.button` oznacza `.button:hover`.',
      ],
    ],
    tip: 'Po obejrzeniu kroku otwórz edytor i zmień jedną wartość, np. odstęp w `gap: 16px`. W podglądzie zobaczysz, które elementy się rozsunęły.',
    extra: '',
  }, basicCSS),
  demonstration(79, 'CSS 2. Typografia, karty i interakcje', {
    what: 'Strona ma już układ z makiety. Teraz dopracujemy rozmiary tekstu, dodamy obramowania kart i sprawimy, że linki będą reagować na mysz i klawiaturę. Zobaczysz też, jak nadać nazwy miejscom w siatce.',
    example: '',
    steps: [],
    questions: [
      [
        'Po co ograniczać szerokość `main`?',
        'Na szerokim monitorze długie wiersze utrudniają odnalezienie początku następnej linii. `width: 100%` wykorzystuje dostępne miejsce, a `max-width: 1200px` zatrzymuje rozciąganie siatki. Przy 1280 px zostaje 80 px. `margin: 0 auto` rozdzieli je po 40 px na stronę. Ustaw suwak na 1280 px, a potem na 800 px i porównaj marginesy.',
      ],
      [
        'Jak CSS rozpoznaje bieżącą stronę?',
        'W regule linku `&[aria-current="page"]` wybiera odnośnik oznaczony w HTML jako bieżący. `&:hover` działa, gdy nad linkiem jest wskaźnik, a `&:focus-visible` pokazuje obrys np. przy nawigacji klawiszem Tab. W edytorze przenieś całe `<li>` z linkiem „Strona główna” na koniec listy. Sprawdź, czy jasne tło nadal wyróżnia właściwy link.',
      ],
      [
        'Jak czytać nazwy pól Grid i selektory?',
        '`#home` wybiera sekcję po jej identyfikatorze, a `grid-area: hero` umieszcza ją w polu powitania. Analogicznie `#news` zajmuje pole `news`, a `aside` pole `sidebar`. Nazwy pól wybierasz w CSS. Nie wymagają dodatkowych klas w HTML. Wewnątrz `#news` zapis `& > article` wybiera tylko artykuły będące bezpośrednimi dziećmi tej sekcji.',
      ],
    ],
    tip: 'W podglądzie kliknij puste miejsce, potem naciskaj Tab. Obserwuj, gdzie pojawia się obrys linku. To wskazówka, który link otworzy się po naciśnięciu Enter.',
    extra: '',
  }, cardsCSS),
  demonstration(80, 'CSS 3. Gradienty, płynne rozmiary i detale', {
    what: 'Na koniec ustawimy przejścia między kolorami, dopasujemy wielkość tytułu do szerokości ekranu i dopasujemy kolory do preferencji użytkownika. Suwak pozwala zobaczyć tę samą stronę przy różnych szerokościach.',
    example: '',
    steps: [],
    questions: [
      [
        'Jak działa `flex-wrap: wrap balance` w `nav ul`? Czym różni się od `text-wrap: balance`?',
        'Lista `ul` jest kontenerem Flexbox. Przy `flex-wrap: wrap` przeglądarka mieści w pierwszym rzędzie kolejne elementy `li`, dopóki wystarcza miejsca. Przy pięciu linkach może to dać układ 4 + 1. Dodanie `balance` pozwala wcześniej zakończyć pierwszy rząd, np. uzyskać 2 + 3. Liczy się szerokość pozycji, a ich kolejność pozostaje taka sama. Gdy wszystkie mieszczą się w jednym rzędzie, różnicy nie zobaczysz. Starsze przeglądarki pominą nieznaną deklarację i zastosują wcześniejsze `flex-wrap: wrap`. Z kolei `text-wrap: balance` na `a` wyrównuje długości wierszy tekstu wewnątrz jednego linku.',
      ],
      [
        'Jak zdefiniować gradient i zmienić jego kierunek?',
        'W regule `#home` wypróbuj po kolei trzy tła. `background: linear-gradient(90deg, white, lightblue)` prowadzi od bieli po lewej do błękitu po prawej. `background: linear-gradient(to bottom, white, gold 30%, peachpuff)` umieszcza złoty kolor na 30% drogi od góry. `background: radial-gradient(circle at top left, white, skyblue)` rozchodzi się koliście od lewego górnego rogu. Dwa kolory w tym samym punkcie, np. `linear-gradient(90deg, pink 50%, lavender 50%)`, tworzą ostrą granicę.',
      ],
      [
        'Jak uzyskać wzór lub zdjęcie wewnątrz liter?',
        '`background-clip: text` przycina tło do liter, a `-webkit-text-fill-color: transparent` odsłania je przez przezroczyste wypełnienie tekstu. W `.logo-name` zamień tło na `background-image: repeating-linear-gradient(45deg, navy 0 4px, teal 4px 8px)`. Zobaczysz pasy. Na własnej stronie możesz użyć też zdjęcia z `background-size: cover`. Dla jednolitych liter z obrysem wypróbuj `-webkit-text-fill-color: white` i `-webkit-text-stroke: 1px navy`. Zachowaj czytelny kolor awaryjny i sprawdź kontrast na całej szerokości napisu.',
      ],
      [
        'Jak działa `clamp()`?',
        'Funkcja przyjmuje minimum, wartość preferowaną i maksimum. W `clamp(26px, 4.5vw, 46px)` środkowa wartość to 4,5% szerokości okna podglądu. Przy 400 px wynik 18 px rośnie do minimum 26 px. Przy 800 px dostajesz 36 px. Przy 1100 px wynik 49,5 px spada do maksimum 46 px. Przesuń suwak między tymi szerokościami. Ten sam mechanizm skaluje też padding powitania.',
      ],
      [
        'Po co pseudoelement nad ciekawostką?',
        'Wewnątrz `aside` reguła `section` ustala punkt odniesienia przez `position: relative`. Zagnieżdżone `&::before` z `content: ""` tworzy puste pudełko. Jego górna ramka rysuje linię 25 px nad sekcją. Dzięki `position: absolute` linia nie przesuwa tekstu i może leżeć poza kolorowym tłem. Wyłącz `border-top` i porównaj. Zwykła ramka na sekcji przylegałaby do jej krawędzi. Ozdoba nie wymaga dodatkowego znacznika w HTML.',
      ],
      [
        'Jak wykryć preferowany schemat kolorów i sprawdzić obie wersje?',
        'Wybierz ostatni krok. W trybie „System” przeglądarka przekazuje preferencję urządzenia. `@media (prefers-color-scheme: dark)` reaguje także na zmianę ustawienia przy otwartej stronie. Wariant jasny korzysta z domyślnych zmiennych w `:root`. Możesz też sprawdzić `(prefers-color-scheme: light)`. Przełącznik podglądu pozwala symulować oba ustawienia bez zmiany kodu. W ćwiczeniu zmień `--background` wewnątrz zapytania i sprawdź, czy tylko ciemna wersja zmienia tło.',
      ],
    ],
    tip: 'Przy porównywaniu rozmiaru tytułu zmieniaj szerokość jednym suwakiem. Zobacz, w którym wariancie wielkość liter zmienia się razem z szerokością. Żeby wypróbować zawijanie menu, wydłuż etykietę w HTML i dodaj w edytorze CSS `header nav a { max-width: 150px; }`. Porównaj ustawienia `text-wrap: balance` i `text-wrap: wrap`.',
    extra: '',
  }, finalCSS),
];
