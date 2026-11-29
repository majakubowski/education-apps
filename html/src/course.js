const chapters = [
  {name:'Szkielet strony',short:'Podstawy HTML',icon:'01'},
  {name:'Tekst i nagłówki',short:'Czytelna treść',icon:'02'},
  {name:'Linki, obrazy i listy',short:'Elementy strony',icon:'03'},
  {name:'Semantyka HTML',short:'Znaczenie elementów',icon:'04'},
  {name:'Formularze',short:'Dane od użytkownika',icon:'05'},
  {name:'Pierwsze style CSS',short:'Kolory i wygląd',icon:'06'},
  {name:'Układ strony',short:'Flexbox i Grid',icon:'07'},
  {name:'Responsywność i projekt',short:'Projekt HTML i CSS',icon:'08'},
  {name:'JavaScript',short:'Formularz i zmiany na stronie',icon:'09'},
  {name:'Skróty Emmet',short:'Szybsze pisanie kodu',icon:'10'}
];
const lessons = [];
const escapeHTML = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const C = {
  exists:(selector,label)=>({label,run:d=>!!d.querySelector(selector)}),
  many:(selector,n,label)=>({label,run:d=>d.querySelectorAll(selector).length>=n}),
  attr:(selector,name,value,label)=>({label,run:d=>{const el=d.querySelector(selector);if(!el||!el.hasAttribute(name))return false;const v=(el.getAttribute(name)||'').trim();return value===undefined ? v.length>0 : v.toLowerCase()===String(value).toLowerCase();}}),
  inside:(selector,parent,label)=>({label,run:d=>{const el=d.querySelector(selector);return !!el&&!!el.parentElement?.closest(parent);}}),
  text:(selector,term,label)=>({label,run:d=>[...d.querySelectorAll(selector)].some(el=>(el.textContent||'').toLocaleLowerCase('pl').includes(term.toLocaleLowerCase('pl')))}),
  order:(a,b,label)=>({label,run:d=>{const x=d.querySelector(a),y=d.querySelector(b);return !!x&&!!y&&!!(x.compareDocumentPosition(y)&4);}}),
  doctype:(label)=>({label,run:d=>!!d.doctype&&d.doctype.name.toLowerCase()==='html'}),
  lang:(lang,label)=>({label,run:d=>d.documentElement.getAttribute('lang')?.toLowerCase()===lang}),
  title:(label)=>({label,run:d=>!!d.querySelector('head title')?.textContent.trim()}),
  labeled:(label)=>({label,run:d=>[...d.querySelectorAll('label[for]')].some(el=>{const id=el.htmlFor;return !!id&&!!d.getElementById(id)&&el.textContent.trim().length>0;})}),
  allHave:(selector,attribute,label)=>({label,run:d=>{const nodes=[...d.querySelectorAll(selector)];return nodes.length>0&&nodes.every(el=>(el.getAttribute(attribute)||'').trim().length>0);}}),
  style:(selector,property,expected,label)=>({label,run:d=>{const node=d.querySelector(selector);if(!node)return false;let actual=d.defaultView.getComputedStyle(node).getPropertyValue(property).trim().toLowerCase();if(Array.isArray(expected))return expected.some(v=>actual===String(v).toLowerCase());if(typeof expected==='object'&&expected.min!==undefined)return parseFloat(actual)>=expected.min;if(typeof expected==='object'&&expected.contains!==undefined)return actual.includes(expected.contains.toLowerCase());return actual===String(expected).toLowerCase();}}),
  cssRule:(pattern,label)=>({label,run:d=>{const sheet=d.getElementById('student-css')?.sheet;if(!sheet)return false;const flatten=rules=>Array.from(rules).map(r=>r.cssText+(r.cssRules?'\n'+flatten(r.cssRules):'')).join('\n');return pattern.test(flatten(sheet.cssRules));}}),
  cssMedia:(label)=>({label,run:d=>{const sheet=d.getElementById('student-css')?.sheet;return !!sheet&&Array.from(sheet.cssRules).some(r=>r.type===4);}}),
  custom:(label,fn)=>({label,run:fn})
};
function add(chapter,title,goal,info,starterHTML,answerHTML,checks,hints=[],opt={}) {
  const id=lessons.length+1;
  lessons.push({id,chapter,title,goal,info,starterHTML,answerHTML,starterCSS:opt.starterCSS||'',answerCSS:opt.answerCSS||'',checks,hints,mode:opt.mode||'html'});
}
function cssTask(chapter,title,goal,info,html,starterCSS,answerCSS,checks,hints=[]){add(chapter,title,goal,info,html,html,checks,hints,{mode:'css',starterCSS,answerCSS});}
const DOCSTART = `<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <title>Moja strona</title>\n</head>\n<body>\n  <!-- Tutaj dodaj elementy -->\n</body>\n</html>`;
const FULLPAGE = `<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <title>Moja strona</title>\n</head>\n<body>\n  <header>\n    <h1>Moja strona</h1>\n    <nav>\n      <a href="#start">Start</a>\n      <a href="#kontakt">Kontakt</a>\n    </nav>\n  </header>\n  <main>\n    <article>\n      <h2>Witaj!</h2>\n      <p>Tu znajdziesz ciekawe informacje.</p>\n    </article>\n  </main>\n  <aside>Przydatne linki</aside>\n  <footer>Moja strona 2026</footer>\n</body>\n</html>`;
const SMALLSITE = `<header>\n  <h1>Klub odkrywców</h1>\n  <nav><a href="#start">Start</a> <a href="#o-nas">O nas</a> <a href="#kontakt">Kontakt</a></nav>\n</header>\n<main>\n  <section class="card">\n    <h2>Poznaj nas!</h2>\n    <p>Lubimy odkrywać nowe miejsca i uczyć się nowych rzeczy.</p>\n  </section>\n</main>\n<footer>Strona szkolnego klubu</footer>`;
const LAYOUT = `<header><h1>Szkolny blog</h1><nav><a href="#">Start</a> <a href="#">Artykuły</a> <a href="#">Kontakt</a></nav></header>\n<div class="layout">\n  <main class="card"><h2>Nowy wpis</h2><p>Witamy na naszym blogu!</p></main>\n  <aside class="card"><h2>Na skróty</h2><p>Ważne informacje</p></aside>\n</div>\n<footer>Projekt szkolny</footer>`;
const IMG = 'krajobraz.svg';
// ETAP 1 — struktura dokumentu
add(0,'Pierwszy dokument HTML','Przyjrzyj się szkieletowi strony. W sekcji `<head>` dodaj `<title>` z tekstem „Moja pierwsza strona”. Zobacz, które elementy dokumentu są już przygotowane.','Każda pełna strona ma część techniczną `head` i widoczną część `body`. `title` to tytuł karty przeglądarki.',
`<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <!-- Tu dodaj tytuł strony -->\n</head>\n<body>\n  <p>Witaj! Ten tekst pochodzi z body.</p>\n</body>\n</html>`,
`<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <title>Moja pierwsza strona</title>\n</head>\n<body>\n  <p>Witaj! Ten tekst pochodzi z body.</p>\n</body>\n</html>`,
[C.doctype('Deklaracja DOCTYPE HTML'),C.lang('pl','Język strony ustawiony na polski'),C.exists('head','Istnieje element head'),C.title('Tytuł strony w head'),C.exists('body','Istnieje element body')],
['Zacznij od `<!DOCTYPE html>`, a następnie otwórz `<html lang="pl">`.','W środku umieść `head` z `title` i `body`.']);
add(0,'Główne obszary strony','Wewnątrz `<body>` dodaj po kolei: `<header>`, `<main>`, `<aside>` i `<footer>`. W nagłówku umieść element `<nav>`.','Uwaga na podobne nazwy: `head` zawiera informacje techniczne o dokumencie, natomiast `header` to widoczny nagłówek strony lub sekcji wewnątrz `body`. `main` oznacza główną treść, `aside` treść poboczną, a `footer` stopkę.',
DOCSTART,
DOCSTART.replace('  <!-- Tutaj dodaj elementy -->','  <header>\n    <nav></nav>\n  </header>\n  <main></main>\n  <aside></aside>\n  <footer></footer>'),
[C.exists('header','Nagłówek header'),C.inside('nav','header','Menu nav wewnątrz header'),C.exists('main','Główna treść main'),C.exists('aside','Panel boczny aside'),C.exists('footer','Stopka footer'),C.order('main','footer','Stopka znajduje się za main')],
['Nazwy tagów to `header`, `nav`, `main`, `aside` i `footer`.','Każdy tag ma otwarcie i zamknięcie, np. `<main></main>`.']);
add(0,'Nawigacja w nagłówku','W elemencie `<nav>` utwórz trzy odnośniki `<a>` z tekstami „Start”, „O nas” i „Kontakt”. Każdy musi mieć niepusty `href`.','Nawigacja zawiera odnośniki do innych stron lub części bieżącej strony. `href="#kontakt"` oznacza link do sekcji na tej samej stronie.',
`<header>\n  <h1>Szkolna strona</h1>\n  <nav>\n    <!-- Dodaj linki -->\n  </nav>\n</header>`,
`<header>\n  <h1>Szkolna strona</h1>\n  <nav>\n    <a href="#start">Start</a>\n    <a href="#onas">O nas</a>\n    <a href="#kontakt">Kontakt</a>\n  </nav>\n</header>`,
[C.many('nav a',3,'Co najmniej trzy linki w menu'),C.allHave('nav a','href','Każdy link ma href'),C.text('nav a','Start','Link Start'),C.text('nav a','O nas','Link O nas'),C.text('nav a','Kontakt','Link Kontakt')],
['Link wygląda tak: `<a href="#start">Start</a>`.']);
add(0,'Artykuł w części głównej','W `<main>` dodaj `<article>`, a w nim nagłówek `<h2>` o treści „Pierwszy wpis” i akapit `<p>` z dowolnym tekstem.','`article` to samodzielna porcja treści, np. wpis blogowy. `h2` jest podtytułem, a `p` — akapitem.',
`<header><h1>Mój blog</h1></header>\n<main>\n  <!-- Tu dodaj artykuł -->\n</main>\n<footer>Do zobaczenia!</footer>`,
`<header><h1>Mój blog</h1></header>\n<main>\n  <article>\n    <h2>Pierwszy wpis</h2>\n    <p>Uczę się budować strony w HTML.</p>\n  </article>\n</main>\n<footer>Do zobaczenia!</footer>`,
[C.inside('article','main','Article wewnątrz main'),C.inside('article h2','main','Nagłówek h2 w artykule'),C.text('article h2','Pierwszy wpis','Tytuł Pierwszy wpis'),C.exists('article p','Akapit w artykule')],
['Wewnątrz main napisz `<article>...</article>`.']);
add(0,'Panel boczny i stopka','Dodaj `<aside>` z tekstem „Ciekawostki” oraz `<footer>` z napisem „Mój blog”. Umieść je po elemencie `<main>`.','`aside` zwykle uzupełnia treść główną, a `footer` może zawierać autora, prawa autorskie lub dodatkowe informacje.',
`<header><h1>Mój blog</h1></header>\n<main><article><h2>Aktualności</h2><p>Pierwszy wpis.</p></article></main>\n<!-- Dodaj aside i footer -->`,
`<header><h1>Mój blog</h1></header>\n<main><article><h2>Aktualności</h2><p>Pierwszy wpis.</p></article></main>\n<aside>Ciekawostki</aside>\n<footer>Mój blog</footer>`,
[C.text('aside','Ciekawostki','Aside z napisem Ciekawostki'),C.text('footer','Mój blog','Footer z napisem Mój blog'),C.order('main','aside','Aside za main'),C.order('aside','footer','Footer za aside')],
['Skorzystaj z `<aside>Ciekawostki</aside>`.']);
add(0,'Mini-projekt: szkielet strony','Zbuduj pełny dokument HTML (z `DOCTYPE`, `lang="pl"` i `title`) oraz obszary: `header` z `nav`, `main` z `article`, `aside`, `footer`.','To podsumowanie pierwszego etapu. Możesz skorzystać z przykładów z poprzednich lekcji, ale układ zbuduj samodzielnie.',
`<!-- Mini-projekt: pełna strona HTML -->`, FULLPAGE,
[C.doctype('Poprawny DOCTYPE'),C.lang('pl','Ustawiony język polski'),C.title('Tytuł w head'),C.inside('nav','header','Nawigacja w header'),C.inside('article','main','Artykuł w main'),C.exists('aside','Panel aside'),C.exists('footer','Stopka footer')],
['Najpierw zbuduj `html`, `head` i `body`.','Wewnątrz body umieść pięć obszarów, przy czym nav wstaw do header, a article do main.']);
// ETAP 2 — tekst
add(1,'Tytuł i akapit','W sekcji `<main>` umieść `<h1>` „Moje hobby” i `<p>` z dowolnym opisem.','`h1` to najważniejszy nagłówek strony. `p` reprezentuje osobny akapit tekstu.',
`<main>\n  <!-- Dodaj tytuł i opis -->\n</main>`,
`<main>\n  <h1>Moje hobby</h1>\n  <p>Moim hobby jest fotografia.</p>\n</main>`,
[C.inside('h1','main','Nagłówek w main'),C.text('h1','Moje hobby','Tytuł Moje hobby'),C.inside('p','main','Akapit w main'),C.custom('Akapit nie jest pusty',d=>!!d.querySelector('main p')?.textContent.trim())],['Użyj `<h1>Moje hobby</h1>` i `<p>...</p>`.']);
add(1,'Podtytuły i sekcje','W `<section>` dodaj nagłówek `<h2>` „Sport” i akapit opisujący sport.','Nagłówki `h1`–`h6` wyznaczają hierarchię. Podsekcje zwykle mają nagłówki niższego poziomu niż główny tytuł.',
`<main>\n  <h1>Moje zainteresowania</h1>\n  <section>\n  </section>\n</main>`,
`<main>\n  <h1>Moje zainteresowania</h1>\n  <section>\n    <h2>Sport</h2>\n    <p>Regularnie jeżdżę na rowerze.</p>\n  </section>\n</main>`,
[C.inside('section h2','main','Nagłówek h2 w sekcji'),C.text('section h2','Sport','Nagłówek Sport'),C.exists('section p','Akapit wewnątrz section')],['Wpisz elementy między `<section>` i `</section>`.']);
add(1,'Wyróżnianie słów','W akapicie użyj `<strong>` do wyróżnienia słowa „ważne” oraz `<em>` do wyróżnienia słowa „ciekawe”.','`strong` podkreśla wagę informacji, a `em` nadaje akcent. To coś więcej niż sam wygląd pogrubienia lub kursywy.',
`<p>To jest ważne i ciekawe ćwiczenie.</p>`,
`<p>To jest <strong>ważne</strong> i <em>ciekawe</em> ćwiczenie.</p>`,
[C.text('p strong','ważne','Słowo ważne w strong'),C.text('p em','ciekawe','Słowo ciekawe w em')],['Otocz słowo znacznikami, np. `<strong>ważne</strong>`.']);
add(1,'Nowa linia i nowy akapit','Utwórz dwa osobne akapity `<p>`. W pierwszym dodaj znacznik `<br>`, który przenosi część tekstu do następnej linii.','`br` łamie linię wewnątrz tej samej wypowiedzi. Dla nowego akapitu lepiej użyć kolejnego `p`.',
`<main>\n  <!-- Dwa akapity i jedno złamanie linii -->\n</main>`,
`<main>\n  <p>Pierwsza linia<br>Druga linia</p>\n  <p>To jest drugi akapit.</p>\n</main>`,
[C.many('main p',2,'Dwa akapity'),C.exists('main p br','Łamanie linii br w akapicie')],['Znacznik `<br>` nie wymaga znacznika zamykającego.']);
add(1,'Hierarchia nagłówków','Dodaj na stronie kolejno nagłówki `<h1>`, `<h2>` i `<h3>`, a pod każdym krótki akapit.','Nie wybieraj numeru nagłówka według wielkości czcionki. Wybieraj go według poziomu informacji, a wygląd ustawisz później w CSS.',
`<main>\n  <!-- Główny tytuł, temat i podtemat -->\n</main>`,
`<main>\n  <h1>Podróże</h1><p>O moich podróżach.</p>\n  <h2>Europa</h2><p>Moje ulubione kraje.</p>\n  <h3>Polska</h3><p>Moje ulubione miasta.</p>\n</main>`,
[C.exists('main h1','Główny h1'),C.exists('main h2','Nagłówek h2'),C.exists('main h3','Nagłówek h3'),C.order('h1','h2','H1 przed h2'),C.order('h2','h3','H2 przed h3'),C.many('main p',3,'Co najmniej trzy akapity')],['Najpierw h1, później h2, a na końcu h3.']);
add(1,'Mini-projekt: opis hobby','Napisz sekcję z `<h1>` „Moje pasje”, dwoma podtytułami `<h2>`, co najmniej dwoma akapitami oraz wyróżnieniami `<strong>` i `<em>`.','Tekst dobrze zorganizowanej strony powinien mieć czytelną strukturę również bez kolorów i stylów.',
`<main>\n  <!-- Opisz dwie swoje pasje -->\n</main>`,
`<main>\n  <h1>Moje pasje</h1>\n  <section><h2>Muzyka</h2><p><strong>Lubię</strong> grać na gitarze.</p></section>\n  <section><h2>Sport</h2><p>Ruch jest <em>ważną</em> częścią dnia.</p></section>\n</main>`,
[C.text('main h1','Moje pasje','Tytuł Moje pasje'),C.many('main h2',2,'Dwa podtytuły'),C.many('main p',2,'Dwa akapity'),C.exists('main strong','Wyróżnienie strong'),C.exists('main em','Wyróżnienie em')],['Zbuduj dwa elementy `<section>` z tytułami `<h2>`.']);
// ETAP 3 — odnośniki, obrazy i listy
add(2,'Pierwszy link','Dodaj odnośnik `<a>` z tekstem „Wikipedia”, prowadzący do `https://pl.wikipedia.org`.','Odnośnik potrzebuje `href`, aby wiedzieć, dokąd kieruje. W podglądzie linki są tylko elementem ćwiczenia — nie musisz ich otwierać.',
`<p>Sprawdź tę stronę:</p>`,
`<p>Sprawdź tę stronę: <a href="https://pl.wikipedia.org">Wikipedia</a></p>`,
[C.text('a','Wikipedia','Tekst linku Wikipedia'),C.attr('a','href','https://pl.wikipedia.org','Prawidłowy adres w href')],['Użyj `<a href="https://pl.wikipedia.org">Wikipedia</a>`.']);
add(2,'Menu z linków','Wewnątrz `<nav>` dodaj trzy linki: „Start”, „Oferta”, „Kontakt”. Każdy niech ma `href` zaczynający się od `#`.','Linki zaczynające się od `#` odsyłają do wskazanego identyfikatora na stronie, np. `href="#oferta"` do `id="oferta"`.',
`<nav>\n  <!-- Linki menu -->\n</nav>`,
`<nav>\n  <a href="#start">Start</a>\n  <a href="#oferta">Oferta</a>\n  <a href="#kontakt">Kontakt</a>\n</nav>`,
[C.many('nav a[href^="#"]',3,'Trzy linki do sekcji'),C.text('nav a','Start','Start'),C.text('nav a','Oferta','Oferta'),C.text('nav a','Kontakt','Kontakt')],['Przykład: `<a href="#oferta">Oferta</a>`.']);
add(2,'Obraz z opisem alternatywnym','Dodaj `<img>` z `src="krajobraz.svg"` i opisem `alt="Góry i jezioro"`.','`src` podaje źródło obrazu. `alt` opisuje go osobom korzystającym z czytników ekranu oraz wtedy, gdy obraz się nie załaduje. Wbudowany obraz `krajobraz.svg` działa offline.',
`<main>\n  <h1>Moja galeria</h1>\n  <!-- Tutaj wstaw obraz -->\n</main>`,
`<main>\n  <h1>Moja galeria</h1>\n  <img src="krajobraz.svg" alt="Góry i jezioro">\n</main>`,
[C.inside('img','main','Obraz w main'),C.attr('main img','src','krajobraz.svg','Źródło krajobraz.svg'),C.attr('main img','alt','Góry i jezioro','Opis alternatywny obrazu')],['`img` nie ma osobnego znacznika zamykającego.','Wstaw `<img src="krajobraz.svg" alt="Góry i jezioro">`.']);
add(2,'Lista nieuporządkowana','Utwórz listę `<ul>` zawierającą trzy elementy `<li>`: „HTML”, „CSS” i „JavaScript”.','`ul` to lista bez numeracji, a `li` to pojedynczy punkt. Lista jest czytelniejsza i bardziej semantyczna niż trzy zwykłe akapity.',
`<h1>Tematy do nauki</h1>`,
`<h1>Tematy do nauki</h1>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>`,
[C.exists('ul','Lista ul'),C.many('ul > li',3,'Trzy punkty li'),C.text('ul li','HTML','Punkt HTML'),C.text('ul li','CSS','Punkt CSS'),C.text('ul li','JavaScript','Punkt JavaScript')],['`ul` to kontener, a każdy punkt otocz `<li>...</li>`.']);
add(2,'Lista numerowana','Utwórz listę `<ol>` z co najmniej trzema krokami przygotowania do lekcji.','`ol` oznacza kolejność kroków. Przeglądarka sama pokaże numery przy elementach `li`.',
`<h1>Plan przygotowania</h1>\n<!-- Dodaj listę kroków -->`,
`<h1>Plan przygotowania</h1>\n<ol>\n  <li>Otwórz edytor</li>\n  <li>Przeczytaj zadanie</li>\n  <li>Napisz kod</li>\n</ol>`,
[C.exists('ol','Lista numerowana ol'),C.many('ol > li',3,'Co najmniej trzy kroki')],['Zamień `ul` na `ol`, jeśli kolejność punktów ma znaczenie.']);
add(2,'Mini-projekt: karta wycieczki','W `<main>` umieść `<h1>` „Wycieczka”, obraz `krajobraz.svg` z niepustym `alt`, listę `<ul>` z trzema punktami i link do `https://pl.wikipedia.org`.','Obraz, lista i link to często spotykane elementy stron opisujących wydarzenie lub produkt.',
`<main>\n  <!-- Stwórz kartę wycieczki -->\n</main>`,
`<main>\n  <h1>Wycieczka</h1>\n  <img src="krajobraz.svg" alt="Górskie jezioro">\n  <p>Co zabrać?</p>\n  <ul><li>Wodę</li><li>Plecak</li><li>Mapę</li></ul>\n  <a href="https://pl.wikipedia.org">Dowiedz się więcej</a>\n</main>`,
[C.text('main h1','Wycieczka','Tytuł Wycieczka'),C.attr('main img','src','krajobraz.svg','Obraz krajobrazu'),C.allHave('main img','alt','Niepusty alt'),C.many('main ul > li',3,'Lista trzech elementów'),C.attr('main a','href','https://pl.wikipedia.org','Link do Wikipedii')],['Po nagłówku wstaw obraz, listę i link.']);
// ETAP 4 — znaczenie elementów
add(3,'Sekcje tematyczne','W `<main>` utwórz dwie sekcje `<section>`. Każda powinna mieć własny nagłówek `<h2>`.','`section` grupuje treści o jednym temacie. Warto nadawać takim sekcjom nagłówki, które opisują ich zawartość.',
`<main>\n  <h1>Gazetka szkolna</h1>\n  <!-- Dwie sekcje -->\n</main>`,
`<main>\n  <h1>Gazetka szkolna</h1>\n  <section><h2>Wydarzenia</h2><p>Aktualności.</p></section>\n  <section><h2>Sport</h2><p>Wyniki zawodów.</p></section>\n</main>`,
[C.many('main section',2,'Dwie sekcje w main'),C.custom('Każda sekcja ma nagłówek h2',d=>{const sections=[...d.querySelectorAll('main section')];return sections.length>=2&&sections.every(s=>!!s.querySelector('h2'));})],['Stwórz dwa fragmenty `<section><h2>Temat</h2></section>`.']);
add(3,'Samodzielne artykuły','Dodaj w `<main>` dwa elementy `<article>`, każdy z `<h2>` oraz `<p>`.','`article` pasuje do samodzielnych wpisów, wiadomości czy recenzji — takich, które mają sens również po wyjęciu z całej strony.',
`<main>\n  <h1>Nowości</h1>\n</main>`,
`<main>\n  <h1>Nowości</h1>\n  <article><h2>Wycieczka</h2><p>W piątek jedziemy w góry.</p></article>\n  <article><h2>Konkurs</h2><p>Zgłoszenia do końca miesiąca.</p></article>\n</main>`,
[C.many('main article',2,'Dwa artykuły'),C.custom('Tytuł w każdym artykule',d=>{const a=[...d.querySelectorAll('main article')];return a.length>=2&&a.every(el=>!!el.querySelector('h2'));}),C.custom('Akapit w każdym artykule',d=>{const a=[...d.querySelectorAll('main article')];return a.length>=2&&a.every(el=>!!el.querySelector('p'));})],['`article` może zawierać nagłówek i zwykły akapit.']);
add(3,'Informacje poboczne','Dodaj `<aside>` poza `<main>`, a wewnątrz niego nagłówek `<h2>` „Czy wiesz, że...?” i akapit.','`aside` mieści treść związaną z głównym tematem, ale niebędącą jego najważniejszą częścią.',
`<main><h1>Życie szkoły</h1><p>Dziś rozmawiamy o nauce.</p></main>`,
`<main><h1>Życie szkoły</h1><p>Dziś rozmawiamy o nauce.</p></main>\n<aside><h2>Czy wiesz, że...?</h2><p>HTML opisuje strukturę strony.</p></aside>`,
[C.exists('aside','Element aside'),C.text('aside h2','Czy wiesz, że','Nagłówek ciekawostki'),C.exists('aside p','Akapit w aside'),C.custom('Aside nie znajduje się wewnątrz main',d=>!!d.querySelector('aside')&&!d.querySelector('main aside'))],['Umieść aside po zamknięciu `</main>`.']);
add(3,'Kontener div i klasa','W `<main>` utwórz kontener `<div class="card">`, a wewnątrz niego nagłówek `<h2>` i akapit `<p>`.','`div` to uniwersalny pojemnik bez własnego znaczenia semantycznego. Przydaje się do grupowania elementów na potrzeby układu i stylowania. Gdy istnieje odpowiedni tag semantyczny, zwykle warto go wybrać.',
`<main>\n  <!-- Tutaj dodaj pojemnik z klasą card -->\n</main>`,
`<main>\n  <div class="card">\n    <h2>Karta ucznia</h2>\n    <p>To jest przykładowa karta.</p>\n  </div>\n</main>`,
[C.inside('div.card','main','Div z klasą card w main'),C.exists('main div.card h2','Nagłówek h2 w karcie'),C.exists('main div.card p','Akapit w karcie')],['Dodaj `<div class="card">...</div>`, a w nim h2 i p.']);
add(3,'Span — fragment tekstu','W akapicie otocz słowo „niebieskie” znacznikiem `<span class="kolor">`.','`span` to neutralny semantycznie znacznik używany wewnątrz tekstu. Klasa CSS pozwoli później zmienić wygląd tego jednego fragmentu. `strong` i `em` mają dodatkowo znaczenie, którego sam span nie nadaje.',
`<p>Moje ulubione niebieskie buty.</p>`,
`<p>Moje ulubione <span class="kolor">niebieskie</span> buty.</p>`,
[C.text('p span.kolor','niebieskie','Słowo niebieskie wewnątrz span'),C.exists('p span[class="kolor"]','Span posiada klasę kolor')],['Otocz tylko jedno słowo: `<span class="kolor">niebieskie</span>`.']);
add(3,'Mini-projekt: semantyczny blog','Zbuduj stronę z `<header>` zawierającym `<nav>`, `<main>` z dwiema sekcjami `<article>`, a także `<aside>` i `<footer>`.','Semantyczny HTML ułatwia czytanie kodu, korzystanie z czytników ekranu i utrzymanie strony.',
`<!-- Twoja strona z aktualnościami -->`,
`<header><h1>Szkolne newsy</h1><nav><a href="#">Start</a></nav></header>\n<main>\n  <article><h2>Sport</h2><p>Wyniki zawodów.</p></article>\n  <article><h2>Nauka</h2><p>Nowe zajęcia.</p></article>\n</main>\n<aside><h2>Ogłoszenia</h2><p>Dodatkowe informacje.</p></aside>\n<footer>Szkolne newsy</footer>`,
[C.inside('nav','header','Nav w header'),C.many('main article',2,'Dwa artykuły w main'),C.many('main article h2',2,'Dwa tytuły artykułów'),C.exists('aside','Treść poboczna aside'),C.exists('footer','Stopka strony')],['Rozpocznij od header, potem main z dwoma article, na końcu aside i footer.']);
// ETAP 5 — formularze
add(4,'Pierwszy formularz','Utwórz `<form>` zawierający pole `<input>` i przycisk `<button>Wyślij</button>`.','Formularze pozwalają użytkownikowi wpisywać i wysyłać dane. W tym kursie ich wysyłanie jest zablokowane w podglądzie.',
`<h1>Kontakt</h1>\n<!-- Formularz -->`,
`<h1>Kontakt</h1>\n<form>\n  <input type="text">\n  <button type="submit">Wyślij</button>\n</form>`,
[C.exists('form','Element form'),C.exists('form input','Pole input'),C.text('form button','Wyślij','Przycisk Wyślij')],['Form otwiera się przez `<form>` i zamyka przez `</form>`.']);
add(4,'Etykieta dla pola','Dodaj pole tekstowe `<input id="imie">` i skojarzoną z nim etykietę `<label for="imie">Imię</label>` w istniejącym formularzu.','Etykieta `label` mówi, do czego służy pole. `for` musi wskazywać dokładnie ten sam identyfikator co `id` pola.',
`<form>\n  <!-- Etykieta i pole tekstowe -->\n</form>`,
`<form>\n  <label for="imie">Imię</label>\n  <input id="imie" type="text">\n</form>`,
[C.attr('form input','id','imie','Pole ma id=imie'),C.attr('form label','for','imie','Etykieta wskazuje id=imie'),C.text('form label','Imię','Etykieta Imię'),C.labeled('Etykieta jest faktycznie połączona z polem')],['Połącz `label for="imie"` z `input id="imie"`.']);
add(4,'Adres e-mail','Dodaj pole `<input>` typu `email` z etykietą „E-mail” i `id="email"`.','`type="email"` informuje przeglądarkę, jakiego rodzaju danych się spodziewać i włącza podstawowe sprawdzanie adresu.',
`<form>\n  <!-- Pole email -->\n</form>`,
`<form>\n  <label for="email">E-mail</label>\n  <input id="email" type="email">\n</form>`,
[C.attr('form input','type','email','Typ pola email'),C.attr('form input','id','email','Id pola email'),C.attr('form label','for','email','Label powiązany z polem'),C.text('label','E-mail','Widoczny opis E-mail')],['Napisz `<input id="email" type="email">`.']);
add(4,'Wymagane pole','Dodaj do formularza pole tekstowe z atrybutem `required`. Pole powinno mieć etykietę „Nazwisko”.','Atrybut `required` oznacza, że użytkownik musi wypełnić pole przed wysłaniem formularza.',
`<form>\n  <label for="nazwisko">Nazwisko</label>\n  <input id="nazwisko" type="text">\n</form>`,
`<form>\n  <label for="nazwisko">Nazwisko</label>\n  <input id="nazwisko" type="text" required>\n</form>`,
[C.exists('input[required]','Pole wymagane required'),C.attr('input[required]','id','nazwisko','Wymagane pole nazwisko'),C.labeled('Pole ma etykietę')],['Dopisz samo słowo `required` wewnątrz otwierającego tagu input.']);
add(4,'Wiadomość wielowierszowa','Dodaj do formularza `<textarea id="wiadomosc">` oraz etykietę „Wiadomość” ze zgodnym `for`.','`textarea` pozwala wpisać wiele linii tekstu. W odróżnieniu od `input` ma osobny znacznik zamykający.',
`<form>\n  <!-- Pole na długą wiadomość -->\n</form>`,
`<form>\n  <label for="wiadomosc">Wiadomość</label>\n  <textarea id="wiadomosc" rows="4"></textarea>\n</form>`,
[C.exists('form textarea','Pole textarea'),C.attr('form textarea','id','wiadomosc','Id wiadomość'),C.attr('form label','for','wiadomosc','Label powiązany z textarea'),C.text('label','Wiadomość','Opis Wiadomość')],['Użyj `<textarea id="wiadomosc"></textarea>`.']);
add(4,'Mini-projekt: formularz kontaktowy','Zbuduj `<form>` z oznaczonym etykietą polem `email`, listą `<select>` zawierającą co najmniej dwie opcje `<option>`, polem `<textarea>` i przyciskiem `type="submit"`.','W prawdziwej aplikacji HTML określa strukturę formularza, a wysłanie i obsługa danych wymagają dodatkowego rozwiązania po stronie aplikacji.',
`<h1>Kontakt z nami</h1>\n<!-- Wstaw formularz -->`,
`<h1>Kontakt z nami</h1>\n<form>\n  <label for="email">E-mail</label>\n  <input id="email" type="email" required>\n  <label for="temat">Temat</label>\n  <select id="temat"><option>Pytanie</option><option>Opinia</option></select>\n  <label for="tresc">Wiadomość</label>\n  <textarea id="tresc"></textarea>\n  <button type="submit">Wyślij</button>\n</form>`,
[C.exists('form','Formularz'),C.exists('form input[type="email"]','Pole email'),C.exists('form select','Lista rozwijana select'),C.many('form select option',2,'Co najmniej dwie opcje'),C.exists('form textarea','Pole wiadomości'),C.exists('form button[type="submit"]','Przycisk wysyłania'),C.allHave('form input','id','Input ma id')],['W select umieść np. `<option>Pytanie</option>`.','Dodaj `<button type="submit">Wyślij</button>` na końcu form.']);
// ETAP 6 — CSS: widoczne zmiany
cssTask(5,'Pierwszy kolor','W zakładce CSS ustaw kolor tekstu wszystkich nagłówków `<h1>` na `#2563eb`.','CSS opisuje wygląd. Reguła ma selektor, nawiasy klamrowe i deklarację, np. `h1 { color: blue; }`.',
SMALLSITE,`/* Ustaw kolor nagłówka h1 */\nh1 {\n  \n}`,`h1 {\n  color: #2563eb;\n}`,
[C.style('h1','color','rgb(37, 99, 235)','Nagłówek h1 ma kolor #2563eb')],['Wewnątrz h1 wpisz `color: #2563eb;`.']);
cssTask(5,'Kolor tła','Ustaw dla `<main>` właściwość `background-color` na `#eff6ff`.','`color` zmienia kolor tekstu, a `background-color` kolor tła elementu.',
SMALLSITE,`main {\n  /* kolor tła */\n}`,`main {\n  background-color: #eff6ff;\n}`,
[C.style('main','background-color','rgb(239, 246, 255)','Tło main ma kolor #eff6ff')],['Użyj `background-color: #eff6ff;`.']);
cssTask(5,'Wielkość czcionki','Ustaw wielkość tekstu we wszystkich `<p>` na `20px`.','`font-size` ustala rozmiar liter. `px` oznacza piksele CSS. Dzięki selektorowi p zmiana dotknie wszystkich akapitów.',
SMALLSITE,`/* Zmień rozmiar akapitów */`, `p {\n  font-size: 20px;\n}`,
[C.style('p','font-size','20px','Akapity mają font-size 20px')],['Przykład składni: `p { font-size: 20px; }`.']);
cssTask(5,'Rodzina czcionek','Dla całego `<body>` ustaw `font-family: Arial, sans-serif`.','Zapis z przecinkiem podaje listę preferowanych czcionek. Jeśli Arial jest niedostępny, przeglądarka użyje zamiennika sans-serif.',
SMALLSITE,`body {\n  /* typ czcionki */\n}`,`body {\n  font-family: Arial, sans-serif;\n}`,
[C.style('body','font-family',{contains:'Arial'},'Body używa rodziny Arial')],['Ustaw `font-family: Arial, sans-serif;` wewnątrz reguły body.']);
cssTask(5,'Odstępy: padding i margin','Ustaw dla elementu `<section>` `padding: 24px` i `margin: 16px`.','`padding` to przestrzeń wewnątrz obramowania, a `margin` — odstęp na zewnątrz elementu.',
SMALLSITE,`section {\n  /* marginesy i odstępy */\n}`,`section {\n  padding: 24px;\n  margin: 16px;\n}`,
[C.style('section','padding-top','24px','Wewnętrzny odstęp 24px'),C.style('section','margin-top','16px','Zewnętrzny margines 16px')],['Dopisz `padding: 24px;` oraz `margin: 16px;`.']);
cssTask(5,'Klasy i zaokrąglenia','Dla elementów z klasą `.card` ustaw obramowanie `2px solid #7c83ff` oraz `border-radius: 12px`.','Kropka przed nazwą oznacza klasę CSS. Klasa `.card` pasuje do HTML `class="card"`. Jeden styl może objąć wiele elementów.',
SMALLSITE,`.card {\n  /* ramka karty */\n}`,`.card {\n  border: 2px solid #7c83ff;\n  border-radius: 12px;\n}`,
[C.style('.card','border-top-width','2px','Obramowanie szerokości 2px'),C.style('.card','border-top-style','solid','Linia obramowania ciągła'),C.style('.card','border-top-color','rgb(124, 131, 255)','Kolor obramowania'),C.style('.card','border-top-left-radius','12px','Zaokrąglenie 12px')],['Selektor to `.card`, a właściwości to `border` i `border-radius`.']);
// ETAP 7 — Flexbox, Grid, box model
cssTask(6,'Flexbox — elementy w rzędzie','Ustaw dla `<nav>` `display: flex`, aby linki znajdowały się w jednym rzędzie.','Flexbox ułatwia ustawianie elementów w linii lub kolumnie. Jego podstawą jest `display: flex` na kontenerze.',
SMALLSITE.replaceAll('<a href=', '<a style="display: block" href='),`nav {\n  /* Ustaw flex */\n}`,`nav {\n  display: flex;\n}`,
[C.style('nav','display','flex','Nawigacja używa Flexboxa')],['`nav { display: flex; }`.']);
cssTask(6,'Gap — odstęp między elementami','W `<nav>` ustaw `display: flex` oraz `gap: 18px`.','`gap` tworzy odstępy pomiędzy elementami Flexboxa lub Grida. Jest często wygodniejszy niż marginesy na każdym elemencie.',
SMALLSITE,`nav {\n  /* flex i odstępy */\n}`,`nav {\n  display: flex;\n  gap: 18px;\n}`,
[C.style('nav','display','flex','Nawigacja jest flex'),C.style('nav','column-gap','18px','Odstęp 18px między linkami')],['Dodaj dwie deklaracje: `display: flex;` i `gap: 18px;`.']);
cssTask(6,'Wyrównanie w Flexboxie','W `<nav>` ustaw `display: flex` i `justify-content: space-between`.','`justify-content` określa rozmieszczenie elementów wzdłuż głównej osi Flexboxa. `space-between` rozsuwa je ku brzegom.',
SMALLSITE,`nav {\n  /* rozmieszczenie linków */\n}`,`nav {\n  display: flex;\n  justify-content: space-between;\n}`,
[C.style('nav','display','flex','Nawigacja jest flex'),C.style('nav','justify-content','space-between','Linki rozmieszczone przez space-between')],['Użyj właściwości `justify-content: space-between;`.']);
cssTask(6,'Grid — dwie kolumny','Dla `.layout` ustaw `display: grid` i `grid-template-columns: 2fr 1fr`.','CSS Grid świetnie nadaje się do układów wielokolumnowych. `2fr 1fr` rozdziela wolne miejsce w proporcji 2:1.',
LAYOUT,`.layout {\n  /* dwie kolumny */\n}`,`.layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n}`,
[C.style('.layout','display','grid','Kontener używa CSS Grid'),C.custom('Dwie kolumny, pierwsza dwa razy szersza',(_d,views)=>hasTwoToOneColumns(views[700]))],['Zacznij od `.layout { display: grid; grid-template-columns: 2fr 1fr; }`.']);
cssTask(6,'Odstępy w Gridzie','Stwórz układ `.layout` z `display: grid`, `grid-template-columns: 2fr 1fr` i `gap: 20px`.','W Gridzie `gap` działa między wierszami i kolumnami. Dzięki temu panel boczny nie styka się z główną treścią.',
LAYOUT,`.layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  /* odstęp */\n}`,`.layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 20px;\n}`,
[C.style('.layout','display','grid','Kontener grid'),C.custom('Dwie kolumny w proporcji 2:1',(_d,views)=>hasTwoToOneColumns(views[700])),C.style('.layout','column-gap','20px','Odstęp kolumn 20px'),C.style('.layout','row-gap','20px','Odstęp wierszy 20px')],['Wpisz `gap: 20px;` w regule .layout.']);
cssTask(6,'Szerokość i wyśrodkowanie','Wyśrodkuj `.container`, ustawiając `max-width: 800px`, `margin-left: auto` i `margin-right: auto`.','`max-width` ogranicza szerokość dużych elementów. Automatyczne marginesy poziome mogą wyśrodkować blok o ograniczonej szerokości.',
`<div class="container"><h1>Moja strona</h1><p>Treść nie powinna być zbyt szeroka.</p></div>`,
`.container {\n  /* ogranicz i wyśrodkuj */\n}`,`.container {\n  max-width: 800px;\n  margin-left: auto;\n  margin-right: auto;\n}`,
[C.style('.container','max-width','800px','Maksymalna szerokość 800px'),C.cssRule(/margin-left:\s*auto/i,'Automatyczny lewy margines'),C.cssRule(/margin-right:\s*auto/i,'Automatyczny prawy margines')],['Ustaw `max-width: 800px` i dwa marginesy o wartości `auto`.']);
// ETAP 8 — różne ekrany i projekt końcowy
cssTask(7,'Obraz dopasowany do ekranu','Ustaw dla `<img>` `max-width: 100%` oraz `height: auto`, aby obraz nie wychodził poza kontener i zachowywał proporcje.','Obrazy z szerokością ograniczoną do 100% kontenera lepiej dostosowują się do małych ekranów.',
`<main><h1>Moje zdjęcie</h1><img src="krajobraz.svg" alt="Górski krajobraz" width="850"></main>`,
`img {\n  /* responsywny obraz */\n}`,`img {\n  max-width: 100%;\n  height: auto;\n}`,
[C.style('img','max-width','100%','Obraz ma max-width 100%'),C.cssRule(/height:\s*auto/i,'Wysokość obrazu jest automatyczna')],['Dodaj `max-width: 100%;` oraz `height: auto;`.']);
cssTask(7,'Efekt po najechaniu','Zdefiniuj regułę `a:hover`, która ustawia `color: tomato`. Potem najedź kursorem na link w podglądzie.','Pseudoklasa `:hover` opisuje stan elementu po najechaniu myszą. Na urządzeniach dotykowych taki stan nie zawsze jest dostępny.',
`<nav><a href="#">Najedź na mnie</a></nav>`,
`/* Kolor linku po najechaniu */`,
`a:hover {\n  color: tomato;\n}`,
[C.cssRule(/a:hover\s*\{[^}]*color:\s*(tomato|rgb\(255,\s*99,\s*71\))/i,'Poprawna reguła a:hover zmieniająca kolor')],['Zapisz `a:hover { color: tomato; }`.']);
cssTask(7,'Model pudełkowy','Ustaw `.card` właściwości `box-sizing: border-box`, `width: 250px` oraz `padding: 20px`.','`border-box` sprawia, że zadana szerokość zawiera również padding i obramowanie. To ułatwia projektowanie układu.',
`<div class="card"><h2>Wizytówka</h2><p>Moja pierwsza karta.</p></div>`,
`.card {\n  /* rozmiar i odstęp wewnętrzny */\n}`,`.card {\n  box-sizing: border-box;\n  width: 250px;\n  padding: 20px;\n}`,
[C.style('.card','box-sizing','border-box','Model border-box'),C.style('.card','width','250px','Szerokość całkowita 250px'),C.style('.card','padding-left','20px','Wewnętrzny odstęp 20px')],['Dodaj trzy deklaracje: box-sizing, width i padding.']);
cssTask(7,'Media query — jedna kolumna','Dodaj regułę `@media (max-width: 600px)`, która ustawia `.layout { grid-template-columns: 1fr; }`. Porównaj podgląd „Komputer” i „Telefon”.','Media query pozwala stosować inne style zależnie od szerokości ekranu. Szeroki układ może mieć dwie kolumny, a wąski jedną.',
LAYOUT,
`.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }`,
`.layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 20px;\n}\n@media (max-width: 600px) {\n  .layout { grid-template-columns: 1fr; }\n}`,
[C.cssMedia('W kodzie jest reguła @media'),C.custom('Układ ma dwie kolumny przy 601 px',(_d,views)=>hasTwoToOneColumns(views[601])),C.custom('Układ ma jedną kolumnę przy 600 px',(_d,views)=>gridTracks(views[600],'.layout','Columns').length===1)],['Na końcu CSS napisz `@media (max-width: 600px) { ... }`.','Wewnątrz media query powtórz selektor .layout i ustaw `grid-template-columns: 1fr;`.']);
cssTask(7,'Menu na telefon','Dla `.menu` ustaw `display: flex`. W `@media (max-width: 600px)` ustaw `flex-direction: column`, aby na małym ekranie linki układały się pionowo.','`flex-direction: column` zmienia kierunek z poziomego na pionowy. To prosty sposób dostosowania menu do telefonu.',
`<nav class="menu"><a href="#">Start</a><a href="#">Galeria</a><a href="#">Kontakt</a></nav>`,
`.menu { display: flex; gap: 12px; }`,
`.menu { display: flex; gap: 12px; }\n@media (max-width: 600px) {\n  .menu { flex-direction: column; }\n}`,
[C.cssMedia('W kodzie jest reguła @media'),C.style('.menu','display','flex','Menu używa Flexboxa'),C.custom('Menu jest poziome przy 601 px',(_d,views)=>hasMenuDirection(views[601],'row')),C.custom('Menu jest pionowe przy 600 px',(_d,views)=>hasMenuDirection(views[600],'column'))],['Umieść `.menu { flex-direction: column; }` wewnątrz media query.']);
add(7,'Projekt końcowy: własna witryna','Zbuduj w HTML stronę z `header` i `nav` (minimum 2 linki), `main` z `article`, obrazem `krajobraz.svg` i opisem `alt`, oraz `aside` i `footer`. W CSS ustaw układ `.layout` jako Grid z dwiema kolumnami, `gap: 16px`, kolor tła dla `body` `#f8fafc` i media query `max-width: 600px` przełączające Grid na jedną kolumnę.','To finał kursu. Przełączaj zakładki HTML i CSS, żeby połączyć semantyczną strukturę z responsywnym wyglądem. Nie musisz przepisywać identycznego tekstu — liczy się poprawny efekt.',
`<header>\n  <h1>Szkolny magazyn</h1>\n  <!-- Tu nawigacja -->\n</header>\n<div class="layout">\n  <main>\n    <!-- Artykuł i obraz -->\n  </main>\n  <!-- Panel boczny -->\n</div>\n<!-- Stopka -->`,
`<header>\n  <h1>Szkolny magazyn</h1>\n  <nav><a href="#start">Start</a> <a href="#kontakt">Kontakt</a></nav>\n</header>\n<div class="layout">\n  <main>\n    <article>\n      <h2>Nasza wycieczka</h2>\n      <p>Wspominamy szkolną wyprawę.</p>\n      <img src="krajobraz.svg" alt="Jezioro między górami">\n    </article>\n  </main>\n  <aside><h2>Warto przeczytać</h2><p>Polecane artykuły.</p></aside>\n</div>\n<footer>Szkolny magazyn</footer>`,
[C.inside('nav','header','Menu nav wewnątrz header'),C.many('nav a[href]',2,'Dwa linki w menu'),C.inside('article','main','Artykuł w main'),C.exists('main article img','Obraz w artykule'),C.allHave('main article img','alt','Obraz posiada opis alt'),C.exists('aside','Panel aside'),C.exists('footer','Stopka footer'),C.style('.layout','display','grid','Układ jest CSS Grid'),C.style('.layout','column-gap','16px','Odstęp w Gridzie 16px'),C.style('body','background-color','rgb(248, 250, 252)','Kolor tła body'),C.cssMedia('Reguła responsywna @media'),C.custom('Dwie kolumny przy 601 px',(_d,views)=>gridTracks(views[601],'.layout','Columns').length===2),C.custom('Jedna kolumna przy 600 px',(_d,views)=>gridTracks(views[600],'.layout','Columns').length===1)],
['Zacznij od kodu HTML: nav, article z obrazem, aside i footer.','CSS: `.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; }`.','Dodaj media query z `grid-template-columns: 1fr;` dla .layout.'],
{mode:'both',starterCSS:`/* Twój CSS */`,answerCSS:`body { font-family: Arial, sans-serif; background-color: #f8fafc; }\nheader, footer { padding: 16px; background: #e0e7ff; }\nnav { display: flex; gap: 16px; }\n.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; padding: 16px; }\nmain, aside { padding: 16px; background: white; border-radius: 12px; }\nimg { max-width: 100%; height: auto; }\n@media (max-width: 600px) {\n  .layout { grid-template-columns: 1fr; }\n}`});
// Każde ćwiczenie ma osobną mini-lekcję teoretyczną.
const THEORY = [{"what":"Strona internetowa jest dokumentem HTML. Przeglądarka odczytuje jego znaczniki (tagi), aby wiedzieć, co jest treścią, a co informacją o stronie. Dokument zwykle zaczyna się od `<!DOCTYPE html>` i ma dwa obszary: `head` oraz `body`. Wiele znaczników występuje parami: otwierający `<p>` i zamykający `<\/p>`. Są też znaczniki puste, które nie obejmują treści — np. `<br>` (nowa linia) i `<hr>` (przerwa tematyczna). W HTML zapisujemy je bez osobnego znacznika zamykającego: `<br>`, a nie `<br><\/br>`. Zapis `<br />` także jest dopuszczalny, ale ukośnik nie jest potrzebny.","example":"<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Moja strona<\/title>\n<\/head>\n<body>\n  <p>To zobaczysz na stronie!<\/p>\n<\/body>\n<\/html>","steps":["`<html lang=\"pl\">` obejmuje dokument; `lang` określa język treści.","`<head>` przechowuje informacje techniczne, np. kodowanie znaków i tytuł karty.","`<body>` zawiera treść wyświetlaną na stronie — tekst, obrazy, menu i formularze."],"tip":"`<title>` NIE pojawia się na powierzchni strony: w prawdziwej karcie przeglądarki to nazwa karty. W tym kursie pasek „Tytuł karty” nad podglądem pokazuje tę samą informację. Po zmianie tytułu kliknij „Tylko podgląd” i zobacz, co pojawi się na pasku.","extra":"Dodaj do `<body>` np. `<p>Witaj!<\/p>` i kliknij „Tylko podgląd”. Tekst powinien się wyświetlić."},{"what":"Nazwy `<head>` i `<header>` są podobne, ale oznaczają zupełnie inne rzeczy. `<head>` to niewidoczna część dokumentu z informacjami dla przeglądarki, a `<header>` to nagłówek strony lub konkretnej sekcji — jego zawartość widzimy na stronie. `<header>` umieszczamy wewnątrz `<body>`, a nie wewnątrz `<head>`. Znaczniki semantyczne mówią, jaką rolę pełni dany fragment strony. Na przykład `header` oznacza nagłówek, a `nav` oznacza nawigację. Więcej o doborze znaczników dowiesz się w dziale „Semantyka HTML”.","example":"<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Szkolna strona<\/title>\n<\/head>\n<body>\n  <header>\n    <h1>Szkolna strona<\/h1>\n    <nav>Tu będzie menu<\/nav>\n  <\/header>\n  <main>Najważniejsza treść<\/main>\n  <aside>Treść dodatkowa<\/aside>\n  <footer>Informacje w stopce<\/footer>\n<\/body>\n<\/html>","steps":["`<head>` stoi przed `<body>`. Przechowuje np. `<title>` (nazwę karty przeglądarki) i `<meta>` (informacje techniczne). Nie wyświetla nagłówka na stronie.","`<header>` znajduje się wewnątrz `<body>`. Można w nim umieścić widoczny tytuł `<h1>`, logo lub menu `<nav>`.","`<title>` w `<head>` nazywa kartę przeglądarki; `<h1>` w `<header>` to nagłówek, który czytelnik zobaczy na stronie.","`<nav>` grupuje linki; `<main>` zawiera główną treść; `<aside>` — informacje dodatkowe; `<footer>` — stopkę."],"tip":"Nie pomyl `<head>` z `<header>`! Błędne jest `<head><header>...<\/header><\/head>`. Poprawnie: `<head>...<\/head><body><header>...<\/header><\/body>`. Same tagi nie ustawiają kolorów ani kolumn — tym zajmie się CSS.","extra":"Na jednej stronie mamy zazwyczaj jeden `<head>`, ale możemy mieć wiele `<header>` — np. jeden dla całej strony i kolejne jako nagłówki poszczególnych artykułów."},{"what":"Menu nawigacyjne budujemy za pomocą `nav`. W jego wnętrzu umieszczamy linki `a` (od angielskiego „anchor”). Link działa dzięki atrybutowi `href`, w którym zapisujemy adres docelowy. Atrybut wpisujemy wewnątrz otwierającego znacznika.","example":"<nav>\n  <a href=\"#start\">Start<\/a>\n  <a href=\"#onas\">O nas<\/a>\n  <a href=\"#kontakt\">Kontakt<\/a>\n<\/nav>","steps":["Ogólny zapis atrybutu to `nazwa=\"wartość\"`, np. `href=\"#start\"`.","Tekst widoczny dla odbiorcy umieszczamy między `<a>` i `<\/a>`.","`href=\"#kontakt\"` szuka elementu z `id=\"kontakt\"` w tym dokumencie."],"tip":"Każdy element `<a>` musi być prawidłowo zamknięty przez `<\/a>`.","extra":"Inne miejsca docelowe: `href=\"podstrona.html\"` (inny plik), `href=\"https://example.com\"` (zewnętrzna strona), `href=\"mailto:ania@example.com\"` (e-mail)."},{"what":"Artykuł `article` to treść, która może mieć sens także samodzielnie, na przykład wpis blogowy. W jego środku możesz zagnieżdżać kolejne elementy: tytuł `h2` i akapit `p`. Zagnieżdżanie przypomina pudełka umieszczone jedno w drugim.","example":"<main>\n  <article>\n    <h2>Pierwszy wpis<\/h2>\n    <p>Witaj na moim blogu.<\/p>\n  <\/article>\n<\/main>","steps":["Znacznik wewnętrzny musi zostać zamknięty przed zewnętrznym.","Poprawnie: `<article><p>Tekst<\/p><\/article>`.","Niepoprawnie: `<article><p>Tekst<\/article><\/p>`."],"tip":"Wcięcia nie są obowiązkowe dla przeglądarki, ale znacznie ułatwiają czytanie kodu.","extra":""},{"what":"Po `main` często pojawia się `aside`, czyli dodatkowy panel z informacjami powiązanymi z treścią, oraz `footer`, czyli stopka. Są to znaczniki semantyczne: podpowiadają, jakie znaczenie ma treść, ale nie narzucają jej wyglądu.","example":"<main>\n  <p>Główna treść<\/p>\n<\/main>\n<aside>Ciekawostki<\/aside>\n<footer>Autor: Ola<\/footer>","steps":["`aside` pasuje np. do ciekawostek lub linków dodatkowych.","`footer` może zawierać autora, kontakt lub datę aktualizacji.","Kolejność znaczników w kodzie ma znaczenie przy wyświetlaniu treści."],"tip":"Do umieszczania panelu z boku wykorzystamy później CSS Grid lub Flexbox.","extra":""},{"what":"Pora połączyć poznane znaczniki w jeden dokument. Pełna strona ma szkielet `html`, `head` i `body`, a w części widocznej znajdują się obszary semantyczne. Nie ma jednej obowiązkowej treści — ważna jest poprawna struktura i zagnieżdżanie.","example":"<!DOCTYPE html>\n<html lang=\"pl\">\n<head><title>Blog<\/title><\/head>\n<body>\n  <header><nav>Menu<\/nav><\/header>\n  <main><article>Wpis<\/article><\/main>\n  <aside>Linki<\/aside>\n  <footer>Stopka<\/footer>\n<\/body>\n<\/html>","steps":["Najpierw sprawdź znacznik `<title>` w `head`.","Potem upewnij się, że cała widoczna treść jest wewnątrz `<body>`.","Otwieraj i zamykaj znaczniki w odwrotnej kolejności niż je otwierasz."],"tip":"Zanim sprawdzisz odpowiedź, skorzystaj z podglądu i zobacz, czy widać zamierzony układ treści.","extra":""},{"what":"Nagłówki i akapity to podstawa każdej czytelnej strony. `h1` oznacza główny tytuł, natomiast `p` — zwykły akapit. W przeciwieństwie do samego pogrubienia, nagłówek niesie informację o znaczeniu tekstu.","example":"<main>\n  <h1>Moje hobby<\/h1>\n  <p>Lubię rysować i jeździć na rowerze.<\/p>\n<\/main>","steps":["Tekst nagłówka umieszcza się pomiędzy `<h1>` i `<\/h1>`.","Akapit zaczyna się od `<p>` i kończy `<\/p>`.","Na początku nauki pamiętaj: `h1` oznacza tytuł najważniejszy, nie tylko największe litery."],"tip":"Jeśli wstawisz tekst do `head`, nie będzie zwykłą treścią widoczną w `body`.","extra":""},{"what":"Długi tekst warto podzielić na tematy. Znacznik `section` tworzy sekcję, a `h2` oznacza tytuł poziomu drugiego, podporządkowany `h1`. W każdej sekcji możesz dodać akapity opisujące dany temat.","example":"<main>\n  <h1>Moje zainteresowania<\/h1>\n  <section>\n    <h2>Sport<\/h2>\n    <p>Gram w siatkówkę.<\/p>\n  <\/section>\n<\/main>","steps":["`section` grupuje treść o wspólnym temacie.","W tej lekcji jej nagłówkiem będzie `h2`.","Zwróć uwagę na poprawne domknięcie `<\/section>` po zawartości."],"tip":"Nie twórz sekcji dla każdego pojedynczego słowa. Sekcja powinna mieć własny sensowny temat.","extra":""},{"what":"Niektóre słowa wymagają podkreślenia znaczenia. `strong` sygnalizuje ważną informację, a `em` akcent wypowiedzi. Przeglądarki zazwyczaj pokazują je pogrubieniem lub kursywą, ale ich podstawową rolą jest znaczenie tekstu.","example":"<p>To jest <strong>ważne<\/strong>\ni <em>ciekawe<\/em> ćwiczenie.<\/p>","steps":["Otwórz `strong` tuż przed ważnym słowem i zamknij zaraz po nim.","`em` działa podobnie, ale zaznacza akcent.","Możesz używać tych znaczników wewnątrz akapitu."],"tip":"Dla samej zmiany koloru lub wielkości czcionki użyjemy później CSS.","extra":""},{"what":"Nowy akapit i nowa linia nie oznaczają tego samego. Znacznik `p` wyznacza oddzielny fragment tekstu. `br` łamie linię w środku bieżącej wypowiedzi — jest to znacznik pusty, więc nie zapisuje się do niego `<\/br>`.","example":"<p>Pierwsza linia<br>Druga linia<\/p>\n<p>To osobny akapit.<\/p>","steps":["Nowy `p` twórz, kiedy zaczynasz nową myśl.","`br` stosuj np. w adresach lub krótkich wierszach.","Po `br` tekst nadal należy do tego samego akapitu."],"tip":"Nie używaj wielu `br` do robienia dużych odstępów. Później nauczysz się `margin` i `padding`.","extra":""},{"what":"Nagłówki HTML tworzą hierarchię od `h1` do `h6`. Nie chodzi tylko o rozmiar czcionki: poziomy pokazują, które tematy są nadrzędne, a które stanowią podtematy. Dobrze uporządkowana strona przypomina konspekt wypracowania.","example":"<h1>Podróże<\/h1>\n<h2>Europa<\/h2>\n<h3>Polska<\/h3>\n<p>Moje ulubione miejsca.<\/p>","steps":["`h1` to główny temat.","`h2` to dział, a `h3` to poddział.","Nie przeskakuj poziomów bez potrzeby — np. bezpośrednio z `h1` na `h4`."],"tip":"Wygląd nagłówków zmienisz za pomocą CSS, więc nie dobieraj ich tylko po wielkości.","extra":""},{"what":"W tym projekcie połączysz tytuł, podtytuły, akapity i semantyczne wyróżnienia. Spróbuj napisać coś o własnych zainteresowaniach, zamiast kopiować gotową treść. Ważne jest, by kod jasno pokazywał strukturę tekstu.","example":"<main>\n  <h1>Moje pasje<\/h1>\n  <section>\n    <h2>Muzyka<\/h2>\n    <p>To <strong>ważne<\/strong> hobby.<\/p>\n  <\/section>\n  <section>\n    <h2>Sport<\/h2>\n    <p>Jest <em>ciekawy<\/em>.<\/p>\n  <\/section>\n<\/main>","steps":["Utwórz jeden nagłówek `h1`.","Rozdziel tematy na dwa nagłówki `h2` i dwa akapity.","Użyj po jednym `strong` i `em` wewnątrz tekstu."],"tip":"Wcięcia i czytelne nowe linie ułatwią znalezienie błędów składni.","extra":""},{"what":"Link, czyli odnośnik, tworzymy za pomocą elementu `a`. Skrót pochodzi od „anchor”. Użytkownik widzi tekst między tagami, a przeglądarka odczytuje miejsce docelowe z atrybutu `href`. Atrybut zapisujemy w tagu otwierającym w postaci `nazwa=\"wartość\"`.","example":"<a href=\"https://pl.wikipedia.org\">Wikipedia<\/a>\n\n<a href=\"#kontakt\">Do sekcji<\/a>\n<a href=\"o-mnie.html\">Inny plik<\/a>\n<a href=\"mailto:ola@example.com\">Wyślij e-mail<\/a>\n\n<section id=\"kontakt\">Kontakt<\/section>","steps":["`https://...` oznacza pełny adres zewnętrznej witryny.","`#kontakt` prowadzi do elementu o `id=\"kontakt\"` w tej samej stronie.","`o-mnie.html` prowadzi do innego pliku; `mailto:` rozpoczyna pisanie e-maila."],"tip":"Uważaj na dwukropek w `https:` i `mailto:` oraz na `=` i cudzysłowy w `href=\"...\"`. W podglądzie przejścia są wyłączone, żeby nie opuścić ćwiczenia.","extra":"Adres może też prowadzić do podstrony w katalogu, np. `href=\"lekcje/temat.html\"` albo do sekcji na innej stronie: `href=\"o-mnie.html#kontakt\"`."},{"what":"Menu nawigacyjne to grupa linków w elemencie `nav`. Jeśli chcesz skoczyć do fragmentu tej samej strony, użyj `href=\"#nazwa\"`, a we wskazanym fragmencie ustaw `id=\"nazwa\"`. Znak `#` oznacza odwołanie do identyfikatora.","example":"<nav>\n  <a href=\"#start\">Start<\/a>\n  <a href=\"#oferta\">Oferta<\/a>\n  <a href=\"#kontakt\">Kontakt<\/a>\n<\/nav>\n<section id=\"oferta\">Nasza oferta<\/section>","steps":["Po `#` wpisz dokładnie identyfikator celu.","`id` powinno być unikalne w obrębie dokumentu.","Tekst linku może być dowolny, ale warto, by mówił, dokąd prowadzi."],"tip":"Pusty `href=\"#\"` prowadzi zwykle na początek strony, a nie do konkretnej sekcji.","extra":""},{"what":"Obraz umieszczamy znacznikiem `img`. Nie ma on osobnego tagu zamykającego. Ważne atrybuty to `src`, czyli lokalizacja grafiki, oraz `alt`, czyli tekstowy opis obrazka dla osób, które go nie widzą lub gdy plik się nie ładuje.","example":"<img src=\"krajobraz.svg\" alt=\"Góry nad jeziorem\">","steps":["`src=\"krajobraz.svg\"` wskazuje nazwę pliku graficznego.","`alt=\"Góry nad jeziorem\"` opisuje sens zdjęcia, a nie tylko mówi „obrazek”.","W kursie plik `krajobraz.svg` jest dostępny bez internetu."],"tip":"W prawdziwej witrynie obraz może mieć również `src=\"obrazy/zdjecie.jpg\"` albo adres `https://...`.","extra":""},{"what":"Lista nieuporządkowana `ul` służy do wymieniania elementów bez istotnej kolejności. Każdą pozycję zapisujemy wewnątrz osobnego `li`. Przeglądarka domyślnie wyświetla przy takich pozycjach kropki.","example":"<ul>\n  <li>Jabłka<\/li>\n  <li>Gruszki<\/li>\n  <li>Śliwki<\/li>\n<\/ul>","steps":["`ul` otwiera i zamyka całą listę.","Każde `li` to jedna pozycja.","W ramach kursu zamykaj pozycje przez `<\/li>`, choć HTML bywa pod tym względem elastyczny."],"tip":"Jeśli kolejność ma znaczenie, np. instrukcja krok po kroku, wybierz `ol`.","extra":""},{"what":"Lista uporządkowana `ol` wygląda podobnie do `ul`, ale zwykle numeruje pozycje. Używamy jej, gdy kolejność jest ważna: przepis, instrukcja lub ranking. Pozycje nadal tworzymy elementami `li`.","example":"<ol>\n  <li>Otwórz edytor<\/li>\n  <li>Napisz kod<\/li>\n  <li>Sprawdź wynik<\/li>\n<\/ol>","steps":["`ol` obejmuje całą listę numerowaną.","`li` tworzy pojedyncze kroki.","Nie wpisuj numerków ręcznie — przeglądarka zrobi to za Ciebie."],"tip":"Rodzaj numeracji można zmieniać, ale na początek wystarczy standardowa lista.","extra":""},{"what":"Karta wycieczki to mały projekt łączący elementy z poprzednich lekcji. Potrzebujesz nagłówka, opisu, grafiki z tekstem alternatywnym oraz listy rzeczy lub atrakcji. Taka kombinacja często występuje na prawdziwych stronach.","example":"<article>\n  <h2>Wyprawa w góry<\/h2>\n  <p>Plan naszej wycieczki.<\/p>\n  <img src=\"krajobraz.svg\" alt=\"Góry\">\n  <ul><li>Plecak<\/li><li>Mapa<\/li><\/ul>\n<\/article>","steps":["Najpierw zadbaj o czytelną strukturę.","Dołóż `img` ze `src` i sensownym `alt`.","Dodaj listę `ul` z co najmniej dwoma pozycjami."],"tip":"Nawet bez CSS karta powinna dać się czytać od początku do końca.","extra":""},{"what":"**Semantyka HTML polega na dobieraniu znacznika do roli treści.** Na przykład `nav` mówi, że grupa linków służy do poruszania się po stronie. Ten sam zestaw linków w `div` może wyglądać identycznie. Dzięki `nav` osoba czytająca kod łatwo rozpozna menu, a czytnik ekranu może pomóc użytkownikowi do niego przejść. W tej lekcji poznasz `section`, czyli część strony poświęconą jednemu tematowi, np. „Sport” lub „Muzyka”.","example":"<main>\n  <section>\n    <h2>Sport<\/h2><p>Ruch na co dzień.<\/p>\n  <\/section>\n  <section>\n    <h2>Muzyka<\/h2><p>Ulubione utwory.<\/p>\n  <\/section>\n<\/main>","steps":["`main` obejmuje zasadniczą treść.","Dwie różne tematycznie części mogą być dwiema sekcjami.","Dodaj nagłówek, aby jasno określić temat każdej sekcji."],"tip":"Zanim wybierzesz znacznik, zapytaj: jaką rolę pełni ten fragment strony? Jeśli grupuje treści o wspólnym temacie, wybierz `section` i dodaj nagłówek, który nazywa ten temat. Wygląd ustawisz później w CSS.","extra":""},{"what":"`article` opisuje samodzielną treść, np. wiadomość, wpis blogowy lub post na forum. Gdy na stronie są dwie niezależne wiadomości, naturalnym wyborem są dwa elementy `article`. Każdy może mieć własny nagłówek i akapit.","example":"<main>\n  <article>\n    <h2>Pierwsza wiadomość<\/h2>\n    <p>Coś nowego w szkole.<\/p>\n  <\/article>\n  <article>\n    <h2>Druga wiadomość<\/h2>\n    <p>Plan na weekend.<\/p>\n  <\/article>\n<\/main>","steps":["Powtórz strukturę `article` dla każdego wpisu.","Wewnątrz umieść jego własny tytuł i tekst.","Artykuł może zawierać też zdjęcia lub listy."],"tip":"Gdy dzielisz jeden temat na podrozdziały, zwykle bardziej pasuje `section`.","extra":""},{"what":"`aside` oznacza treść dodatkową, związaną z zawartością strony, ale niebędącą jej głównym przekazem. Może mieścić ciekawostki, cytaty lub listę przydatnych odnośników. Nie oznacza, że musi być po prawej stronie: o położeniu zadecyduje CSS.","example":"<main><h1>Artykuł<\/h1><p>Treść.<\/p><\/main>\n<aside>\n  <h2>Ciekawostki<\/h2>\n  <p>Dodatkowa informacja.<\/p>\n<\/aside>","steps":["`main` zawiera treść zasadniczą.","`aside` zawiera kontekst lub dodatki.","Stosuj logiczne nagłówki również w panelu pobocznym."],"tip":"Semantyka opisuje znaczenie; wygląd i pozycja to zadanie CSS.","extra":""},{"what":"`div` jest ogólnym kontenerem bez szczególnego znaczenia. Przydaje się do grupowania elementów, kiedy nie ma lepszego znacznika semantycznego. Atrybut `class` pozwala nadać grupie nazwę, do której później odwołamy się w CSS przy pomocy kropki.","example":"<div class=\"karta\">\n  <h2>Wiadomość<\/h2>\n  <p>Krótki opis.<\/p>\n<\/div>\n\n/* W CSS: .karta { ... } */","steps":["`class=\"karta\"` to atrybut z nazwą klasy.","W CSS wybierzesz taki element zapisem `.karta`.","Wiele elementów może mieć tę samą klasę."],"tip":"Jeśli element ma własne znaczenie, np. `nav` czy `article`, lepiej użyć właśnie tego znacznika.","extra":""},{"what":"`span` to niewielki, ogólny znacznik dla fragmentu tekstu. Nie zaczyna nowej linii, dlatego dobrze nadaje się do wyróżniania słowa wewnątrz akapitu. Dodając klasę, możesz później nadać temu słowu indywidualny wygląd.","example":"<p>Mój ulubiony kolor to\n  <span class=\"kolor\">niebieski<\/span>.\n<\/p>","steps":["`span` obejmuje tylko wybrany fragment.","`class=\"kolor\"` pozwala go znaleźć w CSS jako `.kolor`.","`div` jest zwykle blokowym kontenerem; `span` działa w tekście."],"tip":"Nie używaj `span` tylko po to, by zastąpić semantyczne `strong` lub `em`.","extra":""},{"what":"Semantyczny blog łączy strukturę strony i odpowiednie znaczniki treści. Nagłówek, nawigacja, artykuły, panel dodatkowy i stopka powinny mieć swoje role. Dzięki temu od początku budujesz stronę zrozumiałą także bez CSS.","example":"<header><nav><a href=\"#wpisy\">Wpisy<\/a><\/nav><\/header>\n<main id=\"wpisy\">\n  <article><h2>Post<\/h2><p>Tekst<\/p><\/article>\n<\/main>\n<aside>Więcej o autorze<\/aside>\n<footer>Koniec strony<\/footer>","steps":["Zbuduj najpierw główne regiony.","Umieść samodzielne wpisy wewnątrz `article`.","Sprawdź poprawność linków, nagłówków i zamknięć znaczników."],"tip":"Spróbuj samodzielnie uzasadnić, dlaczego używasz danego znacznika.","extra":""},{"what":"Formularz pozwala użytkownikowi wprowadzać dane. Jego kontenerem jest `form`; poszczególne pola tworzymy przez `input`, a przycisk przez `button`. W tym kursie uczymy się budowy formularza — nie wysyłamy danych do serwera.","example":"<form>\n  <input type=\"text\" name=\"imie\">\n  <button type=\"submit\">Wyślij<\/button>\n<\/form>","steps":["`form` otwiera i zamyka formularz.","`input` to element pusty — nie potrzebuje `<\/input>`.","`type=\"text\"` oznacza zwykłe jednoliniowe pole tekstowe."],"tip":"Na razie wpisywanie danych nie spowoduje ich zapisania poza podglądem.","extra":""},{"what":"Etykieta `label` informuje, do czego służy pole formularza. Najczęściej łączymy ją z polem poprzez `for` wskazujące na jego `id`. Gdy `for=\"imie\"` i `id=\"imie\"` są identyczne, kliknięcie etykiety może ustawić kursor w polu.","example":"<label for=\"imie\">Twoje imię<\/label>\n<input id=\"imie\" name=\"imie\" type=\"text\">","steps":["`id` jest identyfikatorem elementu na stronie.","`for` w `label` powinno mieć dokładnie tę samą wartość co `id` pola.","Etykieta pomaga użytkownikom i technologiom wspomagającym."],"tip":"Nie myl `name` (nazwa przekazywanej wartości) z `id` (identyfikator w dokumencie).","extra":""},{"what":"HTML oferuje różne typy pól. `type=\"email\"` jest przeznaczony do adresów e-mail i może uruchamiać ich podstawową kontrolę przy wysyłaniu formularza. `type=\"text\"` to po prostu zwykły tekst.","example":"<label for=\"mail\">Adres e-mail<\/label>\n<input id=\"mail\" name=\"email\" type=\"email\">","steps":["Typ pola wpisujesz w atrybucie `type`.","Wartości atrybutów zapisuj w cudzysłowach.","Pole e-mail powinno mieć zrozumiałą etykietę."],"tip":"Sam typ `email` nie gwarantuje, że adres istnieje. Prawdziwe aplikacje muszą również sprawdzać dane na serwerze.","extra":""},{"what":"Atrybut `required` oznacza pole wymagane. Jest to atrybut logiczny: sama jego obecność ma znaczenie, nie potrzebuje specjalnej wartości. Przeglądarka może zablokować wysłanie formularza, jeśli pole jest puste.","example":"<label for=\"nick\">Pseudonim<\/label>\n<input id=\"nick\" name=\"nick\" required>","steps":["Możesz zapisać po prostu `required`.","Dla czytelności możesz także zapisać `required=\"required\"`.","Pamiętaj, że użytkownik musi wiedzieć, które pola są obowiązkowe."],"tip":"Nie wszystkie atrybuty są logiczne. Dla `href`, `src` czy `type` wartość jest konieczna.","extra":""},{"what":"Pole `textarea` służy do wpisywania wielu linii, np. wiadomości do autora. W przeciwieństwie do `input` ma znacznik zamykający. Możesz mu nadać `id`, `name` oraz powiązać z `label`.","example":"<label for=\"wiadomosc\">Wiadomość<\/label>\n<textarea id=\"wiadomosc\" name=\"wiadomosc\"><\/textarea>","steps":["Tekst użytkownika może mieć kilka wierszy.","`textarea` ma otwarcie `<textarea>` i zamknięcie `<\/textarea>`.","Podobnie jak input, warto połączyć je z opisową etykietą."],"tip":"Nie pisz `<textarea />` — tu potrzebny jest osobny znacznik zamykający.","extra":""},{"what":"Formularz kontaktowy to suma mniejszych umiejętności. Użyj `form`, widocznych etykiet, odpowiednich typów pól, pola wielowierszowego i przycisku. Nawet gdy formularz nie wysyła danych, jego HTML powinien być zrozumiały.","example":"<form>\n  <label for=\"email\">E-mail<\/label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n  <label for=\"tresc\">Treść<\/label>\n  <textarea id=\"tresc\" name=\"tresc\"><\/textarea>\n  <button type=\"submit\">Wyślij<\/button>\n<\/form>","steps":["Wszystkie pola umieść w `form`.","Dopasuj `for` etykiet do `id` pól.","Zadbaj o wymagane pola i sensowne etykiety."],"tip":"Pamiętaj: w tej aplikacji JavaScript formularza jest wyłączony, więc nic nie jest wysyłane.","extra":""},{"what":"CSS odpowiada za wygląd strony: kolory, wielkości liter, odstępy i układ elementów. HTML mówi przeglądarce, **co** znajduje się na stronie, a CSS — **jak ma to wyglądać**. Każda reguła zaczyna się od selektora wskazującego elementy, np. `p`, i ma deklaracje zamknięte w nawiasach klamrowych `{ }`. Deklaracja to para `właściwość: wartość;`: dwukropek rozdziela nazwę od wartości, a średnik kończy wpis. W jednej regule możesz zapisać kilka deklaracji, każdą najczęściej w osobnym wierszu.","example":"h1 {\n  color: blue;\n}","steps":["`p` to selektor, czyli wskazanie, co zmieniamy.","W `{ }` zapisujemy deklaracje, np. `color: navy;`.","Dwukropek `:` stoi pomiędzy właściwością i wartością, a średnik `;` kończy deklarację."],"tip":"Bardzo częste pomyłki: `color; red` zamiast `color: red;` oraz przecinek zamiast średnika między deklaracjami. Kolor `red` to nazwa wartości, nie nazwa właściwości.","extra":"Najpierw wskaż element, który ma się zmienić, a potem wpisz reguły w nawiasach klamrowych. Pomyśl o CSS jak o instrukcji: „Wszystkim akapitom nadaj granatowy kolor i większe litery”."},{"what":"Kolory są jednym z najprostszych sposobów zmiany wyglądu strony. Właściwość `color` zmienia kolor tekstu, a `background-color` — tła elementu. Na początek wystarczy znać kilka gotowych nazw: `red`, `royalblue`, `tomato`, `gold`, `seagreen` czy `white`. Nazwy wpisujemy po dwukropku, tak jak inne wartości CSS. Wybierz kolor z palety poniżej i zobacz, jak zmienia się przykład. Inne sposoby zapisywania kolorów (HEX, RGB i HSL) znajdziesz w rozwijanej sekcji „Dowiedz się więcej” — nie są wymagane do tego ćwiczenia.","example":"body {\n  background-color: #f0f4ff;\n}","steps":["`color: royalblue;` ustawia kolor tekstu wybranych elementów.","`background-color: lightyellow;` ustawia kolor powierzchni elementu.","Możesz użyć nazwy koloru albo innej notacji — w tym zadaniu wystarczą nazwy."],"tip":"Pamiętaj o kontraście: bardzo jasny tekst na białym tle będzie trudny do przeczytania. Nazwy kolorów nie są tłumaczone — pisz `red`, a nie `czerwony`.","extra":"Najprościej zacznij od nazwy koloru: `color: royalblue;`. Zobacz różnicę między kolorem liter i tłem. Dopiero gdy poczujesz się pewnie, zajrzyj do zapisu HEX i RGB."},{"what":"`font-size` określa wielkość tekstu, np. `font-size: 16px;`. `px` to jednostka pikseli CSS. Zwykły tekst na stronie często ma około `16px`, nagłówek może mieć `32px`, a wielki tytuł nawet `64px`. Różnicę najlepiej zobaczyć na żywo: niżej ten sam napis jest wyświetlony w kilku wielkościach. Duże litery nie oznaczają automatycznie ważniejszego nagłówka — za znaczenie odpowiada znacznik HTML, np. `h1`.","example":"h1 {\n  font-size: 28px;\n}","steps":["`font-size` oznacza wielkość liter, np. `font-size: 32px;`.","`16px` to typowy rozmiar zwykłego tekstu, `32px` — większy nagłówek.","Wartość musi mieć jednostkę, np. `px` (wyjątek: zero)."],"tip":"Piksel CSS nie musi odpowiadać jednemu fizycznemu pikselowi ekranu. Powiększanie strony w przeglądarce również zmienia odbierany rozmiar. Inne jednostki, np. `rem` i `%`, poznasz później.","extra":"Porównaj `16px`, `32px` i `64px`. Rozmiar liter wpływa również na zajmowaną przestrzeń i liczbę wierszy. Używaj większego tekstu z umiarem."},{"what":"`font-family` wybiera krój pisma, czyli to, jak wyglądają litery. Trzy podstawowe rodziny to **szeryfowe** (`serif`, mają ozdobne zakończenia kresek), **bezszeryfowe** (`sans-serif`, mają proste kształty) oraz **o stałej szerokości** (`monospace`, każdy znak zajmuje tyle samo miejsca). Popularne przykłady to Georgia i Times New Roman, Arial i Verdana oraz Consolas i Courier New. Nazwy oddzielamy przecinkami: `font-family: Arial, sans-serif;`. Jeśli konkretnej czcionki nie ma na komputerze, przeglądarka użyje kolejnej z listy.","example":"body {\n  font-family: Arial, Helvetica, sans-serif;\n}","steps":["`font-family: Arial, sans-serif;` to lista preferowanych czcionek.","`serif` — szeryfy; `sans-serif` — bez szeryfów; `monospace` — stała szerokość.","Następna czcionka zostanie wybrana, jeśli wcześniejsza nie jest dostępna."],"tip":"`sans-serif` i `monospace` to nazwy rodzin zastępczych, a nie jednej konkretnej czcionki. Nazwy zawierające spacje można zapisać w cudzysłowie, np. `\"Times New Roman\"`.","extra":"Porównaj trzy przykłady poniżej — wszystkie pokazują ten sam tekst. Zwróć uwagę szczególnie na małe litery i odstępy między znakami."},{"what":"Wyobraź sobie element strony jako pudełko z treścią. **`padding`** to wolne miejsce *wewnątrz* pudełka: pomiędzy tekstem a jego ramką. **`margin`** to odstęp *na zewnątrz*: pomiędzy ramką a innymi elementami. Gdy dasz przyciskowi padding, napis odsunie się od jego krawędzi. Gdy dodasz margin, odsuniesz cały przycisk od sąsiadów. Zmieniaj suwaki pod rysunkiem, aby zobaczyć różnicę.","example":"article {\n  padding: 20px;\n  margin: 10px;\n}","steps":["`padding` leży między treścią a ramką elementu.","`margin` znajduje się na zewnątrz ramki.","Obie wartości mogą mieć jednostkę `px`, np. `padding: 24px;`."],"tip":"`padding: 24px;` ustawia tę samą wartość z czterech stron. Możesz też użyć `padding-top`, `padding-right`, `padding-bottom` lub `padding-left` — analogicznie działa `margin`.","extra":"Ramka to granica pomiędzy `padding` a `margin`. Spróbuj ustawić najpierw `padding: 0`, a potem `margin: 0` i porównaj wygląd pudełka."},{"what":"`class` w HTML pozwala nadać nazwę jednemu lub wielu elementom, np. `class=\"card\"`. W CSS wybieramy je kropką: `.card`. Dzięki temu możemy nadać takim elementom ten sam wygląd. Właściwość `border` rysuje ramkę (grubość, rodzaj i kolor), a `border-radius` zaokrągla jej rogi. Zmieniaj zaokrąglenie w przykładzie, a zobaczysz, co dzieje się z ramką.","example":"<div class=\"card\">Moja karta<\/div>\n\n/* CSS */\n.card {\n  border: 1px solid gray;\n  border-radius: 12px;\n}","steps":["W HTML nadaj nazwę `class=\"card\"`.","W CSS użyj `.card`, aby wskazać element z tą klasą.","`border` podaje grubość, styl i kolor obramowania."],"tip":"`id` jest zwykle unikatowe na stronie i w CSS zapisujemy je z `#`, np. `#menu`. Klasy powtarzamy dla wielu elementów i zapisujemy z kropką. Nie myl `#menu` z kolorem HEX, np. `#ff8800`.","extra":"Przeczytaj dwie strony zapisu: HTML nadaje klasę `card`, a CSS wskazuje ją przez `.card`. To wygodny sposób na stylowanie wielu kart jedną regułą."},{"what":"Flexbox to sposób układania elementów obok siebie albo jeden pod drugim. Wyobraź sobie większe pudełko, które zawiera kilka mniejszych. Gdy na **większym (rodzicu)** ustawisz `display: flex;`, jego bezpośrednie dzieci tworzą elastyczny układ. Domyślnie ustawiają się w rzędzie (`flex-direction: row`). W demonstracji poniżej możesz zmieniać kierunek, wyrównanie i odstępy — wszystkie te właściwości wpisuje się na kontenerze.","example":"nav {\n  display: flex;\n}","steps":["Na rodzicu wpisujemy `display: flex;`.","`flex-direction: row;` to domyślny kierunek, czyli elementy obok siebie.","W demonstracji przełącz `column`, aby ustawić elementy jeden pod drugim."],"tip":"`justify-content` ustawia elementy wzdłuż *głównej osi*, a `align-items` w poprzek niej. Gdy zmienisz `row` na `column`, osie zamienią role.","extra":"Kontener to obrysowane duże pudełko. Jego dzieci to numerowane małe pudełka. Na początek ustaw `row`, `flex-start` i `gap: 0`, a potem zmieniaj parametry po kolei."},{"what":"Kiedy elementy leżą obok siebie, często potrzebujemy między nimi przestrzeni. W Flexboxie służy do tego `gap`. Ustawiając `gap: 18px;` na kontenerze, otrzymasz równe przerwy między jego bezpośrednimi dziećmi. Nie musisz dodawać osobnego marginesu do każdego pudełka. Zmień wartość suwaka w demonstracji, aby sprawdzić, jak rosną odstępy.","example":"nav {\n  display: flex;\n  gap: 18px;\n}","steps":["`display: flex;` włącza elastyczny układ.","`gap: 18px;` dodaje równe odstępy między dziećmi.","Użyj suwaka, aby porównać odległości przy `0`, `18` i `32` pikselach."],"tip":"`gap` działa zarówno w Flexboxie, jak i w Gridzie. Przy zawijaniu elementów odstępy pojawią się też pomiędzy kolejnymi rzędami.","extra":"`gap` wpływa na odległości **między** elementami, a nie między elementami i zewnętrzną krawędzią kontenera. Zobacz różnicę między `gap: 0` a `gap: 24px`."},{"what":"Flexbox ma własności do rozstawiania pudełek w wolnym miejscu. `justify-content` steruje rozmieszczeniem wzdłuż **głównej osi**. Gdy `flex-direction: row`, osią główną jest poziom, więc `space-between` odsuwa skrajne pudełka ku bokom, a środkowe rozkłada między nimi. Dla porównania `center` skupia pudełka pośrodku, a `space-around` dodaje wolne miejsce wokół każdego. Przetestuj je w interaktywnym przykładzie.","example":"nav {\n  display: flex;\n  justify-content: space-between;\n}","steps":["`justify-content: flex-start;` grupuje elementy na początku osi głównej.","`center` umieszcza je pośrodku, a `space-between` rozsuwa do brzegów.","`align-items` wyrównuje elementy w drugim kierunku (osi poprzecznej)."],"tip":"`align-items` ustawia elementy na osi poprzecznej, np. góra–dół dla `row`. Nie myl `justify-content` z `text-align`, które wyrównuje tekst wewnątrz elementu.","extra":"Porównaj `flex-start`, `center`, `space-between` i `space-evenly`. Następnie ustaw `column` i zobacz, że te same wartości zaczynają działać pionowo."},{"what":"Flexbox świetnie nadaje się do jednego kierunku, a **Grid** do układu wierszy i kolumn jednocześnie. `display: grid;` włącza siatkę. W `grid-template-columns` określasz, ile kolumn powstanie i jak szerokie mają być. Zapis `2fr 1fr` oznacza dwie kolumny, z których pierwsza dostaje dwie części dostępnej przestrzeni, a druga jedną. W interaktywnym przykładzie zmień proporcje i zaobserwuj podział pudełek.","example":" .layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n}","steps":["`display: grid;` włącza układ siatki.","`grid-template-columns: 2fr 1fr;` dzieli obszar na dwie kolumny.","Zmodyfikuj proporcje w demonstracji, by zobaczyć różnicę."],"tip":"`grid-template-columns: repeat(3, 1fr)` tworzy trzy równe kolumny. Grid, podobnie jak Flexbox, ustawia bezpośrednie dzieci kontenera.","extra":"Przy `2fr 1fr` mamy dwie kolumny o szerokościach mniej więcej 2:1, jeśli inne ograniczenia nie wpływają na układ. Liczby przy `fr` opisują udziały dostępnego miejsca."},{"what":"W CSS Grid elementy układają się w komórkach siatki. `gap` pozwala zostawić między nimi przerwę, bez pisania marginesów na każdym z nich. Przykładowo `gap: 20px;` daje 20 pikseli pomiędzy kolumnami i pomiędzy wierszami. Dzięki temu główna treść i panel boczny nie sklejają się wizualnie. W demonstracji ustaw różne wartości przerw.","example":".layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 20px;\n}","steps":["`gap: 20px;` to przerwa 20 pikseli między komórkami.","`row-gap` steruje przerwą pionową, `column-gap` — poziomą.","Przerwy nie powiększają automatycznie marginesów wokół całej siatki."],"tip":"Możesz oddzielnie ustawiać `row-gap` (między wierszami) i `column-gap` (między kolumnami).","extra":"`gap` nie dodaje przerwy po zewnętrznej stronie całego kontenera. Porównaj `gap: 0` i `gap: 24px`."},{"what":"Strona rozciągnięta na cały bardzo szeroki monitor bywa trudna do czytania. `max-width` nakłada górny limit szerokości, ale pozwala elementowi być węższym, jeśli miejsca brakuje. Z kolei `margin-left: auto;` i `margin-right: auto;` rozdzielają wolne miejsce po obu stronach, dzięki czemu blok można wyśrodkować. W demonstracji zmień limit szerokości i zobacz, co się dzieje.","example":".container {\n  max-width: 800px;\n  margin-left: auto;\n  margin-right: auto;\n}","steps":["`max-width` ustala górny limit szerokości.","Dwa poziome marginesy ustawione na `auto` potrafią wyśrodkować blok.","Użyj suwaka, aby zmienić limit szerokości przykładowego bloku."],"tip":"`text-align: center` centruje tekst wewnątrz, ale nie cały blok. `max-width` nie oznacza, że element zawsze ma dokładnie tę szerokość.","extra":"Ustaw szerokość maksymalną na `240px` i włącz wyśrodkowanie. Potem zwiększ limit: gdy dostępnej przestrzeni jest mniej niż limit, element nie może już dalej rosnąć."},{"what":"Obrazy potrafią być szersze niż ekran telefonu. Jeśli grafika ma np. `560px`, a dostępne miejsce tylko `320px`, bez dodatkowego CSS może wystawać poza kontener. Reguła `max-width: 100%;` sprawia, że grafika nie przekroczy dostępnej szerokości, a `height: auto;` pomaga utrzymać jej proporcje. Włącz i wyłącz tę regułę w demonstracji, aby porównać efekty.","example":"img {\n  max-width: 100%;\n  height: auto;\n}","steps":["`max-width: 100%;` ogranicza szerokość obrazu do szerokości rodzica.","`height: auto;` zachowuje proporcje przy zmianie rozmiaru.","Wyłącz styl w przykładzie, by zobaczyć, jak duży obraz wystaje poza mały ekran."],"tip":"Opis obrazka `alt` dodajemy w HTML dla dostępności, a CSS steruje rozmiarami. W realnym projekcie najlepiej używać obrazów, które są wystarczająco ostre w docelowych rozmiarach.","extra":"Porównaj obraz z regułą `max-width: 100%` i bez niej. Przy dopasowaniu obraz maleje, ale nie powinien ulec zniekształceniu."},{"what":"Niektóre style mają działać tylko w określonym stanie elementu. `:hover` oznacza stan, w którym wskaźnik myszy znajduje się nad elementem. Możesz dzięki niemu zmienić kolor linku lub tło przycisku. To nie osobny element HTML, lecz **pseudoklasa** dopisana do selektora, np. `a:hover`. Najedź na demonstracyjny link — zobaczysz zmianę bez klikania.","example":"a:hover {\n  color: tomato;\n}","steps":["`a:hover` wybiera link podczas wskazywania myszą.","Zmiana `color` wewnątrz reguły działa tylko w tym stanie.","Przetestuj demonstracyjny link myszą i klawiszem Tab."],"tip":"Na telefonach nie ma typowego wskaźnika myszy, więc ważnych informacji nie należy pokazywać **wyłącznie** przez `:hover`.","extra":"W CSS zapisz najpierw selektor `a`, potem `:hover`, a następnie reguły w `{ }`. Wypróbuj też przechodzenie klawiszem Tab — fokus może mieć oddzielne style."},{"what":"Każdy element ma tzw. **model pudełkowy**: treść, padding, border i margin. Domyślnie `width: 200px` (`content-box`) oznacza samą szerokość treści, więc padding i ramka powiększają całe pudełko. Gdy ustawisz `box-sizing: border-box;`, ta sama szerokość 200px uwzględnia już padding i ramkę. Porównaj oba warianty poniżej — to przydatne szczególnie przy tworzeniu kart i kolumn.","example":".card {\n  box-sizing: border-box;\n  width: 250px;\n  padding: 20px;\n}","steps":["`content-box` mierzy szerokość samej treści.","`border-box` wlicza padding i border do zadanej szerokości.","Porównaj całkowite szerokości dla obu wariantów."],"tip":"`margin` znajduje się poza szerokością obramowanego pudełka także przy `border-box`. W praktyce często ustawia się `box-sizing: border-box` dla wszystkich elementów.","extra":"Przy `content-box`: 200px treści + po 20px paddingu i po 4px ramki daje razem 248px. Przy `border-box` całe obramowane pudełko ma 200px, a miejsce na treść jest mniejsze."},{"what":"Responsywność oznacza, że strona potrafi dopasować układ do dostępnej szerokości. Na dużym ekranie artykuł i panel boczny mogą znajdować się obok siebie, a na telefonie — jeden pod drugim. **Media query** to warunek w CSS, np. `@media (max-width: 600px)`, który uruchamia dodatkowe reguły przy szerokości obszaru wyświetlania nie większej niż 600px. Przesuń suwak demonstracji i zobacz prawdziwy podgląd w mniejszej ramce.","example":".layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n}\n@media (max-width: 600px) {\n  .layout {\n    grid-template-columns: 1fr;\n  }\n}","steps":["`@media (max-width: 600px)` sprawdza szerokość podglądu.","Wewnętrzna reguła `.layout` określa inną liczbę kolumn.","Przesuń suwak z 700px na 400px, obserwując układ."],"tip":"W regule `@media` występują dwie pary klamer: zewnętrzna zamyka warunek, wewnętrzna zwykłą regułę. Umiejętne media queries nie wymagają osobnej mobilnej wersji HTML.","extra":"W tej demonstracji reguła `@media` działa wewnątrz osobnego podglądu. Ustaw szerokość 700px, a potem 400px i obserwuj zmianę z dwóch kolumn na jedną."},{"what":"Domyślnie Flexbox układa dzieci w rzędzie (`flex-direction: row`). Na małym ekranie menu może jednak lepiej wyglądać w kolumnie. Wtedy wpisujemy `flex-direction: column;` na kontenerze, a przy pomocy `@media` możemy robić to tylko poniżej wybranej szerokości. W demonstracji zmień `row` na `column` i sprawdź, jak zmienia się kierunek głównej osi oraz zachowanie `justify-content`.","example":".menu { display: flex; }\n@media (max-width: 600px) {\n  .menu {\n    flex-direction: column;\n  }\n}","steps":["Flexbox zaczyna od `flex-direction: row;`.","`flex-direction: column;` układa dzieci pionowo.","W media query możemy zmieniać tę właściwość tylko na telefonie."],"tip":"Dla menu mobilnego oprócz układu pionowego warto zadbać o duży obszar klikania i czytelne odstępy.","extra":"Po ustawieniu `column` `justify-content: center` przemieszcza pudełka **w pionie**. Zwróć uwagę, że zmieniasz kierunek na kontenerze, nie na każdym linku osobno."},{"what":"W projekcie końcowym połączysz HTML i CSS w jedną, czytelną stronę. Zacznij od sensownej struktury: `header` i `nav`, treść główna w `main`, niezależny wpis `article`, panel `aside` oraz `footer`. Potem dodaj kolory, odstępy i układ: na szerokim ekranie dwie kolumny, a przy mniejszej szerokości jedną. W przykładzie poniżej zobaczysz schemat, do którego można dążyć. Nie musisz kopiować każdego koloru czy wymiaru — liczy się poprawny HTML i działający CSS.","example":"<!DOCTYPE html>\n<html lang=\"pl\">\n<head><title>Szkolny magazyn<\/title><\/head>\n<body>\n  <header><nav>...<\/nav><\/header>\n  <div class=\"layout\">\n    <main><article>...<\/article><\/main>\n    <aside>...<\/aside>\n  <\/div>\n  <footer>Stopka<\/footer>\n<\/body>\n<\/html>\n\n/* CSS: .layout { display: grid; ... } */","steps":["Najpierw uzupełnij treść w zakładce HTML i sprawdź składnię.","Potem w zakładce CSS zaprojektuj kolumny, odstępy i kolory.","Na koniec dodaj `@media` i przetestuj oba widoki."],"tip":"Projekt możesz modyfikować po ukończeniu zadania. Jeśli układ nie wygląda tak, jak oczekujesz, w pierwszej kolejności sprawdź, które elementy są dziećmi kontenera `.layout`.","extra":"Zacznij od struktury, potem dodaj kolory i układ Grid. Na koniec zwęź podgląd i sprawdź, czy tekst oraz obrazy mieszczą się na ekranie."}];
// ETAP 9 — JavaScript i formularze
const JS_START_PAGE = '<h1>JavaScript w praktyce</h1>\n<p>Wynik zobaczysz w konsoli pod podglądem.</p>';
const JS_FORM = `<h1>Klub szkolny</h1>
<form>
  <label for="imie">Imię</label>
  <input id="imie" type="text" placeholder="np. Ola">
  <button id="pokaz" type="button">Pokaż</button>
</form>
<p id="wynik" aria-live="polite"></p>`;
const JS_SAMPLES = ['Alicja','Bartek'];

