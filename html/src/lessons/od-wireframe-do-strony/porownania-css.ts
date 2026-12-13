type Comparison = {
  title: string;
  explanation: string;
  alternative: string;
  sample?: string;
};

const columns: Comparison = {
  title: 'Prostszy zapis 3fr 2fr',
  explanation: 'Próbka celowo dodaje szeroki, niełamliwy wyraz do aktualności. Przy szerokości powyżej 700 px porównaj krawędź panelu bocznego. Samo `3fr 2fr` może poszerzyć pierwszą kolumnę do szerokości wyrazu i wypchnąć panel. `minmax(0, 3fr)` utrzymuje podział, choć tekst nadal wymaga łamania lub innego rozwiązania dla nadmiarowej treści.',
  alternative: '@media (min-width: 701px) { .main_content { grid-template-columns: 3fr 2fr; } }',
  sample: '.news h2::after { content: " BARDZODŁUGANAZWAAKTUALNOŚCIBEZSPACJIKTÓRAZAJMUJEDUŻOMIEJSCA"; white-space: nowrap; }',
};

const maxWidth: Comparison = {
  title: 'Jedna deklaracja z min()',
  explanation: '`min(100%, 1200px)` wybiera mniejszą z dwóch wartości. Dla tej siatki daje tę samą szerokość co `width: 100%` i `max-width: 1200px`. Porównaj szerokości 900 i 1280 px. Stałe `width: 1200px` nie dopasowałoby kontenera do mniejszego ekranu.',
  alternative: '.main_content { width: min(100%, 1200px); max-width: none; }',
};

const clamp: Comparison = {
  title: 'Stały rozmiar tytułu 32 px',
  explanation: 'Porównaj tytuł przy 400, 800 i 1100 px. `clamp(26px, 4.5vw, 46px)` daje odpowiednio 26, 36 i 46 px. `4.5vw` oznacza 4,5% szerokości podglądu. Stałe 32 px pozostaje wszędzie takie samo. Samo `4.5vw` dałoby przy 400 px tylko 18 px. Ten sam przedział można zapisać jako `max(26px, min(4.5vw, 46px))`.',
  alternative: '.top_section h1 { font-size: 32px; }',
};

const navigation: Comparison = {
  title: 'Płaskie selektory',
  explanation: 'Przykład rozpisuje zagnieżdżenie i znak `&` jako osobne selektory. Wynik zmiany tła jest taki sam. Najedź na pozycję menu lub użyj klawisza Tab w podglądzie.',
  alternative: '.nav li:first-child, .nav li:hover { background: var(--surface); color: var(--primary-dark); }',
};

const comparisons: Record<string, Comparison> = {
  'Odrysuj główną część makiety za pomocą Grid': columns,
  'Nazwij pola siatki i ogranicz szerokość treści': maxWidth,
  'Dopracuj menu i przejścia stanów': navigation,
  'Skaluj powitanie i dodaj gradient': clamp,
};

export function wireframeCSSComparison(title: string) {
  return comparisons[title];
}
