import type { Lesson } from '../../types';
import { C } from '../checks';

const FULLPAGE = `<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <title>Moja strona</title>\n</head>\n<body>\n  <header>\n    <h1>Moja strona</h1>\n    <nav>\n      <a href="#start">Start</a>\n      <a href="#kontakt">Kontakt</a>\n    </nav>\n  </header>\n  <main>\n    <article>\n      <h2>Witaj!</h2>\n      <p>Tu znajdziesz ciekawe informacje.</p>\n    </article>\n  </main>\n  <aside>Przydatne linki</aside>\n  <footer>Moja strona 2026</footer>\n</body>\n</html>`;

const lesson: Lesson = {
  id: 6,
  chapter: 0,
  title: 'Mini-projekt: szkielet strony',
  goal: 'Zbuduj pełny dokument HTML (z `DOCTYPE`, `lang="pl"` i `title`) oraz obszary: `header` z `nav`, `main` z `article`, `aside`, `footer`.',
  info: 'To podsumowanie pierwszego etapu. Możesz skorzystać z przykładów z poprzednich lekcji, ale układ zbuduj samodzielnie.',
  starterHTML: '<!-- Mini-projekt: pełna strona HTML -->',
  answerHTML: FULLPAGE,
  starterCSS: '',
  answerCSS: '',
  checks: [
    C.doctype('Poprawny DOCTYPE'),
    C.lang('pl', 'Ustawiony język polski'),
    C.title('Tytuł w head'),
    C.inside('nav', 'header', 'Nawigacja w header'),
    C.inside('article', 'main', 'Artykuł w main'),
    C.exists('aside', 'Panel aside'),
    C.exists('footer', 'Stopka footer'),
  ],
  hints: [
    'Najpierw zbuduj `html`, `head` i `body`.',
    'Wewnątrz body umieść pięć obszarów, przy czym nav wstaw do header, a article do main.',
  ],
  mode: 'html',
  theory: {
    what: 'Pora połączyć poznane znaczniki w jeden dokument. Pełna strona ma szkielet `html`, `head` i `body`, a w części widocznej znajdują się obszary semantyczne. Nie ma jednej obowiązkowej treści — ważna jest poprawna struktura i zagnieżdżanie.',
    example: `<!DOCTYPE html>
<html lang="pl">
<head><title>Blog</title></head>
<body>
  <header><nav>Menu</nav></header>
  <main><article>Wpis</article></main>
  <aside>Linki</aside>
  <footer>Stopka</footer>
</body>
</html>`,
    steps: [
      'Najpierw sprawdź znacznik `<title>` w `head`.',
      'Potem upewnij się, że cała widoczna treść jest wewnątrz `<body>`.',
      'Otwieraj i zamykaj znaczniki w odwrotnej kolejności niż je otwierasz.',
    ],
    tip: 'Zanim sprawdzisz odpowiedź, skorzystaj z podglądu i zobacz, czy widać zamierzony układ treści.',
    extra: '',
  },
};

export default lesson;