function addJavaScriptLesson({title,goal,what,example,steps,tip,extra='',start,answer,markup=JS_START_PAGE,samples=[],checks}){
  lessons.push({
    id:lessons.length+1,chapter:8,title,goal,info:tip,mode:'javascript',
    starterHTML:markup,answerHTML:markup,starterCSS:'',answerCSS:'',
    starterJS:start,answerJS:answer,jsMarkup:markup,samples,checks,hints:[tip]
  });
  THEORY.push({what,example,steps,tip,extra});
}

addJavaScriptLesson({
  title:'Pierwszy console.log',
  goal:'Zmień komunikat w `console.log` na „Uczę się JavaScriptu!”. Kliknij „Uruchom kod” i przeczytaj wynik pod podglądem.',
  what:'JavaScript pozwala stronie zareagować na działanie użytkownika. Na początek uruchomimy jedną instrukcję, żeby zobaczyć jej wynik. **Konsola** to miejsce, w którym możesz podejrzeć, co wypisuje kod.',
  example:'console.log("Cześć!");',
  steps:['`console.log` wypisuje wartość w konsoli pod podglądem.','Tekst do wypisania podajesz w nawiasach. Cudzysłowy oznaczają początek i koniec tekstu.','Po zmianie kodu kliknij „Uruchom kod”.'],
  tip:'Edytuj tylko tekst między cudzysłowami. Cudzysłowy pozostają w kodzie, a w konsoli pojawi się sam tekst.',
  start:'console.log("Cześć!");',
  answer:'console.log("Uczę się JavaScriptu!");',
  checks:[C.custom('Konsola pokazuje „Uczę się JavaScriptu!”',d=>d.start.logs.includes('Uczę się JavaScriptu!'))]
});

