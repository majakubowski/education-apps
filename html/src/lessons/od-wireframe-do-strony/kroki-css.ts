import { previewCSSByStep } from './zmiany-css';

type Step = [start: string, title: string, explanation: string, highlight: string];

const steps: Record<number, Step[]> = {
  78: [
    [':root {', 'Zapisz paletę w jednym miejscu', 'Zmienne w `:root` są dostępne w całym dokumencie. `var(--secondary)` daje ten sam kolor nagłówkowi, powitaniu i stopce. Możesz wpisać wartości HEX bezpośrednio w każdej regule. Wtedy zmianę wspólnego koloru trzeba powtórzyć w kilku miejscach.', 'body > header, #home, footer'],
    ['* {', 'Ustaw wspólne wymiary, tekst i tło', '`margin: 0` usuwa domyślne marginesy, a `box-sizing: border-box` wlicza odstępy wewnętrzne i obramowanie do wymiaru pudełka. Grid na `body` tworzy trzy wiersze. `auto 1fr auto` dopasowuje nagłówek i stopkę do treści, a środek zajmuje resztę min. wysokości `100dvh` (wysokości widocznego okna). Arial to krój pisma, a `line-height: 1.6` ustala odstęp między wierszami tekstu. Linki przejmują kolor rodzica przez `inherit`.', 'body'],
    ['body > header, footer {', 'Zbuduj nagłówek, logo i menu', 'Nagłówek i stopkę łączy tło, wyśrodkowanie tekstu i `padding`. `.logo-name` powiększa nazwę niezależnie od kolejności elementów. Flexbox układa pozycje menu w rzędzie. `flex-wrap: wrap` pozwala im przejść niżej, `gap` rozdziela linki, a `list-style: none` usuwa punktory.', 'body > header, footer'],
    ['main {', 'Odrysuj główną część makiety za pomocą Grid', '`3fr` i `2fr` dzielą wolne miejsce w proporcji 3:2 po odjęciu odstępu między kolumnami. `minmax(0, 3fr)` pozwala zwęzić kolumnę nawet gdy w środku jest długi tekst. Samo `3fr` może uznać długi wyraz za najmniejszą dozwoloną szerokość kolumny. Wtedy panel po prawej przesuwa się dalej. `grid-column: 1 / -1` rozciąga powitanie od pierwszej do ostatniej linii. Jego tło i padding zaznaczają osobny obszar.', '#home, #news, aside'],
    ['article, aside {', 'Oddziel karty i wyróżnij odnośniki', 'Selektor `article` wybiera wszystkie artykuły. Wspólna reguła daje kartom i panelowi białe tło oraz odstęp od krawędzi. `margin-top` rozsuwa artykuły, a `display: inline-block` pozwala nadać linkom czytelny obszar z tłem i pionowymi odstępami.', 'article, aside, .button'],
    ['@media (max-width: 700px)', 'Złóż kolumny na telefonie', 'Przy szerokości obszaru podglądu do 700 px przeglądarka stosuje reguły wewnątrz `@media`. `1fr` daje jedną kolumnę i elementy idą w kolejności z HTML: powitanie, aktualności, panel. Zmniejsz szerokość do 700 px i porównaj oba warianty.', 'main'],
  ],
  79: [
    [':root {', 'Rozszerz paletę', 'Dochodzi ciemniejsza zieleń dla tekstu i efektu najechania, beż dla ciekawostki oraz jasna zieleń do obramowań. Nazwy zmiennych opisują role kolorów, dzięki czemu wspólną paletę można zmieniać bez wyszukiwania wartości HEX.', '.button, aside section, article'],
    ['* {', 'Ustaw wygląd tekstu i obrys aktywnego linku', '`system-ui` używa kroju systemowego. Nagłówki `h2` mają wspólną wielkość, grubość i odstępy między literami. Linki tracą domyślne podkreślenie, a `:focus-visible` rysuje widoczny obrys wokół linku wybranego klawiszem Tab. `outline-offset` odsuwa go od linku bez przesuwania sąsiednich elementów.', 'a, h2'],
    ['body > header {', 'Rozdziel logo i nawigację', 'Osobny `padding` logo tworzy jego własny pas. Klasami `.logo-label` i `.logo-name` stylujemy obie części linku. Menu ma linię podziału, zawijanie, odstępy i większy obszar kliknięcia dzięki `display: block` na linku. Link z `aria-current="page"` oraz link wskazany kursorem dostają jasne tło.', 'body > header'],
    ['main {', 'Nazwij pola siatki i ogranicz szerokość treści', 'Każdy napis w `grid-template-areas` to jeden rząd. Powtórzone `hero` obejmuje dwie komórki. `grid-area` umieszcza sekcję w polu o danej nazwie, dzięki czemu rysunek siatki można odczytać z jednej deklaracji. Alternatywą jest podanie numerów linii jak w etapie 1. `width: 100%` i `max-width: 1200px` dają pełną szerokość z limitem, a `margin: 0 auto` centruje kontener.', 'main'],
    ['#home {\n    display:', 'Ułóż zawartość powitania', 'Flexbox w kierunku `column` układa tytuł, opis i link pionowo. `justify-content: center` centruje je w pionie, a `align-items: flex-start` wyrównuje je do lewej i pozwala linkowi mieć szerokość wynikającą z długości napisu. `min-height` utrzymuje duży blok, który może urosnąć wraz z tekstem.', '#home'],
    ['.button {', 'Dopracuj wygląd przycisków', 'Większy `padding` powiększa obszar kliknięcia. `border-radius` i cięższa etykieta wyróżniają link. `.button:hover` zmienia kolor po najechaniu i daje informację zwrotną przed kliknięciem.', '.button'],
    ['#news {\n    display:', 'Nadaj formę kartom, skrótom i ciekawostce', '`#news` używa siatki z odstępem między kartami, a artykuł używa pionowego Flexboxa do rozłożenia własnej treści. Kategoria ma mniejszą czcionkę od tytułu. `aside` porządkuje skróty i ciekawostkę w pionie, a beżowe tło oddziela ciekawostkę od listy.', '#news, aside'],
    ['footer {', 'Uporządkuj stopkę i dodatkowe linki', 'Stopka odzyskuje kolor nagłówka i dostaje mniejszy tekst. Pod podpisem znajduje się adres kontaktowy, a `font-style: normal` usuwa domyślną kursywę znacznika `address`. Podkreślenie po najechaniu ułatwia rozpoznanie linków w stopce i skrótach.', 'footer, aside'],
    ['@media (max-width: 700px)', 'Przestaw nazwane pola na telefonie', 'Po zmianie na jedną kolumnę każda nazwa dostaje swój wiersz, więc kolejność staje się jawna. Zmniejszają się też tytuł, odstępy w menu i padding w kartach. Przesuń szerokość przez próg 700 px.', 'main, body > header'],
  ],
  80: [
    [':root {', 'Dodaj paletę gradientu logo', 'Trzy kolory tworzą przejście od zieleni do miedzi. Ciemniejsza zieleń przycisków poprawia kontrast białego tekstu.', '.logo'],
    ['* {', 'Nazwij trzy główne wiersze strony', 'Grid na `body` dostaje nazwy nagłówka, treści i stopki. Zapis `&:focus-visible` wewnątrz `a { … }` wiąże stan z selektorem nadrzędnym. Zwykła reguła `a:focus-visible { … }` daje tu identyczny efekt.', 'body > header, main, footer'],
    ['body > header {', 'Ułóż logo i nałóż gradient na litery', 'Nagłówek ma dwa nazwane wiersze, a Flexbox centruje logo. `linear-gradient()` rysuje przejście kolorów. `background-clip: text` ogranicza je do kształtu liter, a przezroczysty kolor odsłania gradient. `clamp(24px, 5vw, 42px)` skaluje nazwę w przedziale od 24 do 42 px.', 'body > header'],
    ['header nav {', 'Wyrównaj rzędy menu i dodaj przejścia', 'W `header nav ul` pozostawiamy `flex-wrap: wrap` dla starszych przeglądarek. Następna deklaracja `flex-wrap: wrap balance` pozwala przenieść całe pozycje menu tak, aby rzędy zajmowały podobną szerokość. Na linkach `&:hover` zmienia tło pod kursorem, a `transition` wygładza zmianę. `text-wrap: balance` rozkłada słowa wewnątrz dłuższej etykiety, żeby jej wiersze miały zbliżoną długość.', 'header nav'],
    ['main {', 'Umieść treść między nagłówkiem a stopką', '`grid-area: main` wskazuje wiersz siatki na `body`. Wewnątrz działa druga siatka z proporcją 3:2 i górnym polem na obie kolumny. `align-items: start` pozwala kartom kończyć się na różnych wysokościach.', 'main'],
    ['.button {', 'Dodaj reakcję przycisku na kursor', '`translateY(-2px)` lekko podnosi link. Transformacja nie przesuwa innych elementów. `transition: background .2s, transform .2s` wygładza jedynie wskazane zmiany.', '.button'],
    ['#home {', 'Skaluj powitanie i dodaj gradient', '`clamp(26px, 4.5vw, 46px)` pozwala tytułowi rosnąć z oknem w bezpiecznych granicach. Tak samo regulują się padding i tekst opisu. Stała wartość daje ten sam rozmiar wszędzie. Kilka progów `@media` daje kontrolę nad skokami rozmiaru. Gradient tła i jasny przycisk odróżniają sekcję od kart.', '#home'],
    ['article, aside {', 'Przygotuj wspólne pudełka kart', 'Jedna reguła stosuje tło, obramowanie, zaokrąglenie i padding do panelu bocznego i wszystkich kart. Zmiana np. promienia zadziała wszędzie, gdzie ma działać wspólny styl.', 'article, aside'],
    ['#news {', 'Wzmocnij hierarchię aktualności', '`& > h2` dodaje boczną linię tylko nagłówkowi aktualności, a `& > article` wybiera bezpośrednie karty. W nagłówku karty etykieta kategorii dostaje własne tło i odstępy, a jej litery są mniejsze niż w tytule. Zagnieżdżone `h3` działa jak `#news h3`.', '#news'],
    ['aside {', 'Zastąp punktory i narysuj separator ciekawostki', '`li::before` dodaje dekoracyjną strzałkę, a `:last-child` usuwa linię pod ostatnią pozycją. `aside section::before` rysuje osobny separator. `position: relative` wskazuje pudełko ciekawostki jako punkt odniesienia. `position: absolute` pozwala narysować linię nad tym pudełkiem poza zwykłym układem tekstu.', 'aside'],
    ['footer {', 'Dopracuj podpis i układ stopki', 'Pionowy Flexbox centruje podpis oraz kontakt. `small { font-size: inherit; }` stosuje rozmiar tekstu stopki także do praw autorskich. Reguła `footer div` utrzymuje mały odstęp między danymi.', 'footer'],
    ['@media (max-width: 700px)', 'Zmieść całą stronę w jednej kolumnie', 'Przy małej szerokości `minmax(0, 1fr)` pozwala jednej kolumnie zmieścić się w dostępnej przestrzeni. Zmieniają się też wysokość powitania, odstępy i rozmiar pozycji menu. W kartach zmniejsza się też padding, a powitanie ma mniejszy promień narożników.', 'main, header nav'],
    ['@media (prefers-reduced-motion: reduce)', 'Uwzględnij preferencję ograniczenia ruchu', 'Gdy system zgłasza `reduce`, `transition: none !important` wyłącza przejścia także na ozdobach tworzonych przez CSS. `transform: none` usuwa podskok przycisku i pozostawia zmianę koloru. Możesz też wybrać nieruchomy efekt dla wszystkich, stosując w `:hover` sam kolor.', '.button'],
    ['@media (prefers-color-scheme: dark)', 'Dopasuj kolory do ustawień urządzenia', 'Zapytanie `@media (prefers-color-scheme: dark)` sprawdza, czy przeglądarka zgłasza preferencję ciemnego schematu. Gdy warunek jest spełniony, `body` dostaje własne wartości zmiennych zamiast dziedziczyć je z `:root`. Karty, odnośniki i logo korzystają z tych samych reguł w obu wersjach. `color-scheme: dark` dopasowuje również domyślne elementy przeglądarki, np. paski przewijania.', 'body'],
  ],
};

