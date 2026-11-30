import type { Lesson } from '../../types';
import { signupForm, signupSamples, signupScript, signupStarter } from '../examples';
import {
  C,
  gridAreas,
  gridItemNamed,
  gridTracks,
  headerNavigation,
  inHorizontalOrder,
  mainAtPageLevel,
  oneVisibleMain,
  signupChecks,
} from '../checks';

const projectHTML = `<header class="naglowek">
  <h1>Zapisy do klubu</h1>
  <nav>
    <ul class="menu">
      <li><a href="#zapisy">Zapisy</a></li>
      <li><a href="#informacje">Informacje</a></li>
    </ul>
  </nav>
</header>
<main class="uklad">
  <section class="zapisy">
    <h2>Formularz zgłoszeniowy</h2>
${signupForm
  .split('\n')
  .map((line) => '    ' + line)
  .join('\n')}
  </section>
  <aside class="informacje" id="informacje">
    <h2>Informacje</h2>
    <p>Spotykamy się w piątki.</p>
  </aside>
</main>
<footer>Klub szkolny</footer>`;

const projectCSS = `.uklad {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas: "zapisy informacje";
  gap: 16px;
}

.zapisy {
  grid-area: zapisy;
  padding: 16px;
  border: 2px solid #4149a4;
}

.informacje {
  grid-area: informacje;
}

.menu {
  display: flex;
  gap: 16px;
  padding: 0;
  list-style: none;
}

.naglowek {
  background-color: #e0e7ff;
}

@media (max-width: 600px) {
  .uklad {
    grid-template-columns: 1fr;
    grid-template-areas: "zapisy" "informacje";
  }
}`;

const lesson: Lesson = {
  id: 75,
  chapter: 8,
  title: 'Projekt — strona zapisów na zajęcia',
  goal: 'W HTML popraw strukturę nagłówka, nawigacji, głównej treści i stopki. W CSS ułóż menu Flexboxem oraz obszary `zapisy` i `informacje` Gridem. Dodaj odstęp 16 px między obszarami, tło `#e0e7ff` w nagłówku i ramkę `2px solid #4149a4` oraz padding 16 px w sekcji zapisów. Przy 600 px i mniej ustaw jedną kolumnę z formularzem nad informacjami. W JS po wysłaniu pokaż np. „Ola — wybrana aktywność: robotyka.”.',
  info: 'Przejdź kolejno przez zakładki HTML, CSS i JavaScript. Uruchom kod, wypróbuj formularz, a potem uruchom automatyczne testy.',
  starterHTML: projectHTML
    .replace('<header class="naglowek">', '<div class="naglowek">')
    .replace('</header>', '</div>')
    .replace('<main class="uklad">', '<div class="uklad">')
    .replace('</main>', '</div>')
    .replace('<footer>Klub szkolny</footer>', '<div>Klub szkolny</div>'),
  answerHTML: projectHTML,
  starterCSS: '/* Dodaj układ i style strony. */',
  answerCSS: projectCSS,
  checks: [
    oneVisibleMain,
    mainAtPageLevel,
    headerNavigation,
    C.text('header h1', 'Zapisy do klubu', 'Nagłówek zawiera tytuł strony'),
    C.exists('main section form#zapisy', 'Formularz znajduje się w sekcji treści głównej'),
    C.exists(
      '#zapisy button[type="submit"], #zapisy button:not([type]), #zapisy input[type="submit"]',
      'Formularz ma przycisk wysyłający',
    ),
    C.text('main aside h2', 'Informacje', 'Informacje są w elemencie aside'),
    C.text('body > footer', 'Klub szkolny', 'Stopka jest na końcu strony'),
    C.order('main', 'body > footer', 'Stopka jest po treści głównej'),
    C.style('.uklad', 'display', 'grid', 'Główna treść używa Grid'),
    C.custom(
      'Nazwane obszary leżą obok siebie na komputerze i pod sobą na telefonie',
      (_d, views) =>
        gridAreas(views[601], '.uklad', ['zapisy informacje']) &&
        gridTracks(views[601], '.uklad', 'Columns').length === 2 &&
        gridAreas(views[600], '.uklad', ['zapisy', 'informacje']) &&
        gridTracks(views[600], '.uklad', 'Columns').length === 1 &&
        gridItemNamed(views[601], '.zapisy', 'zapisy') &&
        gridItemNamed(views[601], '.informacje', 'informacje') &&
        views[600].querySelector('.zapisy').getBoundingClientRect().bottom <=
          views[600].querySelector('.informacje').getBoundingClientRect().top,
    ),
    C.style('.uklad', 'gap', '16px', 'Między obszarami jest 16 px odstępu'),
    C.style('.menu', 'display', 'flex', 'Menu używa Flexboxa'),
    C.custom('Linki menu leżą obok siebie', (d) =>
      inHorizontalOrder(d, '.menu li:first-child', '.menu li:last-child'),
    ),
    C.style(
      '.naglowek',
      'background-color',
      'rgb(224, 231, 255)',
      'Nagłówek ma wskazany kolor tła',
    ),
    C.style('.zapisy', 'padding', '16px', 'Sekcja zapisów ma 16 px paddingu'),
    C.style('.zapisy', 'border', '2px solid rgb(65, 73, 164)', 'Sekcja zapisów ma wskazaną ramkę'),
  ],
  hints: [
    'Najpierw zastąp kontenery div znacznikami header, main i footer. Zachowaj klasy oraz formularz i jego pola.',
    'Ustaw display: grid na .uklad i przypisz sekcje przez grid-area. W regule @media opisz każdy obszar w oddzielnym wierszu. Na .menu ustaw display: flex.',
    'Użyj reguł .naglowek i .zapisy do dodania tła, ramki i odstępu wewnętrznego.',
    'Na formularzu nasłuchuj submit. W funkcji wywołaj event.preventDefault(), odczytaj oba pola przez formularz.elements i ustaw wynik.textContent.',
  ],
  mode: 'full',
  starterJS: signupStarter,
  answerJS: signupScript,
  samples: signupSamples,
  scriptChecks: signupChecks,
  checkWidths: [601, 600],
  widePreview: true,
  theory: {
    what: 'Połączysz wszystko w jednej stronie. HTML opisuje, gdzie jest nawigacja i jaka jest główna treść. CSS rysuje i styluje układ. JavaScript reaguje, gdy ktoś wysyła formularz.',
    example: '',
    steps: [
      'Popraw znaczniki strony, zachowując klasy CSS oraz identyfikatory formularza i akapitu.',
      'W szerokim układzie postaw formularz i informacje obok siebie. W wąskim układzie ustaw je jeden pod drugim. Menu w nagłówku ułóż Flexboxem.',
      'Nadaj tło i obramowanie, potem podepnij obsługę wysłania formularza. Sprawdź dwa różne zgłoszenia i obejrzyj stronę w widoku telefonu.',
    ],
    tip: 'Po każdym kroku użyj przycisku „Sprawdź odpowiedź”. Lista wyników pokaże, które warunki już spełniasz.',
    extra:
      'Identyfikatory i nazwy pól łączą kod formularza z JavaScriptem. Klasy pomagają wskazać elementy, które chcesz ostylować.',
  },
};

export default lesson;