addJavaScriptLesson({
  title:'Zapisz tekst w zmiennej',
  goal:'Wypisz zawartość zmiennej `imie`. Użyj jej nazwy w `console.log`.',
  what:'Zmiennej nadajemy nazwę, żeby móc się później odwołać do zapisanej wartości. W przykładzie nazwa to **imie**, a zapisana wartość to tekst **Ola**.',
  example:'const imie = "Ola";\nconsole.log(imie);',
  steps:['`const` zaczyna deklarację zmiennej, której później nie przypiszesz innej wartości.','Po znaku `=` wpisujesz wartość do zapisania.','W `console.log(imie)` przeglądarka odczytuje wartość zmiennej o nazwie `imie`.'],
  tip:'Wpisz `console.log(imie);`. Cudzysłowy wokół `imie` spowodowałyby wypisanie samego słowa „imie”.',
  start:'const imie = "Ola";\n// Wypisz zawartość zmiennej.',
  answer:'const imie = "Ola";\nconsole.log(imie);',
  checks:[C.custom('Konsola pokazuje „Ola”',d=>d.start.logs.includes('Ola'))]
});

addJavaScriptLesson({
  title:'Zmień wartość zmiennej',
  goal:'Między pierwszą a ostatnią linią przypisz zmiennej `imie` nową wartość „Maja”.',
  what:'Gdy planujemy przypisać zmiennej inną wartość, deklarujemy ją przez **let**. Druga linia przykładu używa istniejącej nazwy, by przypisać nowy tekst.',
  example:'let imie = "Ola";\nimie = "Maja";\nconsole.log(imie);',
  steps:['`let imie = "Ola";` tworzy zmienną z początkową wartością.','`imie = "Maja";` przypisuje nową wartość tej samej zmiennej.','W wyniku zobaczysz ostatnią przypisaną wartość.'],
  tip:'Dopisz `imie = "Maja";`. Słowo `let` jest potrzebne przy pierwszej deklaracji.',
  extra:'W starszych przykładach spotkasz `var imie = "Ola";`. To także sposób deklarowania zmiennej. W tych krótkich ćwiczeniach używamy `let` do wartości, które chcemy później przypisać na nowo, i `const` do pozostałych.',
  start:'let imie = "Ola";\n// Tutaj zmień wartość.\nconsole.log(imie);',
  answer:'let imie = "Ola";\nimie = "Maja";\nconsole.log(imie);',
  checks:[C.custom('Po zmianie konsola pokazuje „Maja”',d=>d.start.logs.includes('Maja'))]
});