const observations: Record<number, string[]> = {
  78: [
    'Paleta jest gotowa. Jej kolory pojawią się na stronie, gdy w kolejnych krokach przypiszesz je do poszczególnych obszarów.',
    'Spójrz na odstępy wokół nagłówków i krój pisma w całej stronie.',
    'Sprawdź, co dzieje się z menu i położeniem nazwy po wyłączeniu kroku.',
    'Zobacz, gdzie trafia panel „Na skróty” po wyłączeniu siatki.',
    'Spójrz na białe pudełka aktualności i odstęp wokół napisu „Czytaj więcej”.',
    'Ustaw 600 px. Porównaj położenie skrótów względem aktualności.',
  ],
  79: [
    'Nowe kolory ciekawostki i kart pojawią się w kroku poświęconym aktualnościom i panelowi bocznemu.',
    'Wyłącz obrysy pomocnicze. Naciśnij Tab, aby zobaczyć obrys aktywnego linku.',
    'Sprawdź wielkość nazwy strony i ułożenie pozycji menu.',
    'Porównaj położenie powitania oraz skrótów po wyłączeniu kroku.',
    'Sprawdź położenie tytułu w pudełku powitania i szerokość jego linku.',
    'Najedź na „Czytaj więcej” i obserwuj tło pod napisem.',
    'Spójrz na odstępy między artykułami i tło ciekawostki.',
    'Przewiń podgląd do stopki i porównaj położenie adresu e-mail.',
    'Ustaw 600 px. Sprawdź, czy skróty znalazły się pod artykułami.',
  ],
  80: [
    'Kolory gradientu są gotowe. Zobaczysz je w kroku poświęconym logo.',
    'Porównaj odstępy przy krawędzi okna oraz wygląd tekstu.',
    'Zmień szerokość podglądu. Obserwuj rozmiar nazwy i kolory jej liter.',
    'Zwęź podgląd, aż menu zajmie dwa rzędy. W kroku „Zmieść całą stronę w jednej kolumnie” porównasz oba sposoby zawijania przy 390 px.',
    'Wyłącz reguły i zobacz, gdzie pojawią się aktualności oraz panel skrótów.',
    'Najedź na „Czytaj więcej”. Zwróć uwagę, czy link lekko się unosi.',
    'Przesuwaj suwak i obserwuj rozmiar tytułu w powitaniu.',
    'Porównaj ramki i narożniki. Te reguły pudełek mają takie same wartości jak w poprzednim etapie.',
    'Przewiń do aktualności i spójrz na linię obok tytułu oraz etykietę kategorii.',
    'Przewiń do panelu skrótów i porównaj strzałki oraz linię nad ciekawostką.',
    'Przewiń do stopki i spójrz na podpis oraz adres e-mail.',
    'Zmień szerokość z 701 na 700 px. Obserwuj pozycję panelu skrótów.',
    'Efekt zobaczysz po włączeniu ograniczenia animacji w ustawieniach systemu. Porównaj ruch przycisku w obu wariantach.',
    'Przełącz schemat z jasnego na ciemny. Potem wybierz „Bez zmian z tego kroku”. Sprawdź, co dzieje się z tłem, tekstem i gradientem logo.',
  ],
};

export function wireframeCSSSteps(id: number, css: string, previousCSS = '') {
  const segments = steps[id] ?? [];
  const source = '\n' + css;
  const starts = segments.map(([selector]) => source.indexOf('\n' + selector));
  if (starts.some((start, index) => start < 0 || (index > 0 && start <= starts[index - 1]))) {
    throw new Error(`Nieprawidłowa kolejność fragmentów CSS w lekcji ${id}`);
  }
  const fragments = starts.map((start, index) =>
    source.slice(start + 1, starts[index + 1]).replace(/(?:\s*\/\*[^\n]*\*\/\s*)+$/, '').trimEnd(),
  );
  const previews = previewCSSByStep(previousCSS, fragments, css);
  return segments.map(([, title, explanation, highlight], index) => ({
    title, explanation, highlight, observation: observations[id][index],
    code: fragments[index],
    preview: previews[index],
    without: index === 0 ? previousCSS : previews[index - 1],
  }));
}