addJavaScriptLesson({
  title:'Znajdź pole w dokumencie',
  goal:'Uzupełnij identyfikator w `getElementById`, żeby `pole` wskazywało pole „Imię”. Uruchom kod i znajdź `INPUT` w konsoli.',
  what:'**document** oznacza dokument strony. `document.getElementById("imie")` szuka elementu, który w HTML ma zapis `id="imie"`. Znaleziony element możemy zapisać w zmiennej.',
  example:'const pole = document.getElementById("imie");\nconsole.log(pole.tagName);',
  steps:['W podglądzie pole „Imię” ma znacznik `<input>` i identyfikator `imie`.','Wpisz identyfikator dokładnie tak jak w HTML, bez znaku `#`.','Gotowa linia z `tagName` pokazuje, jaki typ elementu odnaleziono.'],
  tip:'Zamień „pokaz” na „imie”. Pierwszy identyfikator wskazuje przycisk, a drugi pole tekstowe.',
  markup:JS_FORM,start:'const pole = document.getElementById("pokaz");\nconsole.log(pole.tagName);',
  answer:'const pole = document.getElementById("imie");\nconsole.log(pole.tagName);',
  checks:[C.custom('Znalezione pole jest elementem INPUT',d=>d.start.logs.includes('INPUT'))]
});

addJavaScriptLesson({
  title:'Odczytaj tekst z pola',
  goal:'Zmień linię wewnątrz gotowego kliknięcia tak, żeby konsola wyświetlała wpisane imię. Uruchom kod, wpisz imię i kliknij „Pokaż”.',
  what:'Zmienna `pole` przechowuje element formularza. Dopiero **pole.value** oznacza tekst, który użytkownik wpisał do tego pola.',
  example:'const pole = document.getElementById("imie");\n// Wewnątrz obsługi kliknięcia:\nconsole.log(pole.value);',
  steps:['`pole` wskazuje na całe pole HTML.','`pole.value` odczytuje jego aktualną wartość.','Gotowa obsługa kliknięcia pozwala odczytać pole po wpisaniu imienia.'],
  tip:'Wewnątrz gotowej obsługi kliknięcia zmień `console.log(pole);` na `console.log(pole.value);`.',
  markup:JS_FORM,samples:JS_SAMPLES,
  start:'const pole = document.getElementById("imie");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  console.log(pole);\n});',
  answer:'const pole = document.getElementById("imie");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  console.log(pole.value);\n});',
  checks:[C.custom('Konsola pokazuje aktualne imię po każdym kliknięciu',d=>d.runs.every(run=>run.logs.includes(run.name)))]
});

addJavaScriptLesson({
  title:'Zmień tekst na stronie',
  goal:'Ustaw tekst akapitu `wynik` na „Witaj w klubie!”. Uruchom kod i zobacz zmianę w podglądzie.',
  what:'Za pomocą **textContent** ustawiamy tekst wewnątrz znalezionego elementu. W tym zadaniu widoczny akapit ma w HTML identyfikator `wynik`.',
  example:'const wynik = document.getElementById("wynik");\nwynik.textContent = "Witaj w klubie!";',
  steps:['Najpierw znajdź akapit przez jego identyfikator.','Po kropce dopisz `textContent`, aby wskazać tekst elementu.','Wartość po znaku `=` pojawi się na stronie.'],
  tip:'Dopisz `wynik.textContent = "Witaj w klubie!";`.',
  markup:JS_FORM,start:'const wynik = document.getElementById("wynik");\n// Wpisz tu instrukcję zmiany tekstu.',
  answer:'const wynik = document.getElementById("wynik");\nwynik.textContent = "Witaj w klubie!";',
  checks:[C.custom('Akapit pokazuje „Witaj w klubie!”',d=>d.start.output==='Witaj w klubie!')]
});

addJavaScriptLesson({
  title:'Uruchom kod po kliknięciu',
  goal:'Przenieś linię zmieniającą akapit do miejsca oznaczonego komentarzem wewnątrz obsługi kliknięcia. Napis ma pojawić się dopiero po naciśnięciu „Pokaż”.',
  what:'`addEventListener` mówi przeglądarce, na jakie działanie ma reagować. Tu działaniem jest kliknięcie przycisku. Kod wewnątrz klamer zostanie wykonany za każdym razem, gdy ktoś naciśnie „Pokaż”.',
  example:'przycisk.addEventListener("click", function () {\n  wynik.textContent = "Kliknięto przycisk!";\n});',
  steps:['`przycisk` wskazuje element, którego kliknięcia słuchamy.','`"click"` to nazwa zdarzenia.','W klamrach po `function ()` wpisujemy instrukcje do wykonania po kliknięciu.'],
  tip:'Wytnij linię z `wynik.textContent` nad obsługą kliknięcia i wklej ją między klamry.',
  markup:JS_FORM,samples:[''],
  start:'const wynik = document.getElementById("wynik");\nconst przycisk = document.getElementById("pokaz");\n\nwynik.textContent = "Kliknięto przycisk!";\n\nprzycisk.addEventListener("click", function () {\n  // Tutaj ma trafić linia zmieniająca tekst.\n});',
  answer:'const wynik = document.getElementById("wynik");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  wynik.textContent = "Kliknięto przycisk!";\n});',
  checks:[
    C.custom('Akapit jest pusty przed kliknięciem',d=>d.start.output===''),
    C.custom('Po kliknięciu pojawia się komunikat',d=>d.runs[0]?.output==='Kliknięto przycisk!')
  ]
});

addJavaScriptLesson({
  title:'Pokaż wpisane imię',
  goal:'Uzupełnij powitanie w akapicie. Dla imienia „Ola” strona ma wyświetlić „Cześć, Ola!”. Zmień imię i kliknij „Pokaż” ponownie.',
  what:'Składamy znane kroki. Po kliknięciu odczytujemy imię z `.value`, a potem wpisujemy powitanie do akapitu przez `.textContent`. Znak `+` pozwala skleić kawałki tekstu.',
  example:'const imie = pole.value;\nwynik.textContent = "Cześć, " + imie + "!";',
  steps:['Odczytaj tekst z pola dopiero w obsłudze kliknięcia.','Połącz początek powitania, imię i wykrzyknik.','Przypisz cały tekst do `wynik.textContent`.'],
  tip:'Pod linią z `const imie = pole.value;` dopisz `wynik.textContent = "Cześć, " + imie + "!";`.',
  markup:JS_FORM,samples:JS_SAMPLES,
  start:'const pole = document.getElementById("imie");\nconst wynik = document.getElementById("wynik");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  const imie = pole.value;\n  // Zmień tekst akapitu.\n});',
  answer:'const pole = document.getElementById("imie");\nconst wynik = document.getElementById("wynik");\nconst przycisk = document.getElementById("pokaz");\n\nprzycisk.addEventListener("click", function () {\n  const imie = pole.value;\n  wynik.textContent = "Cześć, " + imie + "!";\n});',
  checks:[C.custom('Powitanie zmienia się razem z imieniem w formularzu',d=>d.runs.every(run=>run.output==='Cześć, '+run.name+'!'))]
});

// Identyfikatory nowych lekcji są dopisywane, aby zachować klucze zapisanych ćwiczeń.
const GALLERY_HTML = `<section class="galeria" aria-label="Galeria">
  <article class="wyrozniona">Góry</article>
  <article>Las</article>
  <article>Jezioro</article>
  <article>Łąka</article>
  <article>Morze</article>
  <article>Rzeka</article>
  <article>Wyspa</article>
</section>`;
const GALLERY = `${GALLERY_HTML}
<style>
  .galeria > article {
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid #8796ce;
    border-radius: 8px;
    background: #e6edff;
  }
  .galeria > .wyrozniona { background: #dcf5ed; }
</style>`;
const wrapLessonId=lessons.length+1;
const FLEX_GALLERY = `.galeria {
  display: flex;
  gap: 12px;
}
.galeria > article {
  flex: 0 0 120px;
}`;
const GRID_GALLERY = `.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}`;

function addLayoutLesson({title,goal,what,html=GALLERY,start,answer,checks,steps,tip,extra='',widths=[]}){
  cssTask(6,title,goal,what,html,start,answer,checks,[tip]);
  lessons.at(-1).checkWidths=widths;
  THEORY.push({what,example:answer,steps,tip,extra});
}

addLayoutLesson({
  title:'Flexbox — zawijanie kart',
  goal:'Dodaj do `.galeria` właściwość `flex-wrap: wrap`. Najpierw przewidź, gdzie znajdzie się karta „Jezioro” w podglądzie „Telefon”. Potem porównaj oba widoki.',
  what:'Flexbox domyślnie tworzy jedną linię (`nowrap`). Gdy włączysz `wrap`, kolejna karta przejdzie do nowej linii, jeśli się nie zmieści.',
  start:FLEX_GALLERY,
  answer:FLEX_GALLERY.replace('  display: flex;', '  display: flex;\n  flex-wrap: wrap;'),
  checks:[
    C.style('.galeria','display','flex','Galeria używa Flexboxa'),
    C.style('.galeria','flex-wrap','wrap','Zawijanie jest włączone'),
    C.custom('Na 390 px część kart schodzi do kolejnego rzędu',(_d,views)=>{
      const cards=[...views[390].querySelectorAll('.galeria > article')];
      return cards.length>=2&&cards.at(-1).offsetTop>cards[0].offsetTop;
    })
  ],
  steps:['Zostaw `display: flex` i szerokość kart.','Dodaj `flex-wrap: wrap` na kontenerze.','Porównaj liczbę kart w pierwszym rzędzie w obu widokach.'],
  tip:'Wpisz `flex-wrap: wrap;` w regule `.galeria`.',
  extra:'Przy `flex-direction: row` możesz osobno regulować odstępy między liniami przez `row-gap` i między kartami w linii przez `column-gap`.',
  widths:[390]
});

const ALIGN_HTML = `<div class="pudelka">
  <div>A</div>
  <div class="wyjatek">B</div>
  <div>C</div>
</div>
<style>
  .pudelka { height: 150px; border: 2px dashed #8796ce; }
  .pudelka > div { padding: 14px 20px; background: #e6edff; border-radius: 8px; }
  .pudelka > .wyjatek { background: #dcf5ed; }
</style>`;
const ALIGN_START = '.pudelka {\n  display: flex;\n  gap: 12px;\n}';
addLayoutLesson({
  title:'Flexbox — wyrównanie jednego elementu',
  goal:'Użyj `align-items: center` na `.pudelka`, a potem ustaw `align-self: flex-end` na `.wyjatek`. Pudełka A i C mają być pośrodku wysokości, a B przy dolnej krawędzi.',
  what:'W rzędzie Flexboxa oś poprzeczna biegnie pionowo. `align-items` ustawia wyrównanie wszystkich dzieci, a `align-self` pozwala ustawić wybrane dziecko osobno.',
  html:ALIGN_HTML,
  start:ALIGN_START,
  answer:ALIGN_START.replace('  gap:', '  align-items: center;\n  gap:')+'\n.wyjatek {\n  align-self: flex-end;\n}',
  checks:[
    C.style('.pudelka','display','flex','Kontener używa Flexboxa'),
    C.style('.pudelka','flex-direction','row','Pudełka są ustawione w rzędzie'),
    C.style('.pudelka','align-items','center','Pudełka są domyślnie wyśrodkowane'),
    C.style('.wyjatek','align-self','flex-end','Pudełko B jest na końcu osi poprzecznej')
  ],
  steps:['Najpierw wyśrodkuj wszystkie pudełka.','Dodaj osobną regułę dla `.wyjatek`.','Zmień kierunek na `column` w podglądzie i zobacz, jak obraca się oś. Przed sprawdzeniem wróć do rzędu.'],
  tip:'Właściwość `align-self` wpisz w regule dziecka, czyli `.wyjatek`.'
});

const SEARCH_HTML = `<div class="wyszukiwarka">
  <input class="pole" type="search" aria-label="Szukana fraza" placeholder="Wpisz hasło">
  <button type="button">Szukaj</button>
</div>
<style>
  .wyszukiwarka { max-width: 540px; border: 2px dashed #8796ce; padding: 8px; }
  .wyszukiwarka > * { padding: 8px; font: inherit; }
  .wyszukiwarka > .pole { width: 120px; min-width: 0; }
</style>`;
const SEARCH_START = '.wyszukiwarka {\n  display: flex;\n  gap: 8px;\n}';
addLayoutLesson({
  title:'Flexbox — pole, które zajmuje wolne miejsce',
  goal:'Ustaw `flex-grow: 1` tylko na polu `.pole`. Pole ma wypełnić wolne miejsce, a przycisk „Szukaj” ma pozostać przy swojej szerokości.',
  what:'`flex-grow` określa, ile wolnego miejsca może dostać element Flexboxa. Gdy tylko pole ma wartość `1`, dostaje całą dodatkową przestrzeń.',
  html:SEARCH_HTML,
  start:SEARCH_START,
  answer:SEARCH_START+'\n.pole {\n  flex-grow: 1;\n}',
  checks:[
    C.style('.wyszukiwarka','display','flex','Pasek używa Flexboxa'),
    C.style('.pole','flex-grow','1','Pole zajmuje wolne miejsce'),
    C.style('.wyszukiwarka > button','flex-grow','0','Przycisk zachowuje swoją szerokość')
  ],
  steps:['Przyjrzyj się wolnemu miejscu za przyciskiem.','Dodaj osobną regułę dla pola.','Odśwież podgląd i porównaj szerokość pola oraz przycisku.'],
  tip:'Dodaj `.pole { flex-grow: 1; }` poniżej reguły kontenera.',
  extra:'Dodatkowy eksperyment: daj polu `flex-grow: 1`, a przyciskowi `flex-grow: 2`. Przycisk dostanie dwie części wolnego miejsca, a pole jedną. Przed zaliczeniem usuń regułę przycisku.'
});

const TRACKS_START = '.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}';
addLayoutLesson({
  title:'Grid — osobne odstępy rzędów i kolumn',
  goal:'W galerii ustaw 24 px między rzędami i 8 px między kolumnami. Spróbuj osobnych właściwości, a potem uzyskaj to samo skrótem `gap`.',
  what:'`row-gap` steruje odstępem między rzędami, a `column-gap` między kolumnami. W zapisie `gap: 24px 8px` pierwsza wartość oznacza odstęp między rzędami.',
  start:TRACKS_START,
  answer:TRACKS_START.replace('\n}', '\n  row-gap: 24px;\n  column-gap: 8px;\n}'),
  checks:[
    C.style('.galeria','display','grid','Galeria używa Grida'),
    C.style('.galeria','row-gap','24px','Między rzędami są 24 px'),
    C.style('.galeria','column-gap','8px','Między kolumnami jest 8 px')
  ],
  steps:['Zmień jeden suwak w demonstracji i nazwij odstęp, który się zmienia.','Wpisz obie właściwości w regule kontenera.','Zamień je na `gap: 24px 8px` i sprawdź ponownie.'],
  tip:'Pierwsza wartość skrótu `gap` odpowiada `row-gap`, druga odpowiada `column-gap`.'
});
const splitGapLessonId=lessons.at(-1).id;

addLayoutLesson({
  title:'Grid — karta na dwie kolumny',
  goal:'Nadaj karcie `.wyrozniona` właściwość `grid-column: span 2`. Przed odświeżeniem przewidź, która karta zmieści się obok niej.',
  what:'Grid może rozciągnąć jedno dziecko na kilka kolumn. `grid-column: span 2` rezerwuje dla karty dwie sąsiednie kolumny wraz z odstępem pomiędzy nimi.',
  start:GRID_GALLERY,
  answer:GRID_GALLERY+'\n.wyrozniona {\n  grid-column: span 2;\n}',
  checks:[
    C.custom('Galeria ma trzy kolumny',(_d,views)=>gridTracks(views[700],'.galeria','Columns').length===3),
    C.style('.wyrozniona','grid-column-start','span 2','Wyróżniona karta zajmuje dwie kolumny')
  ],
  steps:['Znajdź klasę wyróżnionej karty w HTML.','Dodaj regułę dla tej karty.','Przenieś klasę na inną kartę i zobacz, gdzie Grid ją umieści.'],
  tip:'Dodaj `.wyrozniona { grid-column: span 2; }`.',
  widths:[700]
});

addLayoutLesson({
  title:'Grid — pierwszy rząd i kolejne rzędy',
  goal:'Ustaw pierwszy rząd na 120 px przez `grid-template-rows`. Nadaj kolejnym, tworzonym automatycznie rzędom, wysokość 70 px przez `grid-auto-rows`.',
  what:'`grid-template-rows` opisuje rzędy, które zaplanujesz. Gdy kart jest więcej, Grid dodaje kolejne rzędy i używa dla nich rozmiaru z `grid-auto-rows`.',
  html:GALLERY.replace('  <article>Wyspa</article>\n',''),
  start:GRID_GALLERY,
  answer:GRID_GALLERY.replace('  gap:', '  grid-template-rows: 120px;\n  grid-auto-rows: 70px;\n  gap:'),
  checks:[
    C.style('.galeria','display','grid','Galeria używa Grida'),
    C.style('.galeria','grid-auto-rows','70px','Automatyczne rzędy mają 70 px'),
    C.custom('Pierwszy rząd ma 120 px, a drugi 70 px',(_d,views)=>{
      const [first,second]=gridTracks(views[700],'.galeria','Rows');
      return first===120&&second===70;
    })
  ],
  steps:['Ustaw wysokość pierwszego rzędu.','Ustaw wysokość automatycznych rzędów.','Dodaj w HTML siódmą kartę. Sprawdź, czy pojawił się trzeci rząd o wysokości 70 px.'],
  tip:'Obie właściwości wpisz w regule `.galeria`.',
  widths:[700]
});

addLayoutLesson({
  title:'Grid — galeria dopasowana do szerokości',
  goal:'Zastąp stałą liczbę kolumn zapisem `repeat(auto-fit, minmax(140px, 1fr))`. Wypróbuj 460, 330 i 240 px w demonstracji.',
  what:'`minmax(140px, 1fr)` określa rozmiar kolumny. `auto-fit` dobiera liczbę kolumn, które mieszczą się w dostępnym miejscu. Zajęte kolumny mogą rosnąć, a puste zostają zwinięte.',
  start:GRID_GALLERY,
  answer:GRID_GALLERY.replace('repeat(3, 1fr)','repeat(auto-fit, minmax(140px, 1fr))'),
  checks:[
    C.style('.galeria','display','grid','Galeria używa Grida'),
    C.custom('Podglądy 460, 330 i 240 px mają kolejno 3, 2 i 1 kolumnę',(_d,views)=>
      [460,330,240].every((width,index)=>gridTracks(views[width],'.galeria','Columns').filter(track=>track>0).length===3-index))
  ],
  steps:['Na 460 px poszukaj trzech kolumn.','Zmniejsz szerokość do 330 px, aby zobaczyć dwie.','Na 240 px sprawdź jedną kolumnę.'],
  tip:'Wpisz `grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));`.',
  extra:'Odstęp `gap` też się liczy. Trzy kolumny potrzebują minimum trzech szerokości kart i dwóch odstępów.',
  widths:[460,330,240]
});
const autoFitLessonId=lessons.at(-1).id;

add(9,'Emmet — skróty HTML','W pustej linii w body wpisz `nav>ul>li*3` i naciśnij Tab. Następnie dodaj `p{Witaj}` w osobnej linii i ponownie naciśnij Tab.','Emmet rozwija skróty do kodu HTML.',DOCSTART,DOCSTART.replace('  <!-- Tutaj dodaj elementy -->','  <nav><ul><li></li><li></li><li></li></ul></nav>\n  <p>Witaj</p>'),[C.many('nav ul li',3,'Trzy elementy listy'),C.text('p','Witaj','Akapit Witaj')]);
const emmetHTMLLessonId=lessons.at(-1).id;
const EMMET_MENU_HTML=`<nav class="menu">
  <a href="#">Start</a>
  <a href="#">Kontakt</a>
</nav>`;
cssTask(9,'Emmet — skróty CSS','W regule `.menu` wpisz kolejno `df`, `gap12`, `jcc` i `p20`. Każdy skrót wpisz w osobnej linii i rozwiń klawiszem Tab.','Skróty CSS generują deklaracje właściwości.', EMMET_MENU_HTML, '.menu {\n  \n}', '.menu {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  padding: 20px;\n}',[C.style('.menu','display','flex','Flexbox'),C.style('.menu','gap','12px','Odstęp 12px'),C.style('.menu','justify-content','center','Wyśrodkowanie'),C.style('.menu','padding-top','20px','Padding 20px')]);
const emmetCSSLessonId=lessons.at(-1).id;
THEORY.push({"what": "Emmet pozwala wpisywać krótkie wyrażenia zamiast całych znaczników. Poniższe tabele opisują możliwości pełnego silnika Emmet.", "example": "<nav>\n  <ul>\n    <li></li>\n    <li></li>\n    <li></li>\n  </ul>\n</nav>", "steps": ["Wybierz zakładkę HTML.", "Wpisz skrót w osobnej linii, np. `nav>ul>li*3`.", "Naciśnij Tab."], "tip": "Skróty można łączyć, aby szybko budować nawet rozbudowane struktury HTML.", "extra": ""});
THEORY.push({
  what:'Emmet zamienia krótki zapis na deklarację CSS, czyli właściwość i jej wartość. Poniżej zbudujesz regułę, która ustawia wygląd i układ menu.',
  example:lessons.at(-1).answerCSS,
  steps:[
    'Przejdź do ćwiczenia i wybierz zakładkę CSS. W regule `.menu { ... }` ustaw kursor w pustej linii między klamrami. Jeżeli zaczynasz w pustym pliku, wpisz samodzielnie selektor `.menu` i klamry.',
    'Wpisz `df` i naciśnij Tab. Otrzymasz `display: flex;`, które włącza Flexbox.',
    'Naciśnij Enter. Wpisz `gap12` i naciśnij Tab, aby uzyskać `gap: 12px;`, czyli odstęp między linkami.',
    'W kolejnej linii wpisz `jcc` i naciśnij Tab. Deklaracja `justify-content: center;` wyśrodkuje linki w menu.',
    'W ostatniej linii wpisz `p20` i naciśnij Tab. Deklaracja `padding: 20px;` doda odstęp wewnętrzny po każdej stronie menu.'
  ],
  tip:'Wpisuj po jednym skrócie w linii. Przed naciśnięciem Tab ustaw kursor bezpośrednio za ostatnim znakiem skrótu.',
  extra:''
});

// Nowe lekcje są dopisywane na końcu, aby zachować zgodność identyfikatorów
// z zapisanymi postępami oraz indeksów tablicy THEORY z lekcjami.
add(0,'Meta — informacje o stronie','W sekcji `<head>` dodaj znaczniki `meta` dla kodowania UTF-8, widoku mobilnego i krótkiego opisu strony.','Znacznik `<meta>` przekazuje przeglądarce i innym programom informacje o stronie. Nie wyświetla zwykłej treści. Najczęściej używane ustawienia dodajemy w `<head>`, blisko początku dokumentu.',
`<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <title>Moja strona</title>\n  <!-- Tutaj dodaj znaczniki meta -->\n</head>\n<body>\n  <h1>Witaj!</h1>\n  <p>To jest moja strona.</p>\n</body>\n</html>`,
`<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="Moja pierwsza strona internetowa.">\n  <title>Moja strona</title>\n</head>\n<body>\n  <h1>Witaj!</h1>\n  <p>To jest moja strona.</p>\n</body>\n</html>`,
[C.attr('meta[charset]','charset','UTF-8','Kodowanie ustawione na UTF-8'),C.attr('meta[name="viewport"]','content','width=device-width, initial-scale=1.0','Strona dopasowuje się do szerokości ekranu'),C.attr('meta[name="description"]','content',undefined,'Strona ma krótki opis')],
['Wewnątrz `<head>` dodaj `<meta charset="UTF-8">`.','Dodaj `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.','Dodaj opis strony przez `name="description"` i własny tekst w `content`.']);
THEORY.push({
  what:'Znacznik `<meta>` opisuje stronę za pomocą ustawień i krótkich informacji. Wpisujemy go w `<head>`, bo nie jest treścią, którą czytelnik ma zobaczyć na stronie. Skrót Emmet `!` tworzy podstawowy szkielet HTML; część edytorów dodaje do niego te znaczniki automatycznie.',
  example:'<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="Opis strony w jednym zdaniu.">\n  <title>Moja strona</title>\n</head>',
  steps:['`charset="UTF-8"` pozwala poprawnie wyświetlać polskie znaki, takie jak ą, ę i ł.','`viewport` mówi przeglądarce w telefonie, żeby dopasowała szerokość strony do szerokości ekranu. `initial-scale=1.0` oznacza początkowe powiększenie 100%.','`description` to krótki opis, który wyszukiwarki mogą wykorzystać jako podpowiedź w wynikach wyszukiwania.','`<meta>` jest pustym znacznikiem — nie ma osobnego tagu zamykającego. Atrybuty `name` i `content` mówią, jakiego rodzaju informację podajemy i jaka jest jej wartość.'],
  tip:'Zapisuj `charset` blisko początku `<head>`. W HTML5 poprawny jest zapis `<meta charset="UTF-8">` — ukośnik przed `>` nie jest potrzebny.',
  extra:'Inne informacje, np. ikona karty (`<link rel="icon" href="favicon.ico">`) albo podłączenie CSS, również umieszczamy zwykle w `<head>`. Tytuł karty zapisujemy osobnym znacznikiem `<title>`, a nie w `meta`.'
});

cssTask(5,'Jedna fiszka, trzy pliki','W zakładce CSS ustaw kolor `#4149a4` dla `h1` i rozmiar tekstu `18px` dla `p`.','Zakładka CSS odpowiada plikowi `style.css` z demonstracji. Zobacz w podglądzie, jak każda reguła zmienia wygląd tekstu.','<h1>Jaka jest stolica Polski?</h1>\n<p>Warszawa</p>','/* Dopisz style dla h1 i p */','h1 {\n  color: #4149a4;\n}\np {\n  font-size: 18px;\n}',[C.style('h1','color','rgb(65, 73, 164)','Nagłówek ma ustawiony kolor'),C.style('p','font-size','18px','Akapit ma ustawiony rozmiar tekstu')],['W zakładce CSS wpisz regułę `h1 { color: #4149a4; }`.','Dodaj regułę `p { font-size: 18px; }`.']);
const flashcardLessonId=lessons.at(-1).id;
THEORY.push({
  what:'Gdy strona rośnie, osobne pliki ułatwiają znalezienie kodu, który chcesz zmienić. W tej fiszce pytanie, przycisk i ukryta odpowiedź są w `index.html`. Wygląd zmieniasz w `style.css`, a reakcję na kliknięcie w `script.js`. Kilka podstron może korzystać z tych samych stylów i skryptów, więc wspólną zmianę wprowadzasz w jednym miejscu. Kliknij „Pokaż odpowiedź”, żeby zobaczyć, jak działa skrypt.',
  example:'',
  steps:[],
  tip:'Gdy pliki leżą obok siebie, w `href` i `src` wystarczą ich nazwy. `defer` sprawia, że zewnętrzny skrypt uruchomi się po odczytaniu HTML. W wersji inline `<script>` jest na końcu `<body>`, już za przyciskiem i odpowiedzią.',
  extra:''
});

const semanticArticle = `  <section>
    <h2>Nasze zajęcia</h2>
    <article>
      <h3>Klub gier planszowych</h3>
      <p>Spotykamy się w piątki.</p>
    </article>
  </section>
  <aside>Przynieś swoją ulubioną grę.</aside>`;
const semanticNav = '  <nav><a href="#zajecia">Zajęcia</a></nav>';
const semanticFooter = '<footer>Kontakt z klubem</footer>';
const semanticStart = `<header><h1>Klub szkolny</h1></header>
<nav>
  <a href="#zajecia">Zajęcia</a>
  <main id="zajecia">
${semanticArticle}
  </main>
</nav>
<main>${semanticFooter}</main>`;
const semanticAnswer = `<header>
  <h1>Klub szkolny</h1>
${semanticNav}
</header>
<main id="zajecia">
${semanticArticle}
</main>
${semanticFooter}`;
const oneVisibleMain = C.custom('Strona ma jeden widoczny obszar główny', d=>
  [...d.querySelectorAll('main')].filter(node=>
    node.getClientRects().length>0 && d.defaultView.getComputedStyle(node).visibility==='visible').length===1);
const mainAtPageLevel = C.custom('Treść główna jest na poziomie nagłówka i stopki', d=>
  !!d.querySelector('body > main:not([hidden])') && !d.querySelector('header main, nav main, aside main, article main, footer main'));
const headerNavigation = C.custom('Nawigacja jest w nagłówku i poza obszarem głównym', d=>
  !!d.querySelector('header nav') && !d.querySelector('nav main, main nav'));

add(3,'Napraw semantyczny HTML',
  'Przenieś nawigację do nagłówka, zostaw jeden widoczny `<main>` na jego właściwą treść, a stopkę umieść pod nim. Zachowaj teksty i nagłówki.',
  'Znacznik otwierający i zamykający wyznaczają, które elementy są w środku. Popraw układ znaczników w kodzie.',
  semanticStart,semanticAnswer,[
    oneVisibleMain,mainAtPageLevel,headerNavigation,
    C.text('header h1','Klub szkolny','Nagłówek zachowuje tytuł klubu'),
    C.text('header nav a','Zajęcia','Menu zachowuje link do zajęć'),
    C.text('main section h2','Nasze zajęcia','Sekcja zachowuje swój nagłówek'),
    C.text('main section article h3','Klub gier planszowych','Artykuł zachowuje swój nagłówek'),
    C.text('main article p','Spotykamy się w piątki.','Artykuł zachowuje opis spotkań'),
    C.text('main aside','Przynieś swoją ulubioną grę.','Treść poboczna pozostaje w aside'),
    C.text('body > footer','Kontakt z klubem','Stopka strony zachowuje dane kontaktowe'),
    C.order('header','main','Nagłówek jest przed treścią główną'),
    C.order('main','body > footer','Stopka jest po treści głównej')
  ],['W nagłówku, pod <h1>, wstaw <nav> z linkiem. Zamknij nawigację, zanim otworzysz <main>.','Usuń znaczniki <main> i </main> otaczające samą stopkę. Zostaw <footer> po głównej treści.']);
const repairSemanticsId=lessons.at(-1).id;
THEORY.push({
  what:'Semantyka to znaczenie elementów. Z samych znaczników przeglądarka i czytnik ekranu mogą rozpoznać menu, treść główną i stopkę, nawet gdy strona nie ma jeszcze stylów.',
  example:semanticAnswer,
  steps:[
    '`<header>` wprowadza do strony, a `<nav>` grupuje ważne linki. Na tej stronie menu jest w nagłówku. W innych układach może wystąpić także w treści głównej.',
    '`<main>` obejmuje najważniejszą treść. Dokument może mieć tylko jeden widoczny `<main>`. Nie umieszczaj go w `<nav>` ani wewnątrz nagłówka czy stopki.',
    '`<section>` grupuje treść o jednym temacie i zwykle ma nagłówek. `<article>` może być czytany samodzielnie, a `<aside>` służy na treść poboczną.',
    '`<footer>` zamyka stronę lub wybraną część, np. artykuł. W tym ćwiczeniu kolejność na poziomie `<body>` to nagłówek, główna treść i stopka.'
  ],
  tip:'Wcięcie pokazuje w kodzie, co leży wewnątrz innego elementu. O zagnieżdżeniu decydują znaczniki, nie spacje.',
  extra:'Przeglądarka może wyświetlić stronę pomimo błędów. Sprawdź znaczenie i położenie elementów także w kodzie.'
});

const lessonResetCSS = `/* Skrócony reset do ćwiczenia */
body, h1, ul {
  margin: 0;
  padding: 0;
}

ul {
  list-style: none;
}`;
const resetBody = `<h1>Klub szkolny</h1>
<ul>
  <li>Planszówki</li>
  <li>Robotyka</li>
</ul>`;
const resetAnswerHTML = `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Klub szkolny</title>
  <link rel="stylesheet" href="reset.css">
  <link rel="stylesheet" href="style.css">
</head>
<body>
${resetBody}
</body>
</html>`;
const resetAnswerCSS = 'h1 {\n  margin-bottom: 16px;\n}';
add(5,'Reset CSS — zacznij od wspólnych ustawień',
  'W zakładce HTML podepnij `reset.css` przed `style.css`. W zakładce CSS ustaw pod nagłówkiem `margin-bottom: 16px`.',
  'Gotowy reset jest dostępny w tym ćwiczeniu. Zakładka CSS odpowiada zawartości pliku style.css.',
  resetAnswerHTML.replace('  <link rel="stylesheet" href="reset.css">','  <!-- Podepnij reset.css tutaj. -->'),
  resetAnswerHTML,[
    C.order('head link[rel~="stylesheet"][href="reset.css"]','head link[rel~="stylesheet"][href="style.css"]','Reset jest podpięty przed style.css'),
    C.style('body','margin','0px','Reset usuwa domyślny margines strony'),
    C.style('ul','padding','0px','Reset usuwa domyślne wcięcie listy'),
    C.style('ul','list-style-type','none','Reset usuwa punktory listy'),
    C.style('h1','margin-bottom','16px','Własny styl dodaje 16 px pod nagłówkiem')
  ],['W head dodaj <link rel="stylesheet" href="reset.css"> nad linkiem do style.css.','W zakładce CSS dodaj h1 { margin-bottom: 16px; }.'],
  {mode:'both',starterCSS:'/* Dopisz odstęp pod nagłówkiem. */',answerCSS:resetAnswerCSS});
const cssResetLessonId=lessons.at(-1).id;
THEORY.push({
  what:'Przeglądarka sama nadaje stronie część wyglądu. Nawet bez naszego CSS nagłówki mają odstępy, a lista ma wcięcie i punktory. Te wbudowane reguły mogą się różnić między przeglądarkami. Reset CSS to arkusz, który usuwa wybrane ustawienia, aby łatwiej zacząć od podobnego wyglądu.',
  example:'<link rel="stylesheet" href="reset.css">\n<link rel="stylesheet" href="style.css">',
  steps:[
    'Pobierz gotowy reset, np. Meyer Reset, skopiuj jego kod do pliku `reset.css` i zapisz plik obok `index.html`. W ćwiczeniu używamy krótkiej wersji, którą można przeczytać w całości.',
    '`<link>` podłącza osobny plik. `rel="stylesheet"` mówi, że to arkusz stylów, a `href` podaje jego nazwę.',
    'Podłącz `reset.css` jako pierwszy. Przy regułach o tej samej sile, np. dwóch regułach dla `h1`, późniejsza reguła z `style.css` może przywrócić wybrany odstęp.'
  ],
  tip:'Gdy reset usuwa punktory lub odstępy, połączone z nimi wskazówki wizualne zaprojektuj we własnym CSS.',
  extra:'W podglądzie tego ćwiczenia oba pliki są dostępne lokalnie. W swoim projekcie zapisz je w folderze strony.'
});

const namedGridHTML = `<header class="klub">
  <h1 class="tytul">Klub</h1>
  <nav class="nawigacja">
    <ul>
      <li><a href="#start">Start</a></li>
      <li><a href="#kontakt">Kontakt</a></li>
    </ul>
  </nav>
</header>`;
const namedGridCSS = `.klub {
  display: grid;
  grid-template-columns: auto 1fr auto;
  grid-template-areas: "tytul . menu";
  align-items: center;
  gap: 8px;
}

.tytul {
  grid-area: tytul;
}

.nawigacja {
  grid-area: menu;
}

.nawigacja ul {
  display: flex;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}`;
function gridAreas(d,selector,rows){
  const element=d.querySelector(selector);
  if(!element)return false;
  const areas=d.defaultView.getComputedStyle(element).gridTemplateAreas;
  return (areas.match(/"[^"]+"/g)||[]).map(row=>row.slice(1,-1).trim().split(/\s+/).join(' ')).join('|')===rows.join('|');
}
function inHorizontalOrder(d,first,second){
  const a=d.querySelector(first)?.getBoundingClientRect();
  const b=d.querySelector(second)?.getBoundingClientRect();
  return !!a && !!b && a.width>0 && b.width>0 && a.right<=b.left+1 && a.top<b.bottom && b.top<a.bottom;
}
function gridItemNamed(d,selector,name){
  const element=d.querySelector(selector);
  if(!element)return false;
  const {gridRowStart,gridColumnStart}=d.defaultView.getComputedStyle(element);
  return gridRowStart===name && gridColumnStart===name;
}
cssTask(6,'Grid — nazwane obszary',
  'W nagłówku ułóż trzy kolumny `auto 1fr auto`. Wpisz obszary `"tytul . menu"`, przypisz im tytuł i nawigację, a linki menu ułóż Flexboxem w rzędzie.',
  'Kropka pozostawia pustą komórkę. Środkowa kolumna zabiera wolne miejsce między tytułem i menu.',
  namedGridHTML,
  `.klub {
  /* Siatka nagłówka */
}
.tytul {
  /* Obszar tytułu */
}
.nawigacja {
  /* Obszar menu */
}
.nawigacja ul {
  margin: 0;
  padding: 0;
  list-style: none;
  /* Układ linków */
}`,namedGridCSS,[
    C.style('.klub','display','grid','Nagłówek używa Grid'),
    C.custom('Siatka ma obszary tytul i menu oraz pustą środkową komórkę',d=>gridAreas(d,'.klub',['tytul . menu'])),
    C.custom('Przy szerszym oknie rośnie środkowa kolumna, a boczne dopasowują się do treści',(_d,views)=>{
      const narrow=gridTracks(views[480],'.klub','Columns');
      const wide=gridTracks(views[700],'.klub','Columns');
      return narrow.length===3 && wide.length===3 &&
        Math.abs(narrow[0]-wide[0])<1 && wide[1]>narrow[1] && Math.abs(narrow[2]-wide[2])<1;
    }),
    C.custom('Tytuł i nawigacja są przypisane do obszarów i stoją obok siebie',d=>gridItemNamed(d,'.tytul','tytul') && gridItemNamed(d,'.nawigacja','menu') && inHorizontalOrder(d,'.tytul','.nawigacja')),
    C.style('.nawigacja ul','display','flex','Lista nawigacji używa Flexboxa'),
    C.custom('Linki leżą w rzędzie w kolejności Start, Kontakt',d=>inHorizontalOrder(d,'.nawigacja li:first-child','.nawigacja li:last-child'))
  ],['Zacznij od display: grid i grid-template-columns: auto 1fr auto.','Dodaj grid-template-areas: "tytul . menu". Ustaw grid-area: tytul na .tytul i grid-area: menu na .nawigacja.','Dodaj display: flex w regule .nawigacja ul.']);
const namedGridLessonId=lessons.at(-1).id;
lessons.at(-1).checkWidths=[480,700];
THEORY.push({
  what:'Nazwany obszar Grid to miejsce w siatce, któremu nadajemy nazwę. Zacznij od dwóch elementów w nagłówku: jednego tytułu i jednego menu.',
  example:`.klub {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas: "tytul menu";
}

.tytul {
  grid-area: tytul;
}

.nawigacja {
  grid-area: menu;
}`,
  steps:[
    '`display: grid` zamienia nagłówek w siatkę. `grid-template-columns: 1fr 1fr` dzieli wolne miejsce między dwie kolumny po równo.',
    'W `grid-template-areas: "tytul menu"` jeden tekst w cudzysłowie opisuje jeden wiersz. Pierwsze słowo to nazwa lewej komórki, a drugie słowo to nazwa prawej.',
    'Tytuł z klasą `.tytul` dostaje `grid-area: tytul`, a nawigacja z klasą `.nawigacja` dostaje `grid-area: menu`. Wartość po `grid-area:` ma pasować do nazwy na mapie.'
  ],
  tip:'W ćwiczeniu zostawisz jedną nienazwaną komórkę między tytułem i menu. Na mapie oznaczysz ją kropką w `"tytul . menu"`. Przy `auto 1fr auto` dwie boczne kolumny dopasują się do treści, a środkowa zajmie wolne miejsce.',
  extra:'Siatka rozmieści tytuł i całe menu. Flexbox wewnątrz menu ułoży linki obok siebie.'
});

addJavaScriptLesson({
  title:'Pierwsza funkcja — parametr i wynik',
  goal:'Uzupełnij funkcję `powitanie`, aby zwracała tekst „Cześć, Ola!” dla argumentu „Ola”. Wywołaj ją też z innym imieniem.',
  what:'Funkcja to nazwany fragment kodu, który można wykonać wielokrotnie. `function` rozpoczyna definicję. Po nazwie, w nawiasach, wpisujemy parametr. Klamry obejmują instrukcje funkcji.',
  example:'function powitanie(imie) {\n  return "Cześć, " + imie + "!";\n}\n\nconsole.log(powitanie("Ola"));',
  steps:[
    '`powitanie("Ola")` wywołuje funkcję. Wartość "Ola" podana przy wywołaniu to argument. W środku funkcji jest dostępna pod nazwą parametru `imie`.',
    '`return` kończy działanie funkcji i oddaje wynik tam, gdzie została wywołana.',
    '`console.log` pokazuje oddany tekst w konsoli. Zmień argument, żeby zobaczyć inny wynik.'
  ],
  tip:'W środku funkcji dopisz `return "Cześć, " + imie + "!";`.',
  start:'function powitanie(imie) {\n  // Zwróć powitanie.\n}\n\nconsole.log(powitanie("Ola"));',
  answer:'function powitanie(imie) {\n  return "Cześć, " + imie + "!";\n}\n\nconsole.log(powitanie("Ola"));\nconsole.log(powitanie("Kuba"));',
  checks:[
    C.custom('Funkcja zwraca powitanie z imieniem dla różnych argumentów',d=>
      d.functionResults?.length===2 && d.functionResults.every(({argument,value})=>value==='Cześć, '+argument+'!'))
  ]
});
const firstFunctionLessonId=lessons.at(-1).id;
lessons.at(-1).testFunction={name:'powitanie',args:['Iga','Antek']};

const namedHandlerMarkup='<button id="pokaz" type="button">Pokaż</button>\n<p id="wynik" aria-live="polite"></p>';
addJavaScriptLesson({
  title:'Funkcja uruchamiana przez zdarzenie',
  goal:'Przekaż funkcję `pokazKomunikat` do `addEventListener`, aby komunikat pojawił się dopiero po kliknięciu przycisku.',
  what:'Przeglądarka zgłasza zdarzenie, gdy ktoś kliknie przycisk. Funkcja obsługi zdarzenia to kod, który przeglądarka uruchamia w odpowiedzi na nie.',
  example:'const przycisk = document.getElementById("pokaz");\nconst wynik = document.getElementById("wynik");\n\nfunction pokazKomunikat(event) {\n  wynik.textContent = "Przycisk działa!";\n}\n\nprzycisk.addEventListener("click", pokazKomunikat);',
  steps:[
    '`addEventListener` przyjmuje nazwę zdarzenia i funkcję, którą ma później wywołać.',
    'Zapis `pokazKomunikat` przekazuje funkcję. Dopisanie nawiasów, `pokazKomunikat()`, wywołałoby ją od razu.',
    'Przeglądarka przekazuje do funkcji obiekt zdarzenia. Parametr `event` pozwala odczytać informacje o zdarzeniu. W kolejnym ćwiczeniu z formularzem użyjemy go do zatrzymania domyślnej akcji.'
  ],
  tip:'Użyj `przycisk.addEventListener("click", pokazKomunikat);`.',
  markup:namedHandlerMarkup,
  start:'const przycisk = document.getElementById("pokaz");\nconst wynik = document.getElementById("wynik");\n\nfunction pokazKomunikat(event) {\n  wynik.textContent = "Przycisk działa!";\n}\n\n// Połącz zdarzenie z funkcją.',
  answer:'const przycisk = document.getElementById("pokaz");\nconst wynik = document.getElementById("wynik");\n\nfunction pokazKomunikat(event) {\n  wynik.textContent = "Przycisk działa!";\n}\n\nprzycisk.addEventListener("click", pokazKomunikat);',
  samples:[''],
  checks:[
    C.custom('Przed kliknięciem komunikat jest pusty',d=>d.start.output===''),
    C.custom('Kliknięcie wyświetla komunikat',d=>d.runs[0]?.output==='Przycisk działa!'),
    C.custom('Przycisk otrzymuje nazwaną funkcję pokazKomunikat',d=>d.namedClickHandler)
  ]
});
const eventFunctionLessonId=lessons.at(-1).id;

addJavaScriptLesson({
  title:'Zasięg zmiennych i czytelne nazwy',
  goal:'W funkcji zadeklaruj lokalną zmienną `nazwaGrupy` z tekstem „Grupa A”. Pokaż ją dwa razy: wewnątrz bloku i zaraz po nim. Na końcu pokaż zewnętrzną nazwę „Klub”.',
  what:'Zasięg mówi, w której części kodu można użyć zmiennej. Funkcja widzi zmienne z miejsca, w którym została zdefiniowana. Zmienne zadeklarowane w funkcji są dostępne wewnątrz niej. `let` i `const` zadeklarowane w bloku, czyli między klamrami, są dostępne tylko w tym bloku.',
  example:'const nazwaKlubu = "Klub";\n\nfunction pokazGrupe() {\n  const nazwaGrupy = "Grupa A";\n  {\n    let opisSpotkania = nazwaGrupy;\n    console.log(opisSpotkania);\n  }\n  console.log(nazwaGrupy);\n}\n\npokazGrupe();\nconsole.log(nazwaKlubu);',
  steps:[
    'Instrukcje w bloku wewnątrz funkcji widzą `nazwaGrupy`. Po bloku funkcja nadal widzi tę zmienną, bo zadeklarowano ją przed blokiem.',
    '`opisSpotkania` istnieje tylko wewnątrz bloku. Poza funkcją możesz użyć `nazwaKlubu`, a próba odczytania tam `nazwaGrupy` spowoduje błąd.',
    'Nazwę wielowyrazową zwykle piszemy w `camelCase`: pierwsze słowo zaczyna się małą literą, a kolejne wielką. Przykład to `opisSpotkania`. Nazwa mówi, co przechowuje zmienna.'
  ],
  tip:'Przenieś deklarację `const nazwaGrupy` między linię `function pokazGrupe() {` a klamrę bloku.',
  extra:'W starszym kodzie spotkasz var. Zadeklarowane w funkcji var ma zasięg funkcji, nawet jeśli zapisano je w bloku. Myślnik w JS oznacza odejmowanie, więc zapis nazwa-grupy nadaje się np. na klasę CSS.',
  start:'const nazwaKlubu = "Klub";\n\nfunction pokazGrupe() {\n  {\n    const nazwaGrupy = "Grupa A";\n    let opisSpotkania = nazwaGrupy;\n    console.log(opisSpotkania);\n  }\n  console.log(nazwaGrupy);\n}\n\npokazGrupe();\nconsole.log(nazwaKlubu);',
  answer:'const nazwaKlubu = "Klub";\n\nfunction pokazGrupe() {\n  const nazwaGrupy = "Grupa A";\n  {\n    let opisSpotkania = nazwaGrupy;\n    console.log(opisSpotkania);\n  }\n  console.log(nazwaGrupy);\n}\n\npokazGrupe();\nconsole.log(nazwaKlubu);',
  checks:[
    C.custom('W bloku i zaraz po nim pojawia się Grupa A, a poza funkcją Klub',d=>d.start.logs.join('|')==='Grupa A|Grupa A|Klub'),
    C.custom('Zmienna lokalna ma nazwę nazwaGrupy zapisaną w camelCase',d=>d.localGroupName)
  ]
});
const scopeLessonId=lessons.at(-1).id;

const signupForm = `<form id="zapisy">
  <label for="imie">Imię</label>
  <input id="imie" name="imie" required>
  <label for="aktywnosc">Aktywność</label>
  <select id="aktywnosc" name="aktywnosc">
    <option value="planszówki">Planszówki</option>
    <option value="robotyka">Robotyka</option>
  </select>
  <button type="submit">Zapisz się</button>
</form>
<p id="wynik" aria-live="polite"></p>`;
const signupScript = `const formularz = document.querySelector("#zapisy");
const wynik = document.querySelector("#wynik");

function obsluzFormularz(event) {
  event.preventDefault();
  const imie = formularz.elements.imie.value;
  const aktywnosc = formularz.elements.aktywnosc.value;
  wynik.textContent = imie + " — wybrana aktywność: " + aktywnosc + ".";
}

formularz.addEventListener("submit", obsluzFormularz);`;
const signupStarter = `const formularz = document.querySelector("#zapisy");
const wynik = document.querySelector("#wynik");

function obsluzFormularz(event) {
  // Zatrzymaj wysłanie, odczytaj oba pola i wstaw komunikat.
}

// Podłącz funkcję do zdarzenia submit na formularzu.`;
const signupSamples=[
  {fields:{imie:'Alicja',aktywnosc:'planszówki'}},
  {fields:{imie:'Bartek',aktywnosc:'robotyka'}},
  {fields:{imie:'Alicja',aktywnosc:'robotyka'}}
];
const signupChecks=[
  C.custom('Komunikat pojawia się dopiero po wysłaniu formularza',d=>
    d.start.output==='' && d.runs.length===3 && d.runs.every(run=>run.submitted && run.output)),
  C.custom('Kod zatrzymuje domyślne wysłanie formularza',d=>d.runs.length===3 && d.runs.every(run=>run.prevented)),
  C.custom('Komunikat na stronie zawiera właściwe imię i aktywność dla każdego zestawu danych',d=>{
    const outputs=d.runs.map(run=>run.output.toLocaleLowerCase('pl'));
    return new Set(outputs).size===3 && d.runs.every(({fields},index)=>
      Object.values(fields).every(value=>outputs[index].includes(value.toLocaleLowerCase('pl'))));
  })
];
addJavaScriptLesson({
  title:'Formularz — odczytaj dane po wysłaniu',
  goal:'Obsłuż wysłanie formularza i pokaż pod nim np. „Ola — wybrana aktywność: robotyka.”. Wstaw aktualne imię i wybraną aktywność.',
  what:'Gdy użytkownik wyśle poprawnie wypełniony formularz, przeglądarka zgłasza zdarzenie `submit` na elemencie `<form>`. Może je wywołać przycisk `type="submit"` albo Enter w polu tekstowym.',
  example:signupScript,
  steps:[
    '`document.querySelector("#zapisy")` szuka elementu pasującego do selektora CSS. Znak # oznacza identyfikator, więc szukamy formularza z `id="zapisy"`.',
    'W `formularz.addEventListener("submit", obsluzFormularz)` przekazujemy funkcję do późniejszego wywołania. `event.preventDefault()` zatrzymuje domyślną akcję, która mogłaby przenieść na inną stronę.',
    '`formularz.elements` daje dostęp do kontrolek. `formularz.elements.imie.value` odczytuje aktualną wartość pola z `name="imie"`. Tak samo odczytujemy wybraną opcję z listy `aktywnosc`.',
    '`+` łączy kawałki tekstu. `wynik.textContent` wstawia gotowy tekst do akapitu pod formularzem.'
  ],
  tip:'Podepnij zdarzenie do formularza, a odczyt obu pól umieść w środku funkcji, aby pobrać dane w chwili wysłania.',
  extra:'Atrybut required wymaga uzupełnienia imienia. Wypróbuj wysłanie pustego formularza, potem wpisz imię i naciśnij Enter.',
  start:signupStarter,answer:signupScript,
  markup:'<h1>Zapisy do klubu</h1>\n'+signupForm,samples:signupSamples,checks:signupChecks
});
const submitLessonId=lessons.at(-1).id;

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
${signupForm.split('\n').map(line=>'    '+line).join('\n')}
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
add(8,'Projekt — strona zapisów na zajęcia',
  'W HTML popraw strukturę nagłówka, nawigacji, głównej treści i stopki. W CSS ułóż menu Flexboxem oraz obszary `zapisy` i `informacje` Gridem. Dodaj odstęp 16 px między obszarami, tło `#e0e7ff` w nagłówku i ramkę `2px solid #4149a4` oraz padding 16 px w sekcji zapisów. Przy 600 px i mniej ustaw jedną kolumnę z formularzem nad informacjami. W JS po wysłaniu pokaż np. „Ola — wybrana aktywność: robotyka.”.',
  'Przejdź kolejno przez zakładki HTML, CSS i JavaScript. Uruchom kod, wypróbuj formularz, a potem uruchom automatyczne testy.',
  projectHTML.replace('<header class="naglowek">','<div class="naglowek">').replace('</header>','</div>').replace('<main class="uklad">','<div class="uklad">').replace('</main>','</div>').replace('<footer>Klub szkolny</footer>','<div>Klub szkolny</div>'),
  projectHTML,[
    oneVisibleMain,mainAtPageLevel,headerNavigation,
    C.text('header h1','Zapisy do klubu','Nagłówek zawiera tytuł strony'),
    C.exists('main section form#zapisy','Formularz znajduje się w sekcji treści głównej'),
    C.exists('#zapisy button[type="submit"], #zapisy button:not([type]), #zapisy input[type="submit"]','Formularz ma przycisk wysyłający'),
    C.text('main aside h2','Informacje','Informacje są w elemencie aside'),
    C.text('body > footer','Klub szkolny','Stopka jest na końcu strony'),
    C.order('main','body > footer','Stopka jest po treści głównej'),
    C.style('.uklad','display','grid','Główna treść używa Grid'),
    C.custom('Nazwane obszary leżą obok siebie na komputerze i pod sobą na telefonie',(_d,views)=>
      gridAreas(views[601],'.uklad',['zapisy informacje']) && gridTracks(views[601],'.uklad','Columns').length===2 &&
      gridAreas(views[600],'.uklad',['zapisy','informacje']) && gridTracks(views[600],'.uklad','Columns').length===1 &&
      gridItemNamed(views[601],'.zapisy','zapisy') && gridItemNamed(views[601],'.informacje','informacje') &&
      views[600].querySelector('.zapisy').getBoundingClientRect().bottom <= views[600].querySelector('.informacje').getBoundingClientRect().top),
    C.style('.uklad','gap','16px','Między obszarami jest 16 px odstępu'),
    C.style('.menu','display','flex','Menu używa Flexboxa'),
    C.custom('Linki menu leżą obok siebie',d=>inHorizontalOrder(d,'.menu li:first-child','.menu li:last-child')),
    C.style('.naglowek','background-color','rgb(224, 231, 255)','Nagłówek ma wskazany kolor tła'),
    C.style('.zapisy','padding','16px','Sekcja zapisów ma 16 px paddingu'),
    C.style('.zapisy','border','2px solid rgb(65, 73, 164)','Sekcja zapisów ma wskazaną ramkę')
  ],[
    'Najpierw zastąp kontenery div znacznikami header, main i footer. Zachowaj klasy oraz formularz i jego pola.',
    'Ustaw display: grid na .uklad i przypisz sekcje przez grid-area. W regule @media opisz każdy obszar w oddzielnym wierszu. Na .menu ustaw display: flex.',
    'Użyj reguł .naglowek i .zapisy do dodania tła, ramki i odstępu wewnętrznego.',
    'Na formularzu nasłuchuj submit. W funkcji wywołaj event.preventDefault(), odczytaj oba pola przez formularz.elements i ustaw wynik.textContent.'
  ],{mode:'full',starterCSS:'/* Dodaj układ i style strony. */',answerCSS:projectCSS});
const signupProject=lessons.at(-1);
Object.assign(signupProject,{
  starterJS:signupStarter,answerJS:signupScript,samples:signupSamples,
  scriptChecks:signupChecks,checkWidths:[601,600],widePreview:true
});
THEORY.push({
  what:'Połączysz wszystko w jednej stronie. HTML opisuje, gdzie jest nawigacja i jaka jest główna treść. CSS rysuje i styluje układ. JavaScript reaguje, gdy ktoś wysyła formularz.',
  example:'',
  steps:[
    'Popraw znaczniki strony, zachowując klasy CSS oraz identyfikatory formularza i akapitu.',
    'W szerokim układzie postaw formularz i informacje obok siebie. W wąskim układzie ustaw je jeden pod drugim. Menu w nagłówku ułóż Flexboxem.',
    'Nadaj tło i obramowanie, potem podepnij obsługę wysłania formularza. Sprawdź dwa różne zgłoszenia i obejrzyj stronę w widoku telefonu.'
  ],
  tip:'Po każdym kroku użyj przycisku „Sprawdź odpowiedź”. Lista wyników pokaże, które warunki już spełniasz.',
  extra:'Identyfikatory i nazwy pól łączą kod formularza z JavaScriptem. Klasy pomagają wskazać elementy, które chcesz ostylować.'
});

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
  ['p','Wybiera wszystkie akapity, niezależnie od ich klas i położenia.'],
  ['.karta','Wybiera każdy element z klasą karta. W przykładzie pasują akapit i sekcja.'],
  ['#kontakt','Wybiera element z id="kontakt". Identyfikator powinien być unikalny w dokumencie.'],
  ['p.karta','Bez spacji oba warunki dotyczą tego samego elementu. Pasuje tylko akapit, który sam ma klasę karta.'],
  ['.karta p','Spacja oznacza dowolne zagnieżdżenie. Pasują dwa akapity w sekcji, w tym ten wewnątrz div.'],
  ['.karta > p','Znak > wymaga bezpośredniego dziecka. Pasuje akapit umieszczony prosto w sekcji.'],
  ['h2, p','Przecinek tworzy listę selektorów. Wystarczy pasować do jednego z nich, więc zaznaczone są nagłówki i akapity.']
];
const selectorStyles = [
  ['p','font-size','18px','18 px dla wszystkich akapitów'],
  ['.karta','background-color','#e0e7ff','Tło dla obu elementów z klasą karta','rgb(224, 231, 255)'],
  ['#kontakt','border','2px solid #2563eb','Niebieska ramka tylko dla kontaktu','2px solid rgb(37, 99, 235)'],
  ['p.karta','border-radius','12px','Zaokrąglenie tylko akapitu z klasą karta'],
  ['.karta p','color','#166534','Zielony tekst we wszystkich akapitach wewnątrz karty','rgb(22, 101, 52)'],
  ['.karta > p','border-left','4px solid #d97706','Pomarańczowa ramka tylko dla akapitu bezpośrednio w karcie','4px solid rgb(217, 119, 6)'],
  ['h2, p','margin-bottom','12px','Odstęp pod wszystkimi nagłówkami h2 i akapitami']
];
const selectorAnswer = selectorStyles.map(([selector,property,value])=>`${selector} {\n  ${property}: ${value};\n}`).join('\n\n');
cssTask(5,'Selektory CSS — znacznik, klasa i id',
  'Użyj selektorów pokazanych w teorii. Ustaw akapitom `font-size: 18px`, kartom `background-color: #e0e7ff`, a kontaktowi `border: 2px solid #2563eb`. Zaokrąglij tylko akapit z klasą karta przez `border-radius: 12px`. Akapitom wewnątrz karty nadaj `color: #166534`, a tylko bezpośredniemu dziecku dodaj `border-left: 4px solid #d97706`. Jedną regułą z przecinkiem ustaw `margin-bottom: 12px` dla `h2` i `p`.',
  'Sprawdź, które elementy dostają dany styl. W HTML jest zarówno akapit z klasą karta, jak i sekcja z tą samą klasą, która zawiera inne akapity.',
  selectorLessonHTML,
  `/* Znacznik, klasa i identyfikator */

/* Zapis bez spacji, ze spacją i ze znakiem > */

/* Lista selektorów oddzielona przecinkiem */`,
  selectorAnswer,[
    ...selectorStyles.map(([selector,property,value,label,computed=value])=>C.custom(label,d=>
      !!d.body.querySelector(selector) && [...d.body.querySelectorAll('*')].every(element=>
        (d.defaultView.getComputedStyle(element).getPropertyValue(property)===computed)===element.matches(selector)))),
    C.cssRule(/(?:^|[\n}])\s*(?:h2,\s*p|p,\s*h2)\s*\{[^}]*\bmargin-bottom:\s*12px\b/i,'Nagłówki i akapity są w jednej regule z przecinkiem')
  ],[
    'Zacznij od reguł p, .karta i #kontakt. Przed nazwą znacznika nie ma znaku, przed klasą jest kropka, a przed id jest #.',
    'Użyj p.karta dla akapitu z klasą, .karta p dla wszystkich akapitów wewnątrz karty oraz .karta > p dla bezpośredniego dziecka.',
    'Zapisz h2, p { margin-bottom: 12px; }. Przecinek pozwala użyć jednej reguły dla obu selektorów.'
  ]);
const cssSelectorsLessonId=lessons.at(-1).id;
THEORY.push({
  what:'Selektor to część reguły CSS przed klamrą. Określa, które elementy dostaną styl. Możesz wskazać element po nazwie znacznika, klasie lub identyfikatorze, a także połączyć kilka warunków.',
  example:`p { font-size: 18px; }
.karta { background-color: #e0e7ff; }
#kontakt { border: 2px solid #2563eb; }`,
  steps:[
    '`p` wybiera akapity po znaczniku, `.karta` wybiera elementy z klasą `karta`, a `#kontakt` wybiera element z `id="kontakt"`.',
    'Bez spacji w `p.karta` oba warunki dotyczą jednego elementu. Możesz też zapisać `.karta.wyrozniona`, aby wybrać element, który ma obie klasy.',
    'Spacja w `.karta p` oznacza, że akapit jest gdzieś wewnątrz karty. Znak > w `.karta > p` wybiera tylko akapity bezpośrednio w karcie.',
    '`h2, p` to lista dwóch selektorów. Wspólną deklarację dostają wszystkie elementy, które pasują do któregokolwiek z nich.'
  ],
  tip:'Porównaj `p.karta` i `.karta p` w podglądzie. Pierwszy zapis pyta o klasę samego akapitu, a drugi o jego położenie w HTML.',
  extra:'Te same zapisy wykorzystasz później w JavaScript. Na przykład `document.querySelector("#kontakt")` znajdzie pierwszy element pasujący do tego selektora.'
});

const courseOrder=lessons.map(task=>task.id).sort((a,b)=>lessons[a-1].chapter-lessons[b-1].chapter);
const lessonPosition=id=>courseOrder.indexOf(id)+1;
for(const id of [40,41])lessons[id-1].checkWidths=[700];
for(const id of [46,47,48])lessons[id-1].checkWidths=[600,601];
for(const id of [46,47,48,wrapLessonId,autoFitLessonId])lessons[id-1].widePreview=true;

// Poprawny odczyt nazwy obrazu edukacyjnego po podmianie na osadzony zasób SVG.
const baseAttr=C.attr;
C.attr=function(selector,name,value,label){
  const check=baseAttr(selector,name,value,label);
  if(name!=='src')return check;
  return {label,run:d=>{
    const el=d.querySelector(selector);if(!el)return false;
    const src=el.dataset.courseOriginalSrc||el.getAttribute('src')||'';
    return value===undefined?!!src.trim():src.trim().toLowerCase()===String(value).toLowerCase();
  }};
};
// C.attr jest używane podczas tworzenia lekcji, dlatego aktualizujemy gotowe testy obrazów.
lessons.forEach(task=>task.checks.forEach(check=>{
  if(check.label==='Źródło krajobraz.svg'||check.label==='Obraz krajobrazu')check.run=C.attr('img','src','krajobraz.svg',check.label).run;
}));

function gridTracks(doc,selector,axis){
  const node=doc?.querySelector(selector);
  if(!node)return [];
  const style=doc.defaultView.getComputedStyle(node);
  if(!['grid','inline-grid'].includes(style.display))return [];
  const tracks=style['gridTemplate'+axis].replace(/\[[^\]]*\]/g,'').trim();
  return tracks.split(/\s+/).filter(track=>track.endsWith('px')).map(parseFloat);
}
function hasTwoToOneColumns(doc){
  const tracks=gridTracks(doc,'.layout','Columns');
  return tracks.length===2&&Math.abs(tracks[0]-2*tracks[1])<1;
}
function hasMenuDirection(doc,direction){
  return C.style('.menu','display','flex','').run(doc)&&C.style('.menu','flex-direction',direction,'').run(doc);
}

export {
  chapters,
  lessons,
  escapeHTML,
  THEORY,
  courseOrder,
  lessonPosition,
  IMG,
  GALLERY_HTML,
  GALLERY,
  wrapLessonId,
  splitGapLessonId,
  autoFitLessonId,
  emmetHTMLLessonId,
  emmetCSSLessonId,
  flashcardLessonId,
  repairSemanticsId,
  lessonResetCSS,
  resetBody,
  cssResetLessonId,
  namedGridLessonId,
  firstFunctionLessonId,
  eventFunctionLessonId,
  scopeLessonId,
  submitLessonId,
  selectorLessonHTML,
  selectorExamples,
  cssSelectorsLessonId,
};
