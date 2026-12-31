import { applyPaletteColors, colorRoles, readPaletteColors, wireframePalettes } from './lessons/od-wireframe-do-strony/palety';
import { wireframeCSSSteps } from './lessons/od-wireframe-do-strony/kroki-css';
import { wireframeCSSComparison } from './lessons/od-wireframe-do-strony/porownania-css';
import wireframeDiagram from './lessons/od-wireframe-do-strony/wireframe.html?raw';
import { normalizeImportedState } from './progress';
import type { editor } from 'monaco-editor';
import type {
  Check, EditorTab, JavaScriptPreview, LayoutViews, Lesson, Navigation, PreviewOptions, Progress,
} from './types';

import {
  chapters,
  lessons,
  escapeHTML,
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
  wireframeHTMLLessonId,
} from './course';

interface Diagnostic {
  lang: string;
  line: number;
  offset: number;
  message: string;
  editor?: EditorTab;
}

interface FeedbackResult {
  label: string;
  passed: boolean;
  diagnostic?: Diagnostic;
}

interface EmmetOptions {
  syntax: string;
  type: 'stylesheet' | 'markup';
  options: { 'output.format': boolean; 'output.indent': string; 'output.field': (index: number, value: string) => string };
}

const MONACO_BASE='https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/';
const PRISM_SCRIPT='https://cdn.jsdelivr.net/npm/prismjs@1.30.0/prism.min.js';
const EMMET_CDN='https://cdn.jsdelivr.net/npm/emmet@2.4.11/+esm';

export function initializeAcademy(updateNavigation: (navigation: Navigation) => void) {
  // Demonstracje CSS: niezależne od kodu ucznia i działające również offline.
  const COLOR_SWATCHES: [string, string][] = [
   ['red','#ff0000'],['tomato','#ff6347'],['coral','#ff7f50'],['orange','#ffa500'],
   ['gold','#ffd700'],['seagreen','#2e8b57'],['teal','#008080'],['skyblue','#87ceeb'],
   ['royalblue','#4169e1'],['slateblue','#6a5acd'],['rebeccapurple','#663399'],['lightpink','#ffb6c1'],
   ['black','#000000'],['gray','#808080'],['lightgray','#d3d3d3'],['white','#ffffff']
  ];
  const LAB_GALLERY_ITEMS=['Góry','Las','Jezioro','Łąka','Morze','Rzeka'].map(name=>`  <article>${name}</article>`).join('\n');
  function makeLab(title: string, intro: string, contents: string) {
    return `<div class="lab"><div class="lab-header"><div class="lab-brow">Zobacz i poeksperymentuj</div><h3>${title}</h3>${intro?`<p>${intro}</p>`:''}</div><div class="lab-body">${contents}</div></div>`;
  }

  const flashcardCSS=`main {
  max-width: 28rem;
  margin: 12px auto;
  padding: 14px;
  border: 2px solid #4149a4;
  border-radius: 12px;
  background: #eff0ff;
}

h1 { margin: 0 0 8px; font-size: 1.125rem; }

button {
  padding: 6px 10px;
  border: 0;
  border-radius: 6px;
  background: #4149a4;
  color: white;
}`;
  const flashcardJS=`const button = document.querySelector("button");
const answer = document.querySelector("#answer");

button.addEventListener("click", () => {
  answer.hidden = !answer.hidden;
  button.setAttribute("aria-expanded", String(!answer.hidden));
  button.textContent = answer.hidden ? "Pokaż odpowiedź" : "Ukryj odpowiedź";
});`;

  function flashcardDocument(head: string, bodyEnd=''){
    return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Fiszka</title>
${head}</head>
<body>
  <main>
    <h1>Jaka jest stolica Polski?</h1>
    <button type="button" aria-controls="answer" aria-expanded="false">
      Pokaż odpowiedź
    </button>
    <p id="answer" hidden>Warszawa</p>
  </main>
${bodyEnd}</body>
</html>`;
  }

  function setFlashcardPreview(frame: HTMLIFrameElement,html: string,policy: string){
    const csp=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; ${policy}; form-action 'none'; base-uri 'none'">`;
    frame.srcdoc=html.replace('<head>','<head>'+csp);
  }

  function initFlashcardLab(){
    const cssFile=$('flashcard-css-file','input');
    const jsFile=$('flashcard-js-file','input');
    const inlineCSS=$('flashcard-inline-css','input');
    const inlineJS=$('flashcard-inline-js','input');
    const filesFrame=$('flashcard-files-preview','iframe');
    const inlineFrame=$('flashcard-inline-preview','iframe');
    const cssURL='data:text/css;charset=utf-8,'+encodeURIComponent(flashcardCSS);
    const jsURL='data:text/javascript;charset=utf-8,'+encodeURIComponent(flashcardJS);

    const updateFiles=()=>{
      const cssLink=cssFile.checked?'  <link rel="stylesheet" href="style.css">\n':'';
      const jsLink=jsFile.checked?'  <script src="script.js" defer><\/script>\n':'';
      const html=flashcardDocument(cssLink+jsLink);
      setHighlightedExample($('flashcard-html-code'),html,'html');
      // Pliki demonstracyjne są dostępne w ramce również przy otwarciu kursu z dysku.
      const preview=html.replace('href="style.css"',()=>`href="${cssURL}"`)
        .replace('src="script.js"',()=>`src="${jsURL}"`);
      setFlashcardPreview(filesFrame,preview,'style-src data:; script-src data:');
    };

    const updateInline=()=>{
      const style=inlineCSS.checked?`  <style>\n${flashcardCSS.replace(/^/gm,'    ')}\n  </style>\n`:'';
      const script=inlineJS.checked?`  <script>\n${flashcardJS.replace(/^/gm,'    ')}\n  <\/script>\n`:'';
      const html=flashcardDocument(style,script);
      setHighlightedExample($('flashcard-inline-code'),html,'html');
      setFlashcardPreview(inlineFrame,html,"style-src 'unsafe-inline'; script-src 'unsafe-inline'");
    };

    [cssFile,jsFile].forEach(toggle=>toggle.addEventListener('change',updateFiles));
    [inlineCSS,inlineJS].forEach(toggle=>toggle.addEventListener('change',updateInline));
    updateFiles();
    updateInline();
  }

  function labRange(id: string,label: string,min: number,max: number,value: number,step=1){
    return `<div class="lab-control"><label for="${id}">${label}: <output id="${id}-out">${value}px</output></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></div>`;
  }
  function labSelect(id: string,label: string,values: string[],selected: string){
    return `<div class="lab-control"><label for="${id}">${label}</label><select id="${id}">${values.map((v: string)=>`<option value="${escapeHTML(v)}"${v===selected?' selected':''}>${escapeHTML(v)}</option>`).join('')}</select></div>`;
  }
  function setLabCode(value: string){const target=$('lab-code');if(target)setHighlightedExample(target,value,'css');}
  function flexboxLink(){return '<a class="lab-link" href="https://css-tricks.com/snippets/css/a-guide-to-flexbox/" target="_blank" rel="noopener noreferrer">Więcej przykładów: A Complete Guide to Flexbox (CSS-Tricks) ↗</a>';}
  function emmetTable(rows: string[][]){return '<div class="emmet-scroll"><table class="emmet-table"><thead><tr><th>Skrót</th><th>Znaczenie</th><th>Przykładowy wynik</th></tr></thead><tbody>'+rows.map(([a,b,c])=>'<tr><td><code>'+escapeHTML(a)+'</code></td><td>'+escapeHTML(b)+'</td><td><pre>'+escapeHTML(c)+'</pre></td></tr>').join('')+'</tbody></table></div>';}
  function emmetLesson(language: string){
   if(language==='html')return makeLab('Emmet HTML — pełna składnia','',
   '<h4>Podstawy i operatory</h4>'+emmetTable([
   ['p','Znacznik','<p></p>'],['.card','Klasa na domyślnym div','<div class="card"></div>'],['#app','Identyfikator','<div id="app"></div>'],['nav>ul>li*3','Zagnieżdżanie i mnożenie','<nav>\n  <ul>\n    <li></li>\n    <li></li>\n    <li></li>\n  </ul>\n</nav>'],['h1+p','Elementy sąsiadujące','<h1></h1>\n<p></p>'],['div>p^footer','Wyjście poziom wyżej','<div><p></p></div>\n<footer></footer>'],['(header>nav)+main+footer','Grupowanie','<header><nav></nav></header>\n<main></main>\n<footer></footer>'],['ul>li.item$*3','Numerowanie','<ul><li class="item1"></li><li class="item2"></li><li class="item3"></li></ul>']])+
   '<h4>Atrybuty, tekst i generatory</h4>'+emmetTable([
   ['a[href="#kontakt"]{Kontakt}','Atrybut i tekst','<a href="#kontakt">Kontakt</a>'],['input[type=email name=email]','Dowolne atrybuty','<input type="email" name="email">'],['p{Witaj świecie}','Treść elementu','<p>Witaj świecie</p>'],['ul>li{Punkt $}*3','Numerowanie w tekście','<ul><li>Punkt 1</li><li>Punkt 2</li><li>Punkt 3</li></ul>'],['ul>li.item$$*3','Numerowanie z zerami','<ul><li class="item01"></li><li class="item02"></li><li class="item03"></li></ul>'],['lorem10','Tekst przykładowy','10 słów tekstu zastępczego'],['!','Szkielet dokumentu','<!DOCTYPE html>\n<html lang="en">…</html>']])+
   '<p class="lab-note">Szkielet <code>!</code> może wymagać ustawienia języka dokumentu na <code>pl</code>. Skróty rozwijaj klawiszem Tab w osobnej linii. <a href="https://docs.emmet.io/abbreviations/syntax/" target="_blank" rel="noopener noreferrer">Pełna dokumentacja składni Emmet</a>.</p>');
   return makeLab('Emmet CSS — pełna składnia','',
   '<h4>Wyświetlanie i układ</h4>'+emmetTable([
   ['d:f','display flex','display: flex;'],['d:g','display grid','display: grid;'],['df','Flexbox','display: flex;'],['pos:a','Pozycjonowanie','position: absolute;'],['jc:c','Wyśrodkowanie w osi głównej','justify-content: center;'],['ai:c','Wyrównanie w osi poprzecznej','align-items: center;'],['fd:c','Kierunek kolumnowy','flex-direction: column;']])+
   '<h4>Wymiary, odstępy i typografia</h4>'+emmetTable([
   ['m20','Margines w pikselach','margin: 20px;'],['p10','Padding','padding: 10px;'],['w100p','Szerokość w procentach','width: 100%;'],['h50','Wysokość','height: 50px;'],['fz16','Rozmiar tekstu','font-size: 16px;'],['c#fff','Kolor tekstu','color: #fff;'],['bgc#eee','Kolor tła','background-color: #eee;'],['bd1-s#333','Obramowanie','border: 1px solid #333;']])+
   '<p class="lab-note">Emmet obsługuje również wiele innych skrótów i wartości CSS. Wynik może różnić się detalami formatowania zależnie od konfiguracji silnika. <a href="https://docs.emmet.io/css-abbreviations/" target="_blank" rel="noopener noreferrer">Dokumentacja skrótów CSS</a>.</p>');
  }
  function renderTheoryVisual(task: Lesson){
    const host=$('theory-visual');let html='',source='',initializer=null;
    switch(task.id){
      case cssSelectorsLessonId: {
        const selectors=selectorExamples.map(([selector])=>selector);
        html=makeLab('Co wybiera ten selektor?','Zmieniaj selektor i sprawdzaj, które elementy w tym samym HTML zostaną podświetlone.',
          `<div class="lab-controls">${labSelect('selector-demo-choice','Selektor',selectors,selectors[0])}</div>
        <div class="selector-demo" id="selector-demo">${selectorLessonHTML}</div>
        <p class="lab-note" id="selector-demo-result" aria-live="polite"></p>
        <pre class="lab-code" data-language="html">${escapeHTML(selectorLessonHTML)}</pre>`);
        initializer=()=>{
          const choice=$('selector-demo-choice','select');
          const preview=$('selector-demo');
          const update=()=>{
            preview.querySelectorAll('[data-selector-match]').forEach(element=>element.removeAttribute('data-selector-match'));
            const matches=preview.querySelectorAll(choice.value);
            matches.forEach(element=>element.setAttribute('data-selector-match',''));
            const description=selectorExamples[choice.selectedIndex][1];
            $('selector-demo-result').textContent='Liczba dopasowań: '+matches.length+'. '+description;
          };
          choice.addEventListener('change',update);
          update();
        };
        break;
      }
      case repairSemanticsId: {
        html=makeLab('Te same elementy, inne zagnieżdżenie','Zobacz, co zmienia przeniesienie znaczników. Wcięcie odpowiada kolejnej warstwie drzewa.',
          `<label class="lab-toggle"><input type="checkbox" id="semantic-repair"> Pokaż poprawioną strukturę</label>
        <pre class="lab-code" id="semantic-tree" aria-live="polite"></pre>`);
        initializer=()=>{
          const toggle=$('semantic-repair','input');
          const update=()=>{$('semantic-tree').textContent=toggle.checked?
            'body\n├─ header\n│  ├─ h1\n│  └─ nav\n├─ main\n│  ├─ section → article\n│  └─ aside\n└─ footer':
            'body\n├─ header → h1\n├─ nav\n│  └─ main  ← wewnątrz nawigacji\n│     ├─ section → article\n│     └─ aside\n└─ main  ← drugi widoczny main\n   └─ footer';};
          toggle.addEventListener('change',update);
          update();
        };
        break;
      }
      case cssResetLessonId: {
        html=makeLab('Zobacz, co zmienia reset','Zwróć uwagę na odstęp przy krawędzi dokumentu, przerwę pod nagłówkiem i punktory listy.',
          `<label class="lab-toggle"><input type="checkbox" id="reset-toggle"> Włącz reset</label>
        <iframe class="media-frame" id="reset-demo" title="Wygląd nagłówka i listy z resetem i bez niego" sandbox=""></iframe>
        <p><a href="https://meyerweb.com/eric/tools/css/reset/" target="_blank" rel="noopener">Źródło pełnego Meyer Reset (w nowej karcie)</a></p>
        <pre class="lab-code" data-language="css">${escapeHTML(lessonResetCSS)}</pre>`);
        initializer=()=>{
          const toggle=$('reset-toggle','input');
          const update=()=>{$('reset-demo','iframe').srcdoc='<!doctype html><html lang="pl"><meta charset="utf-8"><style>'+
            (toggle.checked?lessonResetCSS:'')+'</style><body>'+resetBody+'</body></html>';};
          toggle.addEventListener('change',update);
          update();
        };
        break;
      }
      case namedGridLessonId: {
        const titleAndMenu=`  <div class="tytul">Tytuł</div>
  <div class="menu">Menu</div>`;
        const contentItem='  <div class="tresc">Treść</div>';
        const titleAndMenuAreas=`.tytul { grid-area: tytul; }
.menu { grid-area: menu; }`;
        const twoRowsMap=`  grid-template-areas:
    "tytul tytul"
    "menu  tresc";
`;
        const twoRowsAreas=titleAndMenuAreas+'\n.tresc { grid-area: tresc; }';
        const gridMarkup=(items: string)=>`<div class="siatka">\n${items}\n</div>`;
        const exampleCode=(markup: string,css: string)=>`<h4>HTML</h4>
        <pre class="lab-code" data-language="html">${escapeHTML(markup)}</pre>
        <h4>CSS</h4>
        <pre class="lab-code" data-language="css">${escapeHTML(css)}</pre>`;
        const oneRowCSS=`.siatka {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas: "tytul menu";
}

${titleAndMenuAreas}`;
        const twoRowsItems=titleAndMenu+'\n'+contentItem;
        const twoRowsCSS=`.siatka {
  display: grid;
  grid-template-columns: 1fr 1fr;
${twoRowsMap}}

${twoRowsAreas}`;
        html=makeLab('Grid jak regał z szufladkami',
          'Półki to wiersze, a kolumny wyznaczają przegródki na każdej półce. Szufladki to elementy HTML. Najpierw przygotowujesz siatkę, a potem ustalasz, jak szufladki do niej trafią.',
          `<label class="lab-field">Rozmieść szufladki
          <select id="grid-shelf-mode">
            <option value="auto">Po kolei</option>
            <option value="named">Według etykiet</option>
          </select>
        </label>
        <p class="lab-caption">W HTML najpierw jest Menu, potem Tytuł, a na końcu Treść.</p>
        <div class="shelf-comparison">
          <figure>
            <figcaption>Przed włożeniem szufladek</figcaption>
            <div class="grid-shelf" id="grid-shelf-before" aria-hidden="true"></div>
          </figure>
          <figure>
            <figcaption>Po włożeniu szufladek</figcaption>
            <div class="grid-shelf" id="grid-shelf-after" aria-hidden="true"></div>
          </figure>
        </div>
        <p class="lab-note" id="grid-shelf-note" aria-live="polite"></p>
        <p class="lab-caption">Kod pokazuje sam układ. Na ilustracji obrysy pomagają zobaczyć komórki także wtedy, gdy regał jest pusty.</p>
        <h4>HTML przed i po</h4>
        <pre class="lab-code" id="grid-shelf-html" data-language="html"></pre>
        <h4>CSS</h4>
        <pre class="lab-code" id="grid-shelf-css" data-language="css"></pre>`)+
          makeLab('Jeden wiersz','Tytuł i menu zajmują po jednej komórce.',
          `<div class="area-demo">${titleAndMenu}</div>`+exampleCode(gridMarkup(titleAndMenu),oneRowCSS))+
          makeLab('Dwa wiersze','Dodajemy treść i zapisujemy mapę w dwóch liniach. Na górze jest tytuł, a w drugim wierszu menu i treść stoją obok siebie.',
          `<div class="area-demo area-demo-two-rows">${twoRowsItems}</div>
        <p class="lab-note">Dwie sąsiadujące komórki z nazwą <code>tytul</code> tworzą jeden obszar. Jeden element z <code>grid-area: tytul</code> wypełnia obie komórki. Nowy element z treścią dostaje <code>grid-area: tresc</code>.</p>
        <p class="lab-caption">Każdy wiersz mapy ma tyle samo komórek. Gdy nazwa się powtarza, wszystkie jej komórki muszą tworzyć prostokąt.</p>`+
          exampleCode(gridMarkup(twoRowsItems),twoRowsCSS))+
          makeLab('Co robi kropka w mapie Grid?',
            'Kropka oznacza komórkę bez nazwy. Kolumna nadal istnieje i ma szerokość wynikającą z grid-template-columns. W ćwiczeniu taka komórka zostawi odstęp między tytułem i menu.',
            `<label class="lab-field">Zapis mapy i sposób wstawienia
            <select id="grid-dots-mode">
              <option value="one">Jedna kropka</option>
              <option value="two">Dwie kropki ze spacją</option>
              <option value="joined">Kropki obok siebie</option>
              <option value="auto">Dodatek wstawiany automatycznie</option>
              <option value="explicit">Dodatek przypisany do kolumny 3</option>
            </select>
          </label>
          <iframe class="grid-placement-preview grid-dots-preview" id="grid-dots-preview" title="Nienazwane komórki Grid" sandbox=""></iframe>
          <p class="lab-note" id="grid-dots-note" aria-live="polite"></p>
          <h4>HTML</h4>
          <pre class="lab-code" id="grid-dots-html" data-language="html"></pre>
          <h4>CSS</h4>
          <pre class="lab-code" id="grid-dots-css" data-language="css"></pre>
          <p class="lab-caption">Jeśli dodatek ma mieć stałą nazwę, możesz też zamienić kropkę na <code>dodatek</code> i użyć <code>grid-area: dodatek</code>. Sama nazwa na mapie nie rezerwuje komórki. Jeśli nikt jej jeszcze nie zajmuje, Grid może też wstawić tam element automatycznie.</p>`)+
          makeLab('Kiedy nazwać obszary, a kiedy rozmieścić elementy automatycznie?',
            'Nazwij obszary, gdy opisujesz konkretne miejsca na stronie, np. nagłówek i treść. W galerii kart ustal liczbę kolumn i pozwól Gridowi rozmieścić kolejne elementy. Porównaj te podejścia na tych samych pięciu kartach.',
            `<label class="lab-field">Sposób rozmieszczenia
            <select id="grid-placement-mode">
              <option value="auto">Automatyczne rozmieszczenie kart</option>
              <option value="overlap">Wszystkie karty w jednym obszarze</option>
              <option value="nested">Nazwany obszar z galerią w środku</option>
            </select>
          </label>
          <iframe class="grid-placement-preview" id="grid-placement-preview" title="Podgląd rozmieszczenia kart" sandbox=""></iframe>
          <p class="lab-note" id="grid-placement-note" aria-live="polite"></p>
          <h4>HTML</h4>
          <pre class="lab-code" id="grid-placement-html" data-language="html"></pre>
          <h4>CSS</h4>
          <pre class="lab-code" id="grid-placement-css" data-language="css"></pre>`);
        initializer=()=>{
          const shelfMode=$('grid-shelf-mode','select');
          const before=$('grid-shelf-before');
          const after=$('grid-shelf-after');
          const drawers=`<span class="shelf-drawer shelf-menu">Menu</span>
          <span class="shelf-drawer shelf-title">Tytuł</span>
          <span class="shelf-drawer shelf-content">Treść</span>`;
          const shelfMarkup=`<!-- Przed -->
<div class="regal"></div>

<!-- Po -->
<div class="regal">
  <div class="menu">Menu</div>
  <div class="tytul">Tytuł</div>
${contentItem}
</div>`;
          const updateShelf=()=>{
            const named=shelfMode.value==='named';
            before.classList.toggle('grid-shelf-named',named);
            after.classList.toggle('grid-shelf-named',named);
            before.innerHTML=named
              ? '<span class="shelf-slot shelf-title">tytul</span><span class="shelf-slot shelf-menu">menu</span><span class="shelf-slot shelf-content">tresc</span>'
              : '<span class="shelf-slot"></span>'.repeat(4);
            after.innerHTML=named?drawers:drawers+'<span class="shelf-slot shelf-vacancy">Wolne</span>';
            $('grid-shelf-note').innerHTML=named
              ? 'Etykiety nadajesz miejscom przez <code>grid-template-areas</code>, a szufladkom przez <code>grid-area</code>. Tytuł pasuje do etykiety <code>tytul</code> i zajmuje całą górną półkę, choć w HTML jest drugi. Menu i Treść trafiają na dolną półkę.'
              : 'Grid domyślnie układa elementy w kolejności HTML. Menu i Tytuł zajmują górną półkę. Treść przechodzi na dolną, gdzie zostaje jeszcze jedna wolna przegródka.';
            const css=`.regal {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 54px 54px;
  gap: 6px;
${named?twoRowsMap:''}}${named?'\n\n'+twoRowsAreas:''}`;
            setHighlightedExample($('grid-shelf-css'),css,'css');
          };
          setHighlightedExample($('grid-shelf-html'),shelfMarkup,'html');
          shelfMode.addEventListener('change',updateShelf);
          updateShelf();

          const dotsMode=$('grid-dots-mode','select');
          const dotsExamples: Record<string, { dots: string; columns: number; note: string; add?: boolean; position?: string }>={
            one:{dots:'.',columns:3,note:'Jedna kropka daje jedną nienazwaną komórkę w drugiej kolumnie.'},
            two:{dots:'. .',columns:4,note:'Dwie kropki rozdzielone spacją dają dwie komórki. Są to kolumny 2 i 3.'},
            joined:{dots:'...',columns:3,note:'Kilka kropek bez spacji nadal oznacza jedną komórkę. Zapis ... działa tutaj tak samo jak jedna kropka.'},
            auto:{dots:'. .',columns:4,add:true,note:'Dodatek nie ma przypisanej pozycji. Tytuł i menu już zajęły swoje obszary, więc Grid wstawia dodatek do pierwszej wolnej komórki, czyli do kolumny 2.'},
            explicit:{dots:'. .',columns:4,add:true,position:'\n\n.dodatek {\n  grid-row: 1;\n  grid-column: 3;\n}',note:'grid-row: 1 i grid-column: 3 umieszczają dodatek w pierwszym wierszu, w trzeciej kolumnie. Druga kolumna zostaje wolna.'}
          };
          const updateDots=()=>{
            const {dots,columns,add,position='',note}=dotsExamples[dotsMode.value];
            const markup=gridMarkup(titleAndMenu+(add?'\n  <div class="dodatek">Dodatek</div>':''));
            const css=`.siatka {
  display: grid;
  grid-template-columns: repeat(${columns}, 1fr);
  grid-template-areas: "tytul ${dots} menu";
}

${titleAndMenuAreas}${position}`;
            $('grid-dots-preview','iframe').srcdoc=`<!doctype html><html lang="pl"><meta charset="utf-8">
            <style>
              body {font:13px/1.3 system-ui,sans-serif;color:#283950}
              .siatka {min-height:48px;border:1px solid #c5d0e2;background:linear-gradient(to right,#f0f4fa calc(100% - 1px),#8192af 0) 0 0 / calc(100% / ${columns}) 100%}
              .siatka > div {display:grid;place-items:center;text-align:center;background:#e0e7ff}
              .siatka > .menu {background:#d9f3e5}
              .siatka > .dodatek {background:#ffdc9b}
              ${css}
            </style><body>${markup}</body></html>`;
            $('grid-dots-note').textContent=note;
            setHighlightedExample($('grid-dots-html'),markup,'html');
            setHighlightedExample($('grid-dots-css'),css,'css');
          };
          dotsMode.addEventListener('change',updateDots);
          updateDots();

          const mode=$('grid-placement-mode','select');
          const cards=Array.from({length:5},(_,index)=>`  <div class="karta">Karta ${index+1}</div>`).join('\n');
          const gallery=`<div class="galeria">\n${cards}\n</div>`;
          const examples: Record<string, { note: string; markup?: string; pageCSS?: string; areaMap?: string; areaForGallery?: string; areaForCards?: string }>={
            auto:{
              note:'Każda karta ma klasę .karta, więc wszystkie dostają takie samo tło i odstępy wewnętrzne. repeat(3, 1fr) tworzy trzy równe kolumny. Grid domyślnie wypełnia je w kolejności HTML. Gdy zabraknie miejsca, tworzy kolejny wiersz. Dlatego trzy karty są u góry, a dwie niżej.'
            },
            overlap:{
              areaMap:'  grid-template-areas: "tresc tresc tresc";\n',
              areaForCards:'  grid-area: tresc;\n',
              note:'Reguła .karta pasuje do wszystkich pięciu kart. Każda dostaje grid-area: tresc, więc wszystkie lądują w tym samym miejscu. W podglądzie widać Kartę 5, bo ostatnia karta przykrywa pozostałe. Potraktuj ten układ jako przykład, co się stanie po przypisaniu tej samej pozycji wielu elementom.'
            },
            nested:{
              areaForGallery:'  grid-area: tresc;\n',
              pageCSS:`.strona {
  display: grid;
  grid-template-areas:
    "naglowek"
    "tresc";
  gap: 8px;
}

.naglowek {
  grid-area: naglowek;
}

`,
              markup:`<div class="strona">
  <header class="naglowek">Galeria</header>
${gallery.split('\n').map(line=>'  '+line).join('\n')}
</div>`,
              note:'Zewnętrzny Grid ma dwa nazwane obszary: nagłówek i treść. Jedna .galeria zajmuje obszar tresc. Ta sama .galeria jest też osobnym Gridem dla swoich dzieci, więc pięć kart znowu układa się automatycznie. Wybierz to podejście, gdy chcesz określić miejsce galerii na stronie, a liczba kart może się zmieniać.'
            }
          };
          const update=()=>{
            const {markup=gallery, pageCSS='', areaMap='', areaForGallery='', areaForCards='', note}=examples[mode.value];
            const css=`${pageCSS}.galeria {
  display: grid;
${areaForGallery}  grid-template-columns: repeat(3, 1fr);
${areaMap}  gap: 8px;
}

.karta {
${areaForCards}  padding: 8px;
  background: #e0e7ff;
}`;
            $('grid-placement-preview','iframe').srcdoc=`<!doctype html><html lang="pl"><meta charset="utf-8">
            <style>body {font:14px/1.4 system-ui,sans-serif;color:#283950} .naglowek {background:#d9f3e5;padding:8px} ${css}</style>
            <body>${markup}</body></html>`;
            $('grid-placement-note').textContent=note;
            setHighlightedExample($('grid-placement-html'),markup,'html');
            setHighlightedExample($('grid-placement-css'),css,'css');
          };
          mode.addEventListener('change',update);
          update();
        };
        break;
      }
      case firstFunctionLessonId: {
        html=makeLab('Od argumentu do wyniku','Zmień argument. W środku funkcji zmieni się wartość parametru, a return odda nowe powitanie.',
          `<label class="lab-field">Argument
          <select id="function-demo-name"><option>Ola</option><option>Kuba</option></select>
        </label><pre class="lab-code" id="function-demo-code" data-language="javascript" aria-live="polite"></pre>`);
        initializer=()=>{
          const names=$('function-demo-name','select');
          const update=()=>setHighlightedExample($('function-demo-code'),
            'powitanie("'+names.value+'")\n// imie ma wartość "'+names.value+'"\n// wynik: "Cześć, '+names.value+'!"','javascript');
          names.addEventListener('change',update);
          update();
        };
        break;
      }
      case eventFunctionLessonId: {
        html=makeLab('Prześledź obsługę kliknięcia','Naciśnij przycisk i zobacz, w jakiej kolejności wykonują się kroki.',
          `<button type="button" class="btn" id="event-demo-button">Kliknij mnie</button>
        <p class="lab-note" id="event-demo-result" aria-live="polite">Funkcja czeka na kliknięcie.</p>`);
        initializer=()=>{$('event-demo-button').onclick=()=>{
          $('event-demo-result').textContent='Kliknięcie → zdarzenie click → pokazKomunikat(event) → nowy tekst.';
        };};
        break;
      }
      case scopeLessonId: {
        html=makeLab('Które nazwy są dostępne?','Wybierz miejsce wykonywania kodu i odczytaj nazwy widocznych tam zmiennych.',
          `<label class="lab-field">Miejsce
          <select id="scope-demo-position">
            <option value="0">Poza funkcją</option>
            <option value="1">W funkcji, po bloku</option>
            <option value="2">Wewnątrz bloku</option>
          </select>
        </label><pre class="lab-code" id="scope-demo-code" data-language="javascript" aria-live="polite"></pre>`);
        initializer=()=>{
          const position=$('scope-demo-position','select');
          const update=()=>setHighlightedExample($('scope-demo-code'),
            ['nazwaKlubu','nazwaGrupy','opisSpotkania'].slice(0,Number(position.value)+1).join('\n'),'javascript');
          position.addEventListener('change',update);
          update();
        };
        break;
      }
      case submitLessonId: {
        html=makeLab('Od wysłania do komunikatu','Przejdź po kolei przez instrukcje wewnątrz obsluzFormularz.',
          `<ol class="submit-demo">
          <li>Użytkownik klika „Zapisz się” albo naciska Enter.</li>
          <li>Przeglądarka wywołuje funkcję i przekazuje <code>event</code>.</li>
          <li><code>preventDefault()</code> zatrzymuje domyślne wysłanie.</li>
          <li><code>.value</code> odczytuje wartość imienia i aktywności.</li>
          <li><code>textContent</code> wyświetla gotowy komunikat.</li>
        </ol>`);
        break;
      }
      case flashcardLessonId: {
        html=makeLab('Osobne pliki',
          'Przewidź, co się zmieni, gdy odłączysz CSS lub JavaScript. Sprawdź podgląd i zobacz, jak zmienia się kod <code>index.html</code>.',
          `<div class="lab-controls" role="group" aria-label="Pliki podłączone do HTML">
           <label class="lab-toggle"><input type="checkbox" id="flashcard-css-file" checked> style.css</label>
           <label class="lab-toggle"><input type="checkbox" id="flashcard-js-file" checked> script.js</label>
         </div>
         <div class="flashcard-stage">
           <p class="lab-subhead">Podgląd fiszki z osobnych plików</p>
           <iframe class="flashcard-preview" id="flashcard-files-preview" title="Fiszka z osobnych plików" sandbox="allow-scripts"></iframe>
         </div>
         <div class="flashcard-files">
           <figure><figcaption class="lab-subhead">index.html</figcaption><pre class="lab-code" data-language="html" id="flashcard-html-code"></pre></figure>
           <div>
             <figure><figcaption class="lab-subhead">style.css</figcaption><pre class="lab-code" data-language="css">${escapeHTML(flashcardCSS)}</pre></figure>
             <figure><figcaption class="lab-subhead">script.js</figcaption><pre class="lab-code" data-language="javascript">${escapeHTML(flashcardJS)}</pre></figure>
           </div>
         </div>
         <section class="flashcard-inline semantics-demo-divider" aria-labelledby="flashcard-inline-heading">
           <h4 class="lab-subhead" id="flashcard-inline-heading">Ta sama fiszka w jednym pliku (inline)</h4>
           <p class="lab-caption">CSS jest w <code>&lt;style&gt;</code> w sekcji <code>&lt;head&gt;</code>, a JavaScript w <code>&lt;script&gt;</code> na końcu <code>&lt;body&gt;</code>.</p>
           <div class="lab-controls" role="group" aria-label="Kod w pliku HTML">
             <label class="lab-toggle"><input type="checkbox" id="flashcard-inline-css" checked> Wbudowany CSS</label>
             <label class="lab-toggle"><input type="checkbox" id="flashcard-inline-js" checked> Wbudowany JavaScript</label>
           </div>
           <div class="flashcard-stage">
             <p class="lab-subhead">Podgląd fiszki inline</p>
             <iframe class="flashcard-preview" id="flashcard-inline-preview" title="Fiszka w jednym pliku HTML" sandbox="allow-scripts"></iframe>
           </div>
           <div class="flashcard-files">
             <figure><figcaption class="lab-subhead">index.html</figcaption><pre class="lab-code" data-language="html" id="flashcard-inline-code"></pre></figure>
           </div>
         </section>`);
        initializer=initFlashcardLab;
        break;
      }
      case 1: {
        html=makeLab('Z czego składa się element HTML?',
          'Element to cały fragment: znacznik otwierający, treść i znacznik zamykający. Zobacz to na przykładzie linku.',
          `<div class="html-anatomy"><code class="html-anatomy-line"><span class="html-anatomy-open"><span class="html-tag-part">&lt;a</span> <span class="rule-property">href</span>=<span class="rule-value">"#kontakt"</span><span class="html-tag-part">&gt;</span></span><span class="html-text-part">Kontakt</span><span class="html-tag-part">&lt;/a&gt;</span></code></div>
        <dl class="html-legend">
          <div><dt class="html-tag-part">Znacznik otwierający</dt><dd><code>&lt;a href="#kontakt"&gt;</code> rozpoczyna element. Litera <code>a</code> to nazwa znacznika linku.</dd></div>
          <div><dt class="rule-property">Nazwa atrybutu</dt><dd><code>href</code> wskazuje, dokąd prowadzi link. Piszemy go po spacji w znaczniku otwierającym.</dd></div>
          <div><dt class="rule-value">Wartość atrybutu</dt><dd>Po znaku <code>=</code> zapisujemy wartość w cudzysłowie. <code>#kontakt</code> wskazuje element z <code>id="kontakt"</code>.</dd></div>
          <div><dt class="html-text-part">Treść</dt><dd>„Kontakt” to napis, który zobaczymy na stronie.</dd></div>
          <div><dt class="html-tag-part">Znacznik zamykający</dt><dd><code>&lt;/a&gt;</code> kończy element. Ukośnik przed nazwą <code>a</code> oznacza zamknięcie.</dd></div>
        </dl>`);
        break;
      }
      case 19: {
        const links='<a href="#sem-menu">Menu</a> <a href="#sem-button">Przycisk</a>';
        const menuSample=(tag: string)=>escapeHTML(`<${tag} class="menu">\n  ${links}\n</${tag}>`);
        html=makeLab('Ten sam wygląd, inne znaczenie',
          'W każdym porównaniu obie wersje dostają te same style. Zobacz, co przeglądarka i czytnik ekranu mogą wywnioskować z samego znacznika.',
          `<h4 class="lab-subhead" id="sem-menu">1. Który obszar jest nawigacją?</h4>
        <div class="semantics-demo-grid">
          <div class="semantics-demo-card">
            <p class="semantics-demo-label">Menu w <code>&lt;nav&gt;</code></p>
            <nav class="semantics-demo-menu" aria-label="Menu demonstracyjne">${links}</nav>
            <pre class="lab-code" data-language="html">${menuSample('nav')}</pre>
          </div>
          <div class="semantics-demo-card">
            <p class="semantics-demo-label">Menu w <code>&lt;div&gt;</code></p>
            <div class="semantics-demo-menu">${links}</div>
            <pre class="lab-code" data-language="html">${menuSample('div')}</pre>
          </div>
        </div>
        <p class="lab-caption">W obu wersjach linki działają. Przeglądarka rozpoznaje <code>&lt;nav&gt;</code> jako obszar nawigacji i przekazuje tę informację technologiom asystującym. Czytnik ekranu może dodać go do listy obszarów strony, po której użytkownik się porusza.</p>
        <p class="lab-note"><strong>Znacznik może mieć poprawną składnię i złą rolę.</strong> Na przykład <code>&lt;nav&gt;&lt;p&gt;Witaj na naszej stronie!&lt;/p&gt;&lt;/nav&gt;</code> wyświetli zwykłe powitanie, ale oznaczy je jako nawigację. Do powitania wystarczy <code>&lt;p&gt;</code>.</p>

        <div class="semantics-demo-divider">
          <h4 class="lab-subhead" id="sem-button">2. Czy to przycisk, czy tylko tak wygląda?</h4>
          <div class="semantics-demo-grid">
            <div class="semantics-demo-card">
              <p class="semantics-demo-label">Przycisk <code>&lt;button&gt;</code></p>
              <pre class="lab-code" data-language="html">&lt;button type="button"&gt;\n  Pokaż komunikat\n&lt;/button&gt;</pre>
              <button class="semantics-demo-action" id="sem-native-button" type="button">Pokaż komunikat</button>
            </div>
            <div class="semantics-demo-card">
              <p class="semantics-demo-label"><code>&lt;div&gt;</code> ostylowany jak przycisk</p>
              <pre class="lab-code" data-language="html">&lt;div&gt;\n  Pokaż komunikat\n&lt;/div&gt;</pre>
              <div class="semantics-demo-action" id="sem-styled-div">Pokaż komunikat</div>
            </div>
          </div>
          <ol class="lab-caption semantics-demo-steps">
            <li>Kliknij oba elementy myszą. Pod spodem zobaczysz, który element zareagował.</li>
            <li>Użyj <kbd>Tab</kbd>, aż obramowanie pojawi się wokół linku „Przycisk” w drugim menu. To obramowanie pokazuje fokus, czyli element, na który działa klawiatura.</li>
            <li>Naciśnij <kbd>Tab</kbd>, żeby przejść do przycisku „Pokaż komunikat”. <kbd>Shift</kbd> + <kbd>Tab</kbd> cofa fokus do linku.</li>
            <li>Wróć <kbd>Tab</kbd> do przycisku i uruchom go klawiszem <kbd>Enter</kbd> lub spacją. Następny <kbd>Tab</kbd> ominie ostylowany <code>&lt;div&gt;</code>.</li>
          </ol>
          <p class="lab-caption">Przeglądarka rozpoznaje <code>&lt;button&gt;</code> jako przycisk, zapewnia obsługę klawiaturą i przekazuje jego rolę czytnikowi ekranu.</p>
          <p class="lab-caption semantics-demo-status" id="sem-action-result" role="status"></p>
        </div>

        <div class="semantics-demo-divider">
          <h4 class="lab-subhead">3. Skąd przeglądarka wie, że to lista?</h4>
          <div class="semantics-demo-grid">
            <div class="semantics-demo-card">
              <p class="semantics-demo-label">Lista <code>&lt;ul&gt;</code> z elementami <code>&lt;li&gt;</code></p>
              <pre class="lab-code" data-language="html">&lt;ul&gt;\n  &lt;li&gt;Woda&lt;/li&gt;\n  &lt;li&gt;Kanapki&lt;/li&gt;\n  &lt;li&gt;Mapa&lt;/li&gt;\n&lt;/ul&gt;</pre>
              <ul class="semantics-demo-list" id="sem-real-list">
                <li class="semantics-demo-item">Woda</li>
                <li class="semantics-demo-item">Kanapki</li>
                <li class="semantics-demo-item">Mapa</li>
              </ul>
            </div>
            <div class="semantics-demo-card">
              <p class="semantics-demo-label">Grupa elementów <code>&lt;div&gt;</code></p>
              <pre class="lab-code" data-language="html">&lt;div&gt;\n  &lt;div&gt;Woda&lt;/div&gt;\n  &lt;div&gt;Kanapki&lt;/div&gt;\n  &lt;div&gt;Mapa&lt;/div&gt;\n&lt;/div&gt;</pre>
              <div class="semantics-demo-list">
                <div class="semantics-demo-item">Woda</div>
                <div class="semantics-demo-item">Kanapki</div>
                <div class="semantics-demo-item">Mapa</div>
              </div>
            </div>
          </div>
          <p class="lab-caption"><code>&lt;ul&gt;</code> oznacza listę, a <code>&lt;li&gt;</code> jedną pozycję. Dzięki tym znacznikom czytnik ekranu może zapowiedzieć „lista, trzy elementy”. Wersję z <code>&lt;div&gt;</code> odczyta jako zwykłe fragmenty tekstu. Klawisz <kbd>Tab</kbd> prowadzi do elementów interaktywnych, np. linków, więc pomija te pozycje.</p>
          <p class="lab-note">Zaokrąglenia, kolory i odstępy poznasz w kolejnych lekcjach o CSS. Na razie zwróć uwagę na to, jak znaczniki opisują treść.</p>
          <details class="lab-advanced" id="sem-list-inspector">
            <summary>Sprawdź, jak czytnik ekranu rozpoznaje listę</summary>
            <p>To uproszczone drzewo dostępności. Pokazuje role, które przeglądarka może przekazać czytnikowi ekranu.</p>
            <div class="semantics-demo-grid">
              <div>
                <h5 class="lab-subhead">Zapis z <code>&lt;ul&gt;</code></h5>
                <pre class="lab-code" data-language="plain">lista (list)\n├─ pozycja (listitem) · Woda\n├─ pozycja (listitem) · Kanapki\n└─ pozycja (listitem) · Mapa</pre>
              </div>
              <div>
                <h5 class="lab-subhead">Zapis z <code>&lt;div&gt;</code></h5>
                <pre class="lab-code" data-language="plain">tekst · Woda\ntekst · Kanapki\ntekst · Mapa</pre>
              </div>
            </div>
            <p>W obu wersjach można odczytać wszystkie słowa. Czytnik, który ma polecenie skoku do następnej listy, znajdzie tylko pierwszą wersję. Poniższy przycisk pokazuje to w symulacji. Użyj go dwa razy.</p>
            <button type="button" class="btn btn-secondary" id="sem-next-list">Następna lista</button>
            <p class="semantics-demo-status" id="sem-list-result" role="status"></p>
            <div class="semantics-demo-divider">
              <h5 class="lab-subhead">Jak włączyć drzewo dostępności w Chrome na komputerze?</h5>
              <ol class="lab-caption semantics-demo-steps">
                <li>Kliknij prawym przyciskiem pozycję „Woda” w pierwszej wersji i wybierz <strong>Zbadaj (Inspect)</strong>. Chrome otworzy narzędzia deweloperskie w panelu <strong>Elements</strong>.</li>
                <li>Otwórz zakładkę <strong>Accessibility</strong> obok <strong>Styles</strong>. Jeśli jej nie widać, poszukaj jej w menu <strong>»</strong> na pasku zakładek.</li>
                <li>Włącz <strong>Show accessibility tree</strong>, aby zobaczyć drzewo całej strony. Przy zaznaczonej pozycji szukaj roli <code>listitem</code>, a poziom wyżej roli <code>list</code>.</li>
              </ol>
              <p><strong>Po co?</strong> Drzewo pokazuje, jakie role i informacje przeglądarka przekazuje technologiom asystującym. Zbadaj teraz „Wodę” w wersji z <code>&lt;div&gt;</code> i porównaj strukturę. W tym widoku sprawdzisz różnicę bez uruchamiania czytnika ekranu.</p>
              <a class="lab-link" href="https://developer.chrome.com/docs/devtools/accessibility/reference#the_accessibility_tab" target="_blank" rel="noopener noreferrer">Instrukcja Chrome DevTools ↗</a>
            </div>
          </details>
        </div>`);
        initializer=()=>{
          $('sem-native-button').addEventListener('click',()=>{
            $('sem-action-result').textContent='Uruchomiono przycisk <button>.';
          });
          $('sem-styled-div').addEventListener('click',()=>{
            $('sem-action-result').textContent='Kliknięto element <div>.';
          });
          $('sem-next-list').addEventListener('click',()=>{
            const found=$('sem-real-list').classList.toggle('is-found');
            $('sem-list-result').textContent=found
              ? 'Znaleziono listę z trzema pozycjami. Woda, Kanapki, Mapa.'
              : 'Brak kolejnej listy. Wersja z <div> została pominięta. Możesz zacząć od początku.';
          });
        };
        break;
      }
      case 31: {
        source='<p>To jest przykładowy akapit.</p>';
        html=makeLab('Z czego składa się reguła CSS?', 'Spójrz na cztery części jednej deklaracji. Każdy symbol ma swoje zadanie.',
        `<div class="demo-rule"><span class="rule-part rule-selector">p</span><span class="rule-part rule-punct">{</span><span class="rule-part rule-property">color</span><span class="rule-part rule-punct">:</span><span class="rule-part rule-value">royalblue</span><span class="rule-part rule-punct">;</span><span class="rule-part rule-punct">}</span></div>
      <div class="lab-caption" style="color:royalblue">${source}</div>
      <div class="rule-legend"><span>p — selektor: co zmieniasz</span><span>color — właściwość: co ustawiasz</span><span>royalblue — wartość: jak ma wyglądać</span><span>dwukropek i średnik — składnia</span></div>
      <div class="lab-note"><strong>Porównaj:</strong> <code>color: red;</code> jest poprawne, ale <code>color; red</code> nie jest — bo brakuje dwukropka.</div>`);
        break;
      }
      case 32: {
        source='<p>Przykładowy kolor tekstu</p>';
        html=makeLab('Paleta nazwanych kolorów CSS','Kliknij wybrany kolor. To prawdziwe nazwy rozpoznawane przez przeglądarkę — możesz je wpisać w CSS bez znajomości kodów HEX.',
          `<div class="color-grid">${COLOR_SWATCHES.map(([name,hex])=>`<button type="button" class="color-chip" data-color="${name}" aria-pressed="${name==='royalblue'}"><span class="color-chip-sample" style="background:${hex}"></span><span class="color-chip-label">${name}</span></button>`).join('')}</div>
         <div class="color-result"><div class="color-result-square" id="color-demo"></div><div class="color-result-details"><div class="color-text-preview" id="color-text-preview">${source}</div><strong id="color-name">royalblue</strong><div>Ta sama barwa zapisana jako HEX: <code id="color-hex">#4169e1</code></div><div>Zobacz wartość, którą możesz przepisać do CSS:</div><pre class="lab-code" id="lab-code">p { color: royalblue; }</pre></div></div>
         <details class="lab-advanced"><summary>Dowiedz się więcej: jak powstaje #RGB / #RRGGBB i jakie są inne zapisy?</summary>
         <p>Kolor ekranowy można złożyć z trzech składowych: <strong>R</strong> — red (czerwony), <strong>G</strong> — green (zielony), <strong>B</strong> — blue (niebieski). Każda składowa może mieć wartość od <strong>0</strong> do <strong>255</strong>. Zero oznacza brak danego światła, a 255 — maksymalną ilość.</p>
         <p>HEX zapisuje te wartości w systemie szesnastkowym. Zamiast cyfr 0–9 mamy też litery A–F: <code>00</code> = 0, <code>FF</code> = 255. Zapis <code>#RRGGBB</code> składa się z sześciu znaków po <code>#</code>: dwie cyfry na czerwony, dwie na zielony, dwie na niebieski.</p>
         <div class="hex-channels"><div class="hex-part red"><b>FF</b><span>R = 255</span></div><div class="hex-part green"><b>88</b><span>G = 136</span></div><div class="hex-part blue"><b>00</b><span>B = 0</span></div></div>
         <p>Przykład: <code>#FF8800</code> to pomarańczowy. Skrót <code>#F80</code> znaczy dokładnie to samo: każdą cyfrę powtarzamy dwa razy (<code>F→FF</code>, <code>8→88</code>, <code>0→00</code>). Skrót <code>#RGB</code> wolno stosować tylko wtedy, gdy każda para w długim zapisie ma jednakowe znaki.</p>
         <p><strong>Wypróbuj:</strong> zmień natężenie R, G i B i obserwuj kod koloru.</p>
         <div class="lab-controls">${labRange('lab-red','R — czerwony',0,255,255)}${labRange('lab-green','G — zielony',0,255,136)}${labRange('lab-blue','B — niebieski',0,255,0)}</div>
         <div class="color-result"><div class="color-result-square" id="rgb-sample" style="background:#ff8800"></div><div class="color-result-details"><div>HEX: <strong id="rgb-hex">#FF8800</strong></div><div>Funkcja CSS: <code id="rgb-func">rgb(255, 136, 0)</code></div><div id="rgb-short">Skrót HEX: <code>#F80</code></div></div></div>
         <p><strong>Inne możliwości CSS:</strong> <code>rgb(255, 136, 0)</code> zapisuje te same trzy liczby; <code>hsl(32 100% 50%)</code> opisuje odcień, nasycenie i jasność; <code>rgb(255 136 0 / 50%)</code> ustawia półprzezroczysty kolor. Istnieją też dłuższe zapisy HEX z przezroczystością, np. <code>#FF880080</code>. Na tym etapie wystarczą nazwy kolorów.</p>
         <a class="lab-link" href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/named-color" target="_blank" rel="noopener noreferrer">Pełna lista nazwanych kolorów CSS (MDN) ↗</a></details>`);
        initializer=()=>{
          const setNamed=(name: string,hex: string)=>{
            $('color-demo').style.background=hex;$('color-name').textContent=name;$('color-hex').textContent=hex;
            const sample=$('color-text-preview').firstElementChild as HTMLElement;
            const [red,green,blue]=hex.match(/[\da-f]{2}/gi).map((pair: string)=>Number.parseInt(pair,16));
            const brightness=red*0.2126+green*0.7152+blue*0.0722;
            sample.style.color=name;
            sample.style.backgroundColor=brightness>160?'#18263c':'';
            setLabCode(`p { color: ${name}; }`);
            host.querySelectorAll<HTMLElement>('[data-color]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.color===name)));
          };
          host.querySelectorAll<HTMLElement>('[data-color]').forEach(btn=>btn.addEventListener('click',()=>{const entry=COLOR_SWATCHES.find(c=>c[0]===btn.dataset.color);if(entry)setNamed(...entry);}));
          setNamed('royalblue','#4169e1');
          const update=()=>{
            const nums=['red','green','blue'].map(x=>Number($('lab-'+x,'input').value));
            nums.forEach((n,i)=>$('lab-'+['red','green','blue'][i]+'-out').textContent=String(n));
            const hex='#'+nums.map(n=>n.toString(16).padStart(2,'0').toUpperCase()).join('');
            $('rgb-hex').textContent=hex;$('rgb-sample').style.background=hex;
            $('rgb-func').textContent=`rgb(${nums.join(', ')})`;
            const short=hex.slice(1);const canShort=short[0]===short[1]&&short[2]===short[3]&&short[4]===short[5];
            $('rgb-short').textContent=canShort?'Można użyć skrótu: #'+short[0]+short[2]+short[4]:'W tym przypadku nie ma skrótu #RGB.';
          };
          ['red','green','blue'].forEach(x=>$('lab-'+x).addEventListener('input',update));update();
        };
        break;
      }
      case 33: {
        const sizes=[12,16,24,32,48,64];
        source='<h1>Moja strona internetowa</h1>';
        html=makeLab('Ile to jest 16px, 32px i 64px?','Ten sam napis w różnych wielkościach. Litery są rzeczywiście renderowane w zadanej liczbie pikseli CSS.',
          `<div class="font-scale">${sizes.map(n=>`<div class="font-scale-row"><span class="font-size-label">${n}px</span><span class="font-scale-text" style="font-size:${n}px">Witaj!</span></div>`).join('')}</div><div class="lab-note"><strong>Wskazówka:</strong> <code>16px</code> to częsty rozmiar tekstu akapitu, a <code>32px</code> może być dobry dla głównego nagłówka.</div>
         <div class="lab-controls" style="margin-top:18px">${labRange('font-size-demo','Zmieniaj rozmiar tekstu',12,64,32,2)}</div><div class="font-live-preview" id="font-size-preview">${source}</div><pre class="lab-code" id="lab-code"></pre>`);
        initializer=()=>{const update=()=>{const n=+$('font-size-demo','input').value;$('font-size-demo-out').textContent=n+'px';($('font-size-preview').firstElementChild as HTMLElement).style.fontSize=n+'px';setLabCode(`h1 { font-size: ${n}px; }`);};$('font-size-demo','input').addEventListener('input',update);update();};
        break;
      }
      case 34: {
        const fonts=[['Szeryfowa','Georgia, "Times New Roman", serif'],['Bezszeryfowa','Arial, Verdana, sans-serif'],['Stała szerokość','Consolas, "Courier New", monospace']];
        source='<p>Ala ma kota — teraz uczę się HTML i CSS.</p>';
        html=makeLab('Trzy podstawowe rodziny czcionek','Wybierz przykład i porównaj kształt liter. Wszędzie jest ten sam tekst i ten sam rozmiar.',
          `<div class="font-options">${fonts.map(([label,family],i)=>`<button type="button" class="font-option" data-font-idx="${i}" aria-pressed="${i===1}"><strong>${label}</strong><span class="font-line" style="font-family:${escapeHTML(family)}">Ala ma kota 123</span></button>`).join('')}</div>
         <div class="font-selected" id="font-selected">${source}</div><pre class="lab-code" id="lab-code"></pre>
         <div class="lab-note"><strong>Szeryfy</strong> to małe zakończenia kresek liter, widoczne np. w Georgia. <strong>Bezszeryfowe</strong> mają prostsze kształty, a <strong>monospace</strong> często służą do wyświetlania kodu.</div>`);
        initializer=()=>{const choose=(i: number)=>{const family=fonts[i][1];$('font-selected').style.fontFamily=family;setLabCode(`body { font-family: ${family}; }`);host.querySelectorAll<HTMLElement>('[data-font-idx]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.fontIdx===i)));};host.querySelectorAll<HTMLElement>('[data-font-idx]').forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.fontIdx)));choose(1);};
        break;
      }
      case 35: {
        source=`<div class="card">
  <div class="demo-box-content">Treść pudełka</div>
</div>`;
        html=makeLab('Pudełko: margin, border, padding, content','Pomarańczowy obszar jest poza ramką, niebieski leży wewnątrz niej. Przesuwaj suwaki i obserwuj zmianę.',
          `<div class="lab-controls">${labRange('margin-demo','margin — na zewnątrz',0,48,16,4)}${labRange('padding-demo','padding — wewnątrz',0,48,24,4)}</div>
         <div class="demo-box-shell" id="box-margin">${source}</div>
         <div class="box-legend"><span class="leg-margin">margin</span><span class="leg-border">border (ramka)</span><span class="leg-padding">padding</span><span class="leg-content">content (treść)</span></div><pre class="lab-code" id="lab-code"></pre>`);
        initializer=()=>{const card=$('box-margin').querySelector<HTMLDivElement>(':scope > div');const update=()=>{const m=+$('margin-demo','input').value,p=+$('padding-demo','input').value;card.style.margin=m+'px';card.style.padding=p+'px';$('margin-demo-out').textContent=m+'px';$('padding-demo-out').textContent=p+'px';setLabCode(`.card {\n  margin: ${m}px;\n  border: 4px solid #4d6fbb;\n  padding: ${p}px;\n}`);};['margin-demo','padding-demo'].forEach(id=>$(id).addEventListener('input',update));update();};
        break;
      }
      case 36: {
        source=`<div class="card">
  <h4>Moja karta</h4>
  <p>Tu możesz umieścić tekst, link lub zdjęcie. Zmieniaj zaokrąglenie rogów.</p>
</div>`;
        html=makeLab('Klasa CSS, ramka i zaokrąglenie','Pudełko ma klasę <code>card</code>. W CSS selektor <code>.card</code> zmienia jego wygląd.',
          `<div class="lab-controls">${labRange('radius-demo','border-radius',0,48,12,2)}</div><div class="radius-stage" id="radius-stage">${source}</div><pre class="lab-code" id="lab-code"></pre>`);
        initializer=()=>{const update=()=>{const n=+$('radius-demo','input').value;$('radius-demo-out').textContent=n+'px';$('radius-stage').querySelector<HTMLDivElement>(':scope > div').style.borderRadius=n+'px';setLabCode(`.card {\n  border: 2px solid #7c83ff;\n  border-radius: ${n}px;\n}`);};$('radius-demo','input').addEventListener('input',update);update();};
        break;
      }
      case 37:case 38:case 39:case 47: {
        const presets={37:{direction:'row',justify:'flex-start',align:'center',gap:0,wrap:'nowrap',width:'520px'},38:{direction:'row',justify:'flex-start',align:'center',gap:18,wrap:'nowrap',width:'520px'},39:{direction:'row',justify:'space-between',align:'center',gap:8,wrap:'nowrap',width:'520px'},47:{direction:'column',justify:'flex-start',align:'center',gap:10,wrap:'nowrap',width:'520px'}};
        const pre=presets[task.id];
        source=`<div class="kontener">
${[1,2,3,4,5].map(i=>`  <div>${i}</div>`).join('\n')}
</div>`;
        html=makeLab('Flexbox na pudełkach — zmień parametry','Kontener to duży obrys. Małe numerowane pudełka są jego dziećmi. Zmiany w kontrolkach natychmiast wpływają na układ.',
          `<div class="lab-controls">${labSelect('flex-direction-demo','flex-direction — kierunek',['row','column','row-reverse','column-reverse'],pre.direction)}
         ${labSelect('flex-justify-demo','justify-content — główna oś',['flex-start','center','flex-end','space-between','space-around','space-evenly'],pre.justify)}
         ${labSelect('flex-align-demo','align-items — oś poprzeczna',['flex-start','center','flex-end','stretch'],pre.align)}
         ${labSelect('flex-wrap-demo','flex-wrap — zawijanie',['nowrap','wrap'],pre.wrap)}
         ${labSelect('flex-width-demo','Szerokość kontenera',['520px','320px'],pre.width)}
         ${labRange('flex-gap-demo','gap — przerwa',0,40,pre.gap,2)}</div>
         ${source.replace('class="kontener"','class="kontener flex-stage" id="flex-stage"')}
         <div class="flex-axis"><span><strong id="flex-main-axis">→ Główna oś: poziomo</strong> (justify-content)</span><span id="flex-cross-axis">↕ Oś poprzeczna: pionowo (align-items)</span></div>
         <pre class="lab-code" id="lab-code"></pre>
         <div class="lab-note"><strong>Eksperyment:</strong> wybierz <code>row</code> i zmieniaj <code>justify-content</code>; następnie wybierz <code>column</code> i zrób to samo. Zostaw <code>row</code>, ustaw „320px” i <code>gap: 18px</code>. Przełączaj <code>nowrap</code> i <code>wrap</code> i policz pudełka w pierwszym rzędzie. ${task.id===47?'W prawdziwej stronie można przełączyć kierunek przez <code>@media</code>.':''}</div>${flexboxLink()}`);
        initializer=()=>{const update=()=>{
          const direction=$('flex-direction-demo','select').value,justify=$('flex-justify-demo','select').value,align=$('flex-align-demo','select').value,wrap=$('flex-wrap-demo','select').value,gap=+$('flex-gap-demo','input').value,width=$('flex-width-demo','select').value;
          const stage=$('flex-stage');Object.assign(stage.style,{flexDirection:direction,justifyContent:justify,alignItems:align,flexWrap:wrap,gap:gap+'px',maxWidth:width,height:direction.startsWith('column')?'440px':'260px'});
          $('flex-gap-demo-out').textContent=gap+'px';const column=direction.startsWith('column'),reverse=direction.endsWith('reverse');
          const arrow=column?(reverse?'↑':'↓'):(reverse?'←':'→');
          $('flex-main-axis').textContent=arrow+' Główna oś: '+(column?'pionowo':'poziomo');$('flex-cross-axis').textContent=column?'↔ Oś poprzeczna: poziomo (align-items)':'↕ Oś poprzeczna: pionowo (align-items)';
          setLabCode(`.kontener {\n  display: flex;\n  flex-direction: ${direction};\n  justify-content: ${justify};\n  align-items: ${align};\n  flex-wrap: ${wrap};\n  gap: ${gap}px;\n  max-width: ${width};\n  height: ${column?440:260}px;\n}`);
        };['flex-direction-demo','flex-justify-demo','flex-align-demo','flex-wrap-demo','flex-width-demo','flex-gap-demo'].forEach(id=>$(id).addEventListener('input',update));update();};
        break;
      }
      case 40:case 41:case splitGapLessonId: {
        const separate=task.id!==40;
        const gallery=task.id===splitGapLessonId;
        const className=gallery?'galeria':'layout';
        const columns=gallery?'repeat(3, 1fr)':'2fr 1fr';
        const initialRow=gallery?24:task.id===41?20:12;
        const initialColumn=gallery?8:initialRow;
        source=`<div class="${className}">
${LAB_GALLERY_ITEMS}
</div>`;
        const gaps=separate
          ?labRange('grid-row-gap','row-gap — między rzędami',0,36,initialRow,2)+labRange('grid-col-gap','column-gap — między kolumnami',0,36,initialColumn,2)
          :labRange('grid-gap','gap',0,36,initialRow,2);
        html=makeLab('Grid — kolumny i odstępy','Kontener ustawia kolumny oraz przerwy między kartami.',
          `<div class="lab-controls">${labSelect('grid-cols','grid-template-columns',['2fr 1fr','1fr 1fr','1fr 2fr','repeat(3, 1fr)'],columns)}${gaps}</div>
         ${source.replace(`class="${className}"`,`class="${className} grid-stage" id="grid-stage"`)}<pre class="lab-code" id="lab-code"></pre>
         <p class="lab-caption">${separate?'W skrócie pierwsza wartość dotyczy rzędów, druga kolumn. Równoważny zapis to <code id="grid-gap-shorthand"></code>.':'Przy <code>2fr 1fr</code> pierwsza kolumna jest szersza. <code>gap</code> zostawia miejsce między komórkami.'}</p>`);
        initializer=()=>{
          const row=$(separate?'grid-row-gap':'grid-gap','input'),column=separate?$('grid-col-gap','input'):row;
          const update=()=>{
            const cols=$('grid-cols','select').value,r=row.value+'px',c=column.value+'px';
            Object.assign($('grid-stage').style,{gridTemplateColumns:cols,rowGap:r,columnGap:c});
            $(row.id+'-out').textContent=r;
            $(column.id+'-out').textContent=c;
            const gap=separate?`row-gap: ${r};\n  column-gap: ${c};`:`gap: ${r};`;
            if(separate)$('grid-gap-shorthand').textContent=`gap: ${r} ${c};`;
            setLabCode(`.${className} {\n  display: grid;\n  grid-template-columns: ${cols};\n  ${gap}\n}`);
          };
          for(const control of new Set([row,column,$('grid-cols','select')]))control.addEventListener('input',update);
          update();
        };
        break;
      }
      case emmetHTMLLessonId:
      case emmetCSSLessonId: {
        html=emmetLesson(task.mode);
        break;
      }
      case wrapLessonId: {
        source=`<div class="galeria">
${LAB_GALLERY_ITEMS}
</div>`;
        html=makeLab('Kiedy karta przejdzie niżej?','Przełącz zawijanie, potem zmień każdy odstęp osobno.',
          `<div class="lab-controls">${labSelect('wrap-mode','flex-wrap',['nowrap','wrap'],'wrap')}
           ${labRange('wrap-row-gap','row-gap — między rzędami',0,36,24,2)}
           ${labRange('wrap-col-gap','column-gap — między kartami',0,36,8,2)}</div>
         ${source.replace('class="galeria"','class="galeria grid-stage wrap-stage" id="wrap-stage"')}
         <pre class="lab-code" id="lab-code"></pre>`);
        initializer=()=>{
          const controls=[$('wrap-mode','select'),$('wrap-row-gap','input'),$('wrap-col-gap','input')];
          const update=()=>{
            const [wrap,row,column]=controls.map(control=>control.value);
            Object.assign($('wrap-stage').style,{flexWrap:wrap,rowGap:row+'px',columnGap:column+'px'});
            $('wrap-row-gap-out').textContent=row+'px';
            $('wrap-col-gap-out').textContent=column+'px';
            setLabCode(`.galeria {\n  display: flex;\n  flex-wrap: ${wrap};\n  gap: ${row}px ${column}px;\n}\n.galeria > article {\n  flex: 0 0 120px;\n}`);
          };
          controls.forEach(control=>control.addEventListener('input',update));
          update();
        };
        break;
      }
      case autoFitLessonId: {
        source=GALLERY_HTML;
        html=makeLab('Ile kolumn się zmieści?','Zmień szerokość podglądu i policz kolumny.',
          `<div class="lab-controls">${labSelect('gallery-width','Szerokość podglądu',['460px','330px','240px'],'460px')}</div>
         <div class="media-stage"><iframe id="gallery-frame" class="media-frame" sandbox="" title="Responsywna galeria"></iframe></div>
         <pre class="lab-code">${escapeHTML(task.answerCSS)}</pre>`);
        initializer=()=>{
          const frame=$('gallery-frame','iframe'),width=$('gallery-width','select');
          frame.style.height='370px';
          frame.srcdoc='<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><style>body{font:16px system-ui}'+task.answerCSS+'</style></head><body>'+GALLERY+'</body></html>';
          const update=()=>{frame.style.width=width.value;};
          width.addEventListener('input',update);update();
        };
        break;
      }
      case 42: {
        source='<div class="container">Mój czytelny kontener</div>';
        html=makeLab('max-width i centrowanie bloku','Blok może mieć 100% dostępnej szerokości, ale nie przekroczy ustalonego limitu. Włącz i wyłącz automatyczne marginesy.',
          `<div class="lab-controls">${labRange('max-demo','max-width',160,520,260,20)}<label class="lab-toggle"><input type="checkbox" id="max-center" checked> Wyśrodkuj przez margin: auto</label></div>
         <div class="max-stage" id="max-stage">${source}</div><pre class="lab-code" id="lab-code"></pre>`);
        initializer=()=>{const box=$('max-stage').querySelector<HTMLDivElement>(':scope > div');const update=()=>{const v=+$('max-demo','input').value,center=$('max-center','input').checked;box.style.maxWidth=v+'px';box.style.marginLeft=center?'auto':'0';box.style.marginRight=center?'auto':'0';$('max-demo-out').textContent=v+'px';setLabCode(`.container {\n  width: 100%;\n  max-width: ${v}px;\n  margin-left: ${center?'auto':'0'};\n  margin-right: ${center?'auto':'0'};\n}`);};['max-demo','max-center'].forEach(id=>$(id).addEventListener('input',update));update();};
        break;
      }
      case 43: {
        source=`<img src="${IMG}" alt="Górski krajobraz" width="560">`;
        html=makeLab('Za duży obraz a szerokość kontenera','Obraz ma ustawioną szerokość 560px, ale kontener ma najwyżej 340px. Porównaj zachowanie z regułą responsywności i bez niej.',
          `<div class="lab-controls"><label class="lab-toggle"><input id="img-fit" type="checkbox" checked> Włącz max-width: 100%</label></div>
         <div class="image-stage" id="image-stage">${source.replace(IMG,assetURL)}</div><pre class="lab-code" id="lab-code"></pre>
         <p class="lab-caption">Jeśli grafika wystaje, przesuń przewijanie w obrysie, aby zobaczyć pozostałą część. Po włączeniu <code>max-width: 100%</code> mieści się w kontenerze.</p>`);
        initializer=()=>{const image=$('image-stage').querySelector<HTMLImageElement>(':scope > img');const update=()=>{const fit=$('img-fit','input').checked;image.style.maxWidth=fit?'100%':'none';setLabCode(fit?'img {\n  max-width: 100%;\n  height: auto;\n}':'img {\n  /* bez ograniczenia szerokości */\n  height: auto;\n}');};$('img-fit','input').addEventListener('input',update);update();};
        break;
      }
      case 44: {
        source='<a href="#">Najedź na mnie</a>';
        html=makeLab('Jak działa :hover?','Najedź myszą na poniższy link. Możesz też przejść do niego klawiszem Tab, żeby zobaczyć fokus.',
          `<div class="hover-stage" id="hover-stage">${source}</div><pre class="lab-code">a { color: #3452b0; }\na:hover { color: tomato; }</pre><p class="lab-caption">Sam najechany link nie prowadzi do zewnętrznej strony — jest tylko przykładem wyglądu.</p>`);
        initializer=()=>{$('hover-stage').firstElementChild.addEventListener('click',e=>e.preventDefault());};
        break;
      }
      case 45: {
        source=`<div class="card">
  Treść wewnątrz pudełka<br>
  width: 200px
</div>`;
        html=makeLab('content-box czy border-box?','Dla obu wariantów ustawiamy width: 200px, padding: 20px i border: 4px. Zobacz, dlaczego rzeczywista szerokość jest różna.',
          `<div class="lab-controls">${labSelect('sizing-mode','box-sizing',['content-box','border-box'],'content-box')}</div>
         <div class="sizing-stage" id="sizing-stage">${source}</div><p class="lab-note">Całkowita szerokość obramowanego pudełka: <strong id="sizing-total">248px</strong> (bez margin). Zmienia się nawet wtedy, gdy wartość <code>width</code> zostaje taka sama.</p><pre class="lab-code" id="lab-code"></pre>`);
        initializer=()=>{const card=$('sizing-stage').querySelector<HTMLDivElement>(':scope > div');const update=()=>{const x=$('sizing-mode','select').value;card.style.boxSizing=x;$('sizing-total').textContent=x==='content-box'?'248px':'200px';setLabCode(`.card {\n  box-sizing: ${x};\n  width: 200px;\n  padding: 20px;\n  border: 4px solid #6278ca;\n}`);};$('sizing-mode','select').addEventListener('input',update);update();};
        break;
      }
      case 46: {
        source=`<div class="layout">
  <main>Artykuł<br>główna treść</main>
  <aside>Panel boczny</aside>
</div>`;
        html=makeLab('Media query: dwa układy tej samej strony','Suwak naprawdę zmienia szerokość oddzielnego dokumentu podglądu, w którym działa CSS <code>@media (max-width: 600px)</code>.',
          `<div class="lab-controls">${labRange('media-width','Szerokość podglądu',320,760,680,20)}</div>
         <div class="media-stage"><iframe id="media-frame" class="media-frame" sandbox="" title="Demonstracja media query, bez skryptów"></iframe></div>
         <div class="lab-note" id="media-result">Szerzej niż 600px → dwie kolumny.</div><pre class="lab-code">.layout { display: grid; grid-template-columns: 2fr 1fr; }\n@media (max-width: 600px) {\n  .layout { grid-template-columns: 1fr; }\n}</pre>`);
        initializer=()=>{
          const frame=$('media-frame','iframe');
          frame.srcdoc='<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;font:15px Arial,sans-serif;padding:14px;background:white;color:#243d66}.layout{display:grid;grid-template-columns:2fr 1fr;gap:10px}.layout>*{border-radius:8px;padding:18px;background:#deebff;border:1px solid #88a2d9;min-height:120px}.layout aside{background:#ddf6ea;border-color:#9ccfb5}@media(max-width:600px){.layout{grid-template-columns:1fr}.layout>*{min-height:55px}}</style></head><body>'+source+'</body></html>';
          const update=()=>{const w=+$('media-width','input').value;frame.style.width=w+'px';$('media-width-out').textContent=w+'px';$('media-result').textContent=w<=600?'600px lub mniej → jedna kolumna: elementy jeden pod drugim.':'Powyżej 600px → dwie kolumny obok siebie.';};$('media-width','input').addEventListener('input',update);update();
        };
        break;
      }
      case 48: {
        source=`<div class="project-demo">
  <header>
    Szkolny magazyn
    <nav>
      <span>Start</span>
      <span>Artykuły</span>
      <span>Kontakt</span>
    </nav>
  </header>
  <div class="project-cols">
    <main>
      <article>
        main → article<br>
        <strong>Nowa wycieczka</strong>
        <p>Opis i zdjęcie...</p>
      </article>
    </main>
    <aside>aside<br>Ciekawostki</aside>
  </div>
  <footer>footer → Stopka</footer>
</div>`;
        html=makeLab('Projekt końcowy — wygląd szeroki i wąski','Ten sam zestaw semantycznych elementów może przyjąć różny układ na różnych ekranach.',
          `<div class="lab-control" style="max-width:245px;margin-bottom:12px">${labSelect('project-view','Przełącz makietę',['Komputer','Telefon'],'Komputer')}</div>
         ${source}
         <pre class="lab-code">.project-demo .project-cols {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 10px;
}
.project-demo.compact .project-cols {
  grid-template-columns: 1fr;
}</pre>
         <p class="lab-caption">To makieta poglądowa, nie obowiązkowy wzór rozwiązania. Kod HTML pozostaje semantyczny, a CSS zmienia układ.</p>`);
        initializer=()=>{
          const preview=host.querySelector('.project-demo'),view=$('project-view','select');
          const update=()=>{preview.classList.toggle('compact',view.value==='Telefon');};
          view.addEventListener('input',update);update();
        };
        break;
      }
    }
    host.hidden=!html;
    host.innerHTML=html;
    if(source){
      const cssExample=Array.from(host.querySelectorAll('.lab-code:not([data-language]), .demo-rule, .emmet-scroll')).at(-1);
      cssExample.insertAdjacentHTML('afterend',`
      <details class="lab-advanced lab-html-source">
        <summary>Pokaż kod HTML</summary>
        <pre class="lab-code" data-language="html">${escapeHTML(source)}</pre>
      </details>`);
    }
    host.querySelectorAll<HTMLElement>('.lab-code').forEach(block=>setHighlightedExample(block,block.textContent,block.dataset.language||'css'));
    if(initializer)initializer();
  }

  // W każdej lekcji edytor pokazuje CAŁY dokument HTML. Dawne fragmenty
  // zostają opakowane w pełny dokument, ale nie zmieniamy celów ćwiczeń.
  function completeDocument(source: string,task: Lesson){
    if(/<!doctype\s+html\b/i.test(source)||/<html(?:\s|>)/i.test(source))return source;
    const indent=source.split('\n').map((line: string)=>line?'  '+line:line).join('\n');
    return '<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <title>Ćwiczenie '+lessonPosition(task.id)+'</title>\n</head>\n<body>\n'+indent+'\n</body>\n</html>';
  }
  lessons.forEach(task=>{
    task.starterHTML=completeDocument(task.starterHTML,task);
    if(task.hasSolution!==false)task.answerHTML=completeDocument(task.answerHTML,task);
  });
  // MECHANIZM APLIKACJI — wszystko działa lokalnie w przeglądarce
  const STORAGE_KEY='html-academy-progress-v1';
  function $(id: string): HTMLElement;
  function $<Tag extends keyof HTMLElementTagNameMap>(id: string, tag: Tag): HTMLElementTagNameMap[Tag];
  function $(id: string, tag?: keyof HTMLElementTagNameMap): HTMLElement {
    const element = document.getElementById(id);
    if (tag && (!element || element.localName !== tag)) throw new Error('Brak elementu #' + id);
    return element;
  }
  const landscapeSVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 460"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#b9e5ff"/><stop offset="1" stop-color="#f4f8ff"/></linearGradient></defs><rect width="850" height="460" fill="url(#s)"/><circle cx="690" cy="102" r="56" fill="#ffe5a0"/><path d="M0 320 190 103 355 295 530 116 850 350V460H0Z" fill="#819fbe"/><path d="M0 355 205 175 357 340 535 195 850 360V460H0Z" fill="#547e93"/><path d="M0 374q175-38 330-9t520-5v100H0Z" fill="#68a9c0"/><path d="M0 415q190-35 390-9t460 8v46H0Z" fill="#367f9f"/><path d="m164 235 28-34 37 43-33-7-9 9zM493 237l36-45 43 47-46-13z" fill="#f7fbff"/></svg>`;
  const assetURL='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(landscapeSVG);
  let state: Progress;
  try {state=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');} catch(_e){state=null;}
  if(!state||typeof state!=='object')state={completed:[],drafts:{},lastId:1};
  if(!Array.isArray(state.completed))state.completed=[];
  if(!state.drafts||typeof state.drafts!=='object')state.drafts={};
  let current=Math.max(0,Math.min(lessons.length-1,Number(state.lastId||1)-1));
  let expanded=lessons[current].chapter;
  let activeTab: EditorTab='html';
  let htmlCode='',cssCode='',jsCode='';
  let hintIndex=0;
  let previewSerial=0;
  let toastTimer: ReturnType<typeof setTimeout>;
  let monacoApi: Window['monaco'];
  let monacoEditor: editor.IStandaloneCodeEditor;
  let monacoModels: Partial<Record<EditorTab, editor.ITextModel>>;
  let syncingMonaco=false;

  function loadMonaco(){
    const loader=document.createElement('script');
    loader.src=MONACO_BASE+'vs/loader.js';
    loader.onload=()=>{
      const requireMonaco=window.require;
      requireMonaco.config({paths:{vs:MONACO_BASE+'vs'}});
      const workerSource=`self.MonacoEnvironment={baseUrl:${JSON.stringify(MONACO_BASE)}};importScripts(${JSON.stringify(MONACO_BASE+'vs/base/worker/workerMain.js')});`;
      let workerUrl: string;
      window.MonacoEnvironment={
        getWorkerUrl(){
          workerUrl??=URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'}));
          return workerUrl;
        }
      };
      requireMonaco(['vs/editor/editor.main'],()=>{
        monacoApi=window.monaco;
        for(const defaults of [monacoApi.languages.html.htmlDefaults,monacoApi.languages.css.cssDefaults]){
          defaults.setModeConfiguration({...defaults.modeConfiguration,completionItems:true,hovers:true,diagnostics:false});
        }
        const jsDefaults=monacoApi.languages.typescript.javascriptDefaults;
        jsDefaults.setModeConfiguration({...jsDefaults.modeConfiguration,completionItems:true,hovers:true,signatureHelp:true});
        monacoApi.editor.setTheme('vs-dark');
        if(lessonView==='exercise')mountMonacoEditor();
      },()=>{});
    };
    document.head.append(loader);
  }

  let fullEmmet: ((abbr: string, options: EmmetOptions) => string) | null = null;

  async function loadFullEmmet(){
    try{
      const {default:expand}=await import(/* @vite-ignore */ EMMET_CDN);
      if(typeof expand==='function')fullEmmet=expand;
    }catch{
      // Bez Emmet klawisz Tab nadal służy do wcięć.
    }
  }

  function academyExpand(source: string,offset: number,language: string){
    if(!fullEmmet||(language!=='html'&&language!=='css'))return null;
    const lineStart=offset===0?0:source.lastIndexOf('\n',offset-1)+1;
    const nextLine=source.indexOf('\n',offset);
    if(source.slice(offset,nextLine<0?source.length:nextLine).trim())return null;
    const line=source.slice(lineStart,offset);
    const indent=line.match(/^[\t ]*/)[0];
    const abbr=line.slice(indent.length);
    if(!abbr||abbr.length>300||abbr.includes('<')||abbr.trimEnd()!==abbr)return null;
    if(language==='css'&&/[{};]/.test(abbr))return null;

    try{
      const output=fullEmmet(abbr,{
        syntax:language,
        type:language==='css'?'stylesheet':'markup',
        options:{'output.format':true,'output.indent':'  ','output.field':(_index: number,value: string)=>value}
      });
      if(!output||output===abbr)return null;
      const text=output.replace(/\n/g,'\n'+indent);
      const empty=language==='html'?text.match(/<([a-z][\w-]*)(?:\s[^>]*)?><\/\1>/i):null;
      const cursor=empty?empty.index+empty[0].indexOf('></')+1:text.length;
      return {start:lineStart+indent.length,text,cursor};
    }catch{
      return null;
    }
  }

  function runMonacoTab(){
    const model=monacoEditor.getModel(),sel=monacoEditor.getSelection();
    const offset=model.getOffsetAt(sel.getPosition());
    const expansion=sel.isEmpty()&&monacoEditor.getSelections().length===1
      ?academyExpand(model.getValue(),offset,activeTab):null;
    if(!expansion){
      monacoEditor.trigger('keyboard','tab',null);
      return;
    }
    monacoEditor.pushUndoStop();
    monacoEditor.executeEdits('academy-emmet',[{range:monacoApi.Range.fromPositions(model.getPositionAt(expansion.start),model.getPositionAt(offset)),text:expansion.text,forceMoveMarkers:true}]);
    monacoEditor.setPosition(model.getPositionAt(expansion.start+expansion.cursor));
    monacoEditor.pushUndoStop();
  }

  function runFallbackTab(input: HTMLTextAreaElement,plainTab=true){
    const a=input.selectionStart,b=input.selectionEnd;
    const expansion=plainTab&&a===b?academyExpand(input.value,a,activeTab):null;
    if(expansion){
      input.setRangeText(expansion.text,expansion.start,b,'end');
      const caret=expansion.start+expansion.cursor;
      input.setSelectionRange(caret,caret);
    }else{
      input.setRangeText('  ',a,b,'end');
    }
    flushEditor(input.value);
  }

  function mountMonacoEditor(){
    if(!monacoApi||monacoEditor)return;
    const host=$('monaco-host');
    const fallback=$('editor','textarea');
    const hadFocus=document.activeElement===fallback;
    host.hidden=false;
    try{
      monacoModels={
        html:monacoApi.editor.createModel(htmlCode,'html'),
        css:monacoApi.editor.createModel(cssCode,'css')
      };
      if(activeTab==='javascript')monacoModels.javascript=monacoApi.editor.createModel(jsCode,'javascript');
      monacoEditor=monacoApi.editor.create(host,{
        model:monacoModels[activeTab],
        theme:'vs-dark',
        fixedOverflowWidgets:true,
        automaticLayout:true,
        ariaLabel:'Kod do edycji',
        fontSize:13,
        tabSize:2,
        minimap:{enabled:false},
        scrollBeyondLastLine:false,
        padding:{top:14,bottom:14},
        guides:{indentation:true},
        renderWhitespace:'selection',
        quickSuggestions:{other:'on',comments:'off',strings:'on'},
        quickSuggestionsDelay:100,
        suggestOnTriggerCharacters:true,
        wordBasedSuggestions:'off',
        acceptSuggestionOnEnter:'on',
        hover:{enabled:true},
        parameterHints:{enabled:true}
      });
    }catch{
      Object.values(monacoModels||{}).forEach(model=>model.dispose());
      host.hidden=true;
      return;
    }
    monacoEditor.onDidChangeModelContent(()=>{
      if(!syncingMonaco)flushEditor(monacoEditor.getValue());
    });
    // Native Monaco bindings still take priority for suggestions and snippets.
    monacoEditor.addCommand(monacoApi.KeyCode.Tab,runMonacoTab,'editorTextFocus && !editorTabMovesFocus && !editorHasSelection && !suggestWidgetVisible && !inSnippetMode && (editorLangId == html || editorLangId == css)');
    monacoEditor.addCommand(monacoApi.KeyMod.CtrlCmd|monacoApi.KeyCode.Enter,verify);
    if(hadFocus){
      selectMonacoOffsets(fallback.selectionStart,fallback.selectionEnd);
      monacoEditor.focus();
    }
    $('fallback-editor').hidden=true;
    updateEditorStatus();
    refreshPalette();
    refreshSyntaxStatus();
  }

  function syncMonacoEditor(tab: EditorTab,resetHistory: boolean){
    syncingMonaco=true;
    try{
      if(!monacoModels[tab])monacoModels[tab]=monacoApi.editor.createModel(editorCode(tab),tab);
      for(const [language,model] of Object.entries(monacoModels)){
        const code=editorCode(language as EditorTab);
        if(resetHistory||model.getValue()!==code)model.setValue(code);
      }
      monacoEditor.setModel(monacoModels[tab]);
      monacoEditor.setPosition({lineNumber:1,column:1});
      monacoEditor.setScrollPosition({scrollTop:0,scrollLeft:0});
    }finally{
      syncingMonaco=false;
    }
  }

  function selectMonacoOffsets(start: number,end: number){
    const model=monacoEditor.getModel();
    const first=model.getPositionAt(start);
    const last=model.getPositionAt(end);
    monacoEditor.setSelection(monacoApi.Range.fromPositions(first,last));
    monacoEditor.revealPositionInCenter(first);
  }

  function loadPrism(){
    Reflect.set(window,'Prism',{manual:true});
    const script=document.createElement('script');
    script.src=PRISM_SCRIPT;
    script.onload=()=>{
      renderTheoryExample(lessons[current]);
      $('theory-visual').querySelectorAll<HTMLElement>('.lab-code').forEach(block=>{
        setHighlightedExample(block,block.textContent,block.dataset.language||'css');
      });
      if(lessons[current].jsMarkup)renderExerciseHTML(lessons[current]);
      highlightInlineTheoryCode();
    };
    document.head.append(script);
  }

  function setHighlightedExample(target: Element,source: string,language: string){
    const prism=window.Prism;
    const grammar=prism?.languages?.[language];
    if(grammar && prism.highlight){
      target.innerHTML=prism.highlight(source,grammar,language);
      target.classList.add('prism-code');
    }else{
      target.textContent=source;
    }
  }

  function highlightInlineTheoryCode(){
    $('theory-view').querySelectorAll('code:not([class])').forEach(code=>{
      const source=code.textContent;
      if(/<\/?[a-z][\w-]*(?:[\s>]|$)|<!DOCTYPE\b/i.test(source)){
        setHighlightedExample(code,source,'html');
      }else if(/^(?:const\s|let\s|var\s|console\.|document\.)/.test(source)){
        setHighlightedExample(code,source,'javascript');
      }else if(/^(?:@[-\w]+|[a-z][\w-]*:\s*\S)|[{}]/i.test(source)){
        setHighlightedExample(code,source,'css');
      }
    });
  }

  function renderTheoryExample(task: Lesson){
    const language=defaultTab(task);
    setHighlightedExample($('theory-code'),task.theory.example,language);
  }
  function renderExerciseHTML(task: Lesson){
    setHighlightedExample($('exercise-html-code'),task.jsMarkup,'html');
  }
  function store(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(_e){/* tryb prywatny / brak dostępu do storage */}}
  $('export-progress').addEventListener('click',()=>{
    const payload={format:'html-academy-progress',version:1,exportedAt:new Date().toISOString(),progress:state};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download='html-academy-postepy.json';document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
    notify('Pobrano plik z postępami kursu.');
  });
  $('import-progress').addEventListener('click',()=>$('import-progress-file','input').click());
  $('import-progress-file','input').addEventListener('change',async event=>{
    const input=event.currentTarget as HTMLInputElement;
    const file=input.files?.[0];input.value='';if(!file)return;
    try{
      const imported=normalizeImportedState(JSON.parse(await file.text()),lessons.map(lesson=>lesson.id));
      const added=imported.completed.filter(id=>!state.completed.includes(id)).length;
      const draftConflicts=Object.keys(imported.drafts).filter(id=>state.drafts[id]&&JSON.stringify(state.drafts[id])!==JSON.stringify(imported.drafts[id])).length;
      const message=`Zaimportować postępy? Zostanie dodanych ${added} zaliczeń. Szkice zostaną połączone; przy ${draftConflicts} różniących się szkicach zachowamy wersję z tego urządzenia. Ostatnia lekcja zostanie ustawiona na ${imported.lastId}.`;
      if(!confirm(message))return;
      state={completed:[...new Set([...state.completed,...imported.completed])],drafts:{...imported.drafts,...state.drafts},lastId:imported.lastId};
      store();selectLesson(state.lastId);notify('Postępy zostały zaimportowane i połączone.');
    }catch(error){alert(`Nie udało się zaimportować postępów: ${error.message||'nieprawidłowy plik JSON'}`);}
  });
  function draftKey(){return String(lessons[current].id);}
  function saveDraft(){state.drafts[draftKey()]={html:htmlCode,css:cssCode,javascript:jsCode};store();}
  function editorCode(tab: EditorTab){return {html:htmlCode,css:cssCode,javascript:jsCode}[tab];}
  function defaultTab(task: Lesson): EditorTab {return task.mode==='both'||task.mode==='full'?'html':task.mode;}
  function usesJavaScript(task: Lesson){return task.mode==='javascript'||task.mode==='full';}
  function inline(s: string){return escapeHTML(s).replace(/`([^`]+)`/g,(_m,t)=>'<code>'+t+'</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>');}
  let lessonView='theory';
  function renderTheory(task: Lesson){
    const item=task.theory;
    $('theory-heading').textContent=task.title;
    $('theory-lead').innerHTML=inline(item.what);
    $('theory-overview').hidden=!item.example&&!item.steps.length;
    $('theory-code').parentElement.hidden=!item.example;
    renderTheoryExample(task);
    $('theory-points').replaceChildren();
    item.steps.forEach(point=>{const li=document.createElement('li');li.innerHTML=inline(point);$('theory-points').append(li);});
    $('theory-tip').innerHTML='<strong>Zapamiętaj:</strong> '+inline(item.tip);
    $('theory-tip').hidden=!item.tip;
    $('theory-extra').innerHTML='<strong>Warto wiedzieć:</strong> '+inline(item.extra);
    $('theory-extra').hidden=!item.extra;
    const questions = $('theory-questions');
    questions.hidden = !item.questions?.length;
    questions.innerHTML = (item.questions ?? []).map(([question, answer]) =>
      `<details><summary>${inline(question)}</summary><p>${inline(answer)}</p></details>`
    ).join('');
    const diagram=$('wireframe-diagram');
    const diagramMarkup=task.wireframe??(task.id===wireframeHTMLLessonId?wireframeDiagram:'');
    diagram.hidden=!diagramMarkup;
    diagram.innerHTML=diagramMarkup;
    renderTheoryVisual(task);
    if(task.livePreview&&task.answerCSS)renderWireframeCSSWalkthrough(task);
    highlightInlineTheoryCode();
  }
  function setupScheme(container: HTMLElement, enabled: boolean, refresh: () => void) {
    container.replaceChildren();
    container.hidden = !enabled;
    if (!enabled) return;
    const label = document.createElement('label');
    const select = document.createElement('select');
    select.append(new Option('System', 'system'), new Option('Jasny', 'light'), new Option('Ciemny', 'dark'));
    select.addEventListener('change', refresh);
    label.append('Schemat podglądu ', select);
    container.append(label);
  }

  // Symulacja dotyczy tylko podglądu. Szkic i przykład zachowują oryginalne zapytania.
  function previewScheme(css: string, container: HTMLElement) {
    const scheme = container.querySelector('select')?.value;
    if (!scheme || scheme === 'system') return css;
    return css.replace(/@media\s*\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)(?=\s*\{)/gi,
      (_, preference: string) => preference.toLowerCase() === scheme ? '@media all' : '@media not all');
  }

  function renderWireframeCSSWalkthrough(task: Lesson){
    const previousCSS=lessons[task.id-2].answerCSS;
    const steps=wireframeCSSSteps(task.id,task.answerCSS,previousCSS);
    const visual=$('theory-visual');
    visual.hidden=false;
    visual.innerHTML=`
      <section class="css-walkthrough" aria-labelledby="css-walkthrough-title">
        <h3 id="css-walkthrough-title">Arkusz CSS krok po kroku</h3>
        <p>Podgląd zaczyna od poprzedniego etapu i dodaje style do wybranego kroku włącznie.</p>
        <label for="css-step">Krok</label>
        <div class="css-walkthrough-controls">
          <button type="button" class="btn btn-secondary" id="css-step-previous">← Poprzedni</button>
          <select id="css-step">${steps.map((step,index)=>`<option value="${index}">${index+1}. ${escapeHTML(step.title)}</option>`).join('')}</select>
          <button type="button" class="btn btn-secondary" id="css-step-next">Następny →</button>
        </div>
        <p id="css-step-explanation"></p>
        <pre class="lab-code" data-language="css" id="css-step-code"></pre>
        <div class="css-walkthrough-controls">
          <label for="css-step-variant">Reguły w podglądzie</label>
          <select id="css-step-variant"></select>
          <span id="step-scheme" hidden></span>
          <label><input type="checkbox" id="css-step-highlight" checked> Obrysuj elementy</label>
        </div>
        <p id="css-step-observation"></p>
        <p id="css-step-comparison" hidden></p>
        <pre class="lab-code" data-language="css" id="css-step-alternative" hidden></pre>
        <div class="css-walkthrough-controls">
          <label for="css-step-width">Szerokość podglądu <output id="css-step-width-value" for="css-step-width"></output></label>
          <input type="range" id="css-step-width" min="320" max="1280" step="1" value="800">
        </div>
        <div class="css-step-surface" tabindex="0" role="region" aria-label="Przewijany podgląd kroku">
          <iframe id="css-step-preview" title="Wpływ reguł CSS na stronę Technologie 2026" sandbox></iframe>
        </div>
        <details class="exercise-html-example">
          <summary>Pokaż cały arkusz CSS tego etapu</summary>
          <pre class="lab-code" data-language="css" id="css-step-full"></pre>
        </details>
      </section>`;
    const stepSelect=$('css-step','select');
    const variant=$('css-step-variant','select');
    const width=$('css-step-width','input');
    const frame=$('css-step-preview','iframe');
    const scheme = $('step-scheme');
    const hasScheme = task.answerCSS.includes('prefers-color-scheme');
    if (hasScheme) frame.style.colorScheme = 'light dark';
    const highlight=$('css-step-highlight','input');
    const previous=$('css-step-previous','button');
    const next=$('css-step-next','button');
    const markup=task.answerHTML.replace(/href="(?:[^"#]+\.html|mailto:[^"]+)"/g,'href="#"');
    const policy=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">`;
    const updateWidth=()=>{
      frame.style.width=width.value+'px';
      $('css-step-width-value').textContent=width.value+' px';
    };
    const updatePreview=()=>{
      const step=steps[stepSelect.selectedIndex];
      const comparison=wireframeCSSComparison(step.title);
      const css=previewScheme(variant.value==='without'?step.without:step.preview, scheme);
      const showAlternative=variant.value==='alternative';
      const hasSample=variant.value==='sample'||showAlternative;
      const additional=(hasSample?comparison?.sample??'':'')+(showAlternative?comparison.alternative:'');
      const outline=highlight.checked?`:is(${step.highlight}):not(:focus-visible) { outline: 2px dashed #465cc5; outline-offset: -2px; }`:'';
      $('css-step-alternative').hidden=!showAlternative;
      if(showAlternative)setHighlightedExample($('css-step-alternative'),comparison.alternative,'css');
      frame.srcdoc=markup.replace('<head>',()=>`<head>${policy}<style>${css}
${additional}
${outline}</style>`);
    };
    setupScheme(scheme, hasScheme, updatePreview);
    const selectStep=()=>{
      const index=stepSelect.selectedIndex;
      const step=steps[index];
      scheme.hidden = !step.preview.includes('prefers-color-scheme');
      const comparison=wireframeCSSComparison(step.title);
      $('css-step-explanation').innerHTML=inline(step.explanation);
      $('css-step-observation').textContent=step.observation;
      setHighlightedExample($('css-step-code'),step.code,'css');
      variant.replaceChildren(new Option('Ze zmianami kroku','with'),new Option('Bez zmian z tego kroku','without'));
      if(comparison?.sample)variant.add(new Option('Reguły kroku z długą treścią','sample'));
      if(comparison)variant.add(new Option(comparison.title,'alternative'));
      $('css-step-comparison').hidden=!comparison;
      $('css-step-comparison').innerHTML=comparison?inline(comparison.explanation):'';
      previous.disabled=index===0;
      next.disabled=index===steps.length-1;
      updatePreview();
    };
    previous.addEventListener('click',()=>{stepSelect.selectedIndex--;selectStep();});
    next.addEventListener('click',()=>{stepSelect.selectedIndex++;selectStep();});
    stepSelect.addEventListener('change',selectStep);
    variant.addEventListener('change',updatePreview);
    highlight.addEventListener('change',updatePreview);
    width.addEventListener('input',updateWidth);
    setHighlightedExample($('css-step-full'),task.answerCSS,'css');
    updateWidth();
    selectStep();
  }
  function setLessonView(view: string){
    lessonView=view==='exercise'?'exercise':'theory';
    $('theory-view').hidden=lessonView!=='theory';
    $('exercise-view').hidden=lessonView!=='exercise';
    $('open-theory').classList.toggle('active',lessonView==='theory');
    $('open-exercise').classList.toggle('active',lessonView==='exercise');
    $('open-theory').setAttribute('aria-pressed',String(lessonView==='theory'));
    $('open-exercise').setAttribute('aria-pressed',String(lessonView==='exercise'));
    if(lessonView==='exercise'){
      const task=lessons[current];
      if(task.livePreview&&!state.completed.includes(task.id)){
        state.completed.push(task.id);
        store();
        renderSidebar();
      }
      mountMonacoEditor();
      monacoEditor?.layout();
    }
  }
  $('open-theory').addEventListener('click',()=>setLessonView('theory'));
  $('open-exercise').addEventListener('click',()=>setLessonView('exercise'));
  $('theory-next').addEventListener('click',()=>setLessonView('exercise'));
  const mobileLessonMenu = window.matchMedia('(max-width:840px)');
  const lessonMenuToggle = $('lesson-menu-toggle');
  const lessonSidebar = $('lesson-sidebar');
  const lessonMenuShade = $('lesson-menu-shade');

  function setLessonMenu(open: boolean) {
    lessonSidebar.classList.toggle('open', open);
    lessonSidebar.inert = mobileLessonMenu.matches && !open;
    lessonMenuShade.hidden = !open;
    lessonMenuToggle.setAttribute('aria-expanded', String(open));
  }

  function closeLessonMenu() {
    if (!lessonSidebar.classList.contains('open')) return;
    lessonMenuToggle.focus();
    setLessonMenu(false);
  }

  setLessonMenu(false);
  mobileLessonMenu.addEventListener('change', () => setLessonMenu(false));
  lessonMenuToggle.addEventListener('click', () => setLessonMenu(!lessonSidebar.classList.contains('open')));
  lessonMenuShade.addEventListener('click', closeLessonMenu);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented) closeLessonMenu();
  });

  function renderSidebar(){
    const done=state.completed.filter(id=>lessons.some(lesson=>lesson.id===id)).length;
    updateNavigation({
      progress: 100*done/lessons.length,
      progressLabel: done+'/'+lessons.length+' ukończonych',
      chapters: chapters.map((chapter,index)=>{
        const tasks=lessons.filter(task=>task.chapter===index);
        return {
          ...chapter,
          index,
          active: index===lessons[current].chapter,
          expanded: index===expanded,
          completed: tasks.filter(task=>state.completed.includes(task.id)).length,
          toggle: ()=>{
            expanded=expanded===index?-1:index;
            renderSidebar();
          },
          lessons: tasks.map(task=>({
            id: task.id,
            title: task.title,
            marker: state.completed.includes(task.id)?'✓':lessonPosition(task.id),
            completed: state.completed.includes(task.id),
            selected: task.id===lessons[current].id,
            select: ()=>{
              if(lessonSidebar.classList.contains('open')){
                closeLessonMenu();
                window.scrollTo(0,0);
              }
              selectLesson(task.id);
            }
          }))
        };
      })
    });
  }
  let paletteOptions: { label: string; colors: ReturnType<typeof readPaletteColors> }[] = [];
  function configurePalette(task: Lesson){
    const panel=$('wireframe-palette');
    const hasScheme = task.livePreview && task.starterCSS.includes('prefers-color-scheme');
    $('preview-frame','iframe').style.colorScheme = hasScheme ? 'light dark' : '';
    setupScheme($('exercise-scheme'), !!hasScheme, () => renderPreview());
    $('palette-heading').textContent = hasScheme ? 'Paleta jasnego schematu' : 'Paleta kolorów';
    panel.hidden=!(task.livePreview&&task.starterCSS);
    if(panel.hidden)return;
    const original=readPaletteColors(task.starterCSS);
    const names=Object.keys(original) as (keyof typeof colorRoles)[];
    paletteOptions=[{label:'Paleta z lekcji',colors:original},...wireframePalettes.map(({label,colors})=>({
      label,
      colors:Object.fromEntries(names.map(name=>[name,colors[name]])),
    }))];
    const custom=new Option('Własne kolory','custom');
    custom.disabled=true;
    $('palette-choice','select').replaceChildren(
      ...paletteOptions.map(({label},index)=>new Option(label,String(index))),custom,
    );
    delete $('palette-swatches').dataset.colors;
  }

  function refreshPalette(){
    if($('wireframe-palette').hidden)return;
    const colors=readPaletteColors(cssCode);
    const names=Object.keys(paletteOptions[0].colors) as (keyof typeof colorRoles)[];
    const selected=paletteOptions.findIndex(option=>names.every(name=>option.colors[name]===colors[name]));
    $('palette-choice','select').value=selected===-1?'custom':String(selected);
    const swatches=$('palette-swatches');
    const signature=JSON.stringify(colors);
    if(swatches.dataset.colors===signature)return;
    swatches.dataset.colors=signature;
    for(const name of names)swatches.style.setProperty(name,colors[name]??'');
    swatches.replaceChildren(...names.map(name=>{
      const item=document.createElement('li');
      const swatch=document.createElement('span');
      swatch.className='palette-swatch';
      swatch.style.backgroundColor=`var(${name}, transparent)`;
      swatch.setAttribute('aria-hidden','true');
      const description=document.createElement('span');
      const variable=document.createElement('code');
      variable.textContent=name+(colors[name]?' · '+colors[name]:'');
      description.append(colorRoles[name],variable);
      item.append(swatch,description);
      return item;
    }));
  }

  $('palette-choice','select').addEventListener('change',event=>{
    const option=paletteOptions[Number((event.currentTarget as HTMLSelectElement).value)];
    if(!option)return;
    cssCode=applyPaletteColors(cssCode,option.colors);
    saveDraft();
    switchTab('css');
    renderPreview();
  });

  function selectLesson(id: number){
    if(!Number.isInteger(id)||id<1||id>lessons.length)return;
    current=id-1;state.lastId=id;store();expanded=lessons[current].chapter;
    const task=lessons[current],draft=state.drafts[draftKey()];
    htmlCode=typeof draft?.html==='string'?draft.html:task.starterHTML;
    cssCode=typeof draft?.css==='string'?draft.css:task.starterCSS;
    jsCode=typeof draft?.javascript==='string'?draft.javascript:task.starterJS||'';
    activeTab=defaultTab(task);hintIndex=0;
    const javascript=task.mode==='javascript';
    $('hint-box').hidden=true;$('hint-box').innerHTML='';
    $('crumb-chapter').textContent=chapters[task.chapter].name;
    $('crumb-num').textContent='Lekcja '+lessonPosition(task.id);
    $('lesson-title').textContent=task.title;
    $('lesson-counter').textContent=(task.livePreview?'Lekcja ':'Zadanie ')+lessonPosition(task.id)+' / '+lessons.length;
    $('open-exercise').textContent=task.livePreview?'⌨ 2. Edytor i podgląd':'⌨ 2. Ćwiczenie';
    $('theory-kicker').textContent=task.livePreview?'Technologie 2026':'Najpierw zrozum, potem napisz kod';
    $('theory-next').textContent=task.livePreview?'Otwórz edytor i podgląd →':'Rozumiem — przejdź do zadania →';
    for(const id of ['exercise-intro','exercise-actions','check-shortcut']){
      $(id).hidden=!!task.livePreview;
    }
    $('exercise-workspace').classList.toggle('live-preview',!!task.livePreview);
    $('preview-panel').setAttribute('aria-label',task.livePreview?'Podgląd na żywo':'Podgląd Twojej strony');
    $('preview-heading').textContent=task.livePreview?'◩ Podgląd na żywo':'◩ Podgląd strony';
    $('preview-frame').title=task.livePreview?'Technologie 2026 — '+task.title:'Bezpieczny podgląd wpisanego kodu';
    $('next-btn').textContent=task.livePreview?'Następna lekcja →':'Następne zadanie →';
    $('task-goal').innerHTML=inline(task.goal);
    $('info-text').innerHTML=inline(task.info);
    $('tab-css').hidden=(task.mode==='html'&&!task.livePreview)||javascript;
    $('tab-html').hidden=javascript;
    $('tab-javascript').hidden=!usesJavaScript(task);
    $('emmet-editor-shortcut').hidden=javascript;
    $('exercise-html-example','details').hidden=!javascript;
    $('exercise-html-example','details').open=false;
    if(javascript)renderExerciseHTML(task);
    $('preview-btn').textContent=usesJavaScript(task)?'▷ Uruchom kod':'▷ Tylko podgląd';
    $('editor-context').innerHTML=task.mode==='html'?'W edytorze znajduje się <strong>cały dokument HTML</strong>: <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> i <code>&lt;body&gt;</code>. Tekst z <code>title</code> pojawia się na pasku „Tytuł karty” po odświeżeniu podglądu. Pod paskiem zobaczysz treść z <code>body</code>.':'Zakładka <strong>HTML</strong> zawiera cały dokument, a w zakładce <strong>CSS</strong> wpisujesz style. Aplikacja dodaje te style do <code>head</code> podczas podglądu.';
    if(task.livePreview)$('editor-context').textContent='Zmieniaj HTML i CSS w zakładkach edytora. Podgląd odświeża się podczas pisania, a szkic zapisuje się na tym urządzeniu.';
    if(javascript)$('editor-context').textContent='Edytujesz JavaScript. Kliknij „Uruchom kod”, aby zobaczyć efekt na stronie i wpisy w konsoli.';
    if(task.mode==='full')$('editor-context').textContent='Edytujesz strukturę w HTML, wygląd w CSS i zachowanie formularza w JavaScript. Kliknij „Uruchom kod”, aby wypróbować wszystkie trzy części razem.';
    if(task.id===cssResetLessonId)$('editor-context').textContent='Zakładka CSS to plik style.css. Gotowy plik reset.css oraz style.css podłączasz w nagłówku dokumentu HTML.';
    $('hint-btn','button').textContent='Podpowiedź'+(task.hints.length?' (1/'+task.hints.length+')':'');
    $('hint-btn','button').disabled=!task.hints.length;
    $('solution-btn','button').hidden=task.hasSolution===false;
    $('solution-btn','button').disabled=task.hasSolution===false;
    $('next-btn','button').disabled=lessonPosition(task.id)===lessons.length;
    $('frame-shell').classList.toggle('wide-preview',!!task.widePreview);
    configurePalette(task);
    hideFeedback();switchTab(activeTab,true);renderTheory(task);setLessonView('theory');renderSidebar();renderPreview();
  }
  function updateEditorStatus(){
    const label=activeTab==='javascript'?'JavaScript':activeTab.toUpperCase();
    $('editor-status').textContent=monacoEditor?label:label+' · Twój kod';
  }
  function switchTab(tab: EditorTab,resetHistory=false){
    activeTab=tab;
    for(const language of ['html','css','javascript']){
      const button=$('tab-'+language);
      button.classList.toggle('active',language===tab);
      button.setAttribute('aria-pressed',String(language===tab));
    }
    if(monacoEditor)syncMonacoEditor(tab,resetHistory);
    else{
      $('editor','textarea').value=editorCode(tab);
      $('editor','textarea').scrollTop=0;$('editor','textarea').scrollLeft=0;
      paintCode();
    }
    updateEditorStatus();
    refreshPalette();
    refreshSyntaxStatus();
  }
  function highlightCode(source: string,lang: string){
    if(lang==='javascript'){
      const prism=window.Prism;
      return prism?.highlight && prism.languages?.javascript
        ? prism.highlight(source,prism.languages.javascript,'javascript')+'\n'
        : escapeHTML(source)+'\n';
    }
    const regex=lang==='html'?/<!--[\s\S]*?-->|<\/?[A-Za-z][\w:-]*|\b[\w:-]+(?=\s*=)|"[^"\n]*"|'[^'\n]*'/g:/\/\*[\s\S]*?\*\/|#[\da-fA-F]{3,8}\b|@[a-z-]+\b|\b[a-z-]+(?=\s*:)|[{}:;]/g;
    let result='',last=0,match;
    while((match=regex.exec(source))!==null){
      result+=escapeHTML(source.slice(last,match.index));const token=match[0];
      let kind;
      if(token.startsWith('<!--')||token.startsWith('/*'))kind='comment';
      else if(lang==='html')kind=token.startsWith('<')?'tag':(/^['"]/.test(token)?'string':'attr');
      else kind=token.startsWith('@')?'at':token.startsWith('#')?'string':/^[{}:;]$/.test(token)?'punct':'key';
      result+=`<span class="syntax-${kind}">${escapeHTML(token)}</span>`;
      last=match.index+token.length;
    }
    return result+escapeHTML(source.slice(last))+'\n';
  }
  function paintCode(){
    const source=$('editor','textarea').value;
    $('highlighted').classList.toggle('prism-code',activeTab==='javascript');
    $('highlighted').innerHTML=highlightCode(source,activeTab);
    $('line-nums').textContent=Array.from({length:Math.max(1,source.split('\n').length)},(_v,i)=>i+1).join('\n');
    $('highlighted').scrollTop=$('editor','textarea').scrollTop;$('highlighted').scrollLeft=$('editor','textarea').scrollLeft;
    $('line-nums').scrollTop=$('editor','textarea').scrollTop;
  }
  let livePreviewTimer: ReturnType<typeof setTimeout>;
  function flushEditor(value: string){
    if(activeTab==='html')htmlCode=value;
    else if(activeTab==='css'){
      cssCode=value;
      refreshPalette();
    }
    else jsCode=value;
    saveDraft();
    if(!monacoEditor)paintCode();
    refreshSyntaxStatus();hideFeedback();
    if(lessons[current].livePreview){
      clearTimeout(livePreviewTimer);
      livePreviewTimer=setTimeout(()=>renderPreview(),220);
    }
  }
  function docSource(task=lessons[current]){
    const h=htmlCode;
    // Mark defaults so metadata exercises can grade only the student's tags.
    const meta=`<meta charset="utf-8" data-course-preview><meta data-course-preview name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:; form-action 'none'; base-uri 'none'">`;
    const previewCSS = task.livePreview ? previewScheme(cssCode, $('exercise-scheme')) : cssCode;
    const studentSheet=task.livePreview&&!cssCode?'':`<style id="student-css">${escapeStyle(previewCSS)}</style>`;
    if(task.id===cssResetLessonId){
      const doc=new DOMParser().parseFromString(h,'text/html');
      for(const link of doc.head.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]')){
        const href=link.getAttribute('href');
        if(href==='reset.css'||href==='style.css'){
          if(link.hasAttribute('disabled'))continue;
          link.setAttribute('disabled','');
          const sheet=doc.createElement('style');
          if(href==='style.css')sheet.id='student-css';
          if(link.media)sheet.media=link.media;
          sheet.textContent=href==='reset.css'?lessonResetCSS:escapeStyle(cssCode);
          link.after(sheet);
        }
      }
      return '<!doctype html>'+doc.documentElement.outerHTML.replace(/<head(?:\s[^>]*)?>/i,found=>found+meta);
    }
    const controlHead=meta+studentSheet;
    if(/<!doctype\s+html\b|<html(?:\s|>)/i.test(h)){
      if(/<head(?:\s[^>]*)?>/i.test(h))return h.replace(/<head(?:\s[^>]*)?>/i,found=>found+controlHead);
      return h.replace(/<html(?:\s[^>]*)?>/i,found=>found+'<head>'+controlHead+'</head>');
    }
    return '<!DOCTYPE html><html lang="pl"><head>'+controlHead+'</head><body>'+h+'</body></html>';
  }
  function escapeStyle(css: string){return css.replace(/<\/style/gi,'<\\/style');}
  function hydrateAssets(doc: Document){
    // Jedyny przykładowy obraz do ćwiczeń jest zaszyty w pliku: bez połączenia z internetem.
    doc.querySelectorAll<HTMLImageElement>('img[src="krajobraz.svg"]').forEach(img=>{
      img.dataset.courseOriginalSrc='krajobraz.svg';
      img.src=assetURL;
    });
    doc.addEventListener('click',e=>{if(e.target instanceof Element && e.target.closest('a'))e.preventDefault();},true);
  }

  function loadLayoutChecks(source: string,widths: number[]){
    const frames=widths.map(width=>{
      const frame=document.createElement('iframe');
      frame.setAttribute('sandbox','allow-same-origin');
      frame.setAttribute('aria-hidden','true');
      frame.tabIndex=-1;
      frame.style.cssText='position:fixed;left:0;top:0;visibility:hidden;border:0;height:800px;width:'+width+'px';
      const loaded=new Promise<[number, Document | null]>(resolve=>{
        const timeout=setTimeout(()=>resolve([width,null]),2000);
        frame.addEventListener('load',()=>{
          clearTimeout(timeout);
          resolve([width,frame.contentDocument]);
        },{once:true});
        frame.srcdoc=source;
        document.body.append(frame);
      });
      return {frame,loaded};
    });
    return {
      ready:Promise.all(frames.map(({loaded})=>loaded)).then(Object.fromEntries),
      remove:()=>frames.forEach(({frame})=>frame.remove())
    };
  }
  function updatePreviewTitle(title: string){
    const display=$('preview-title');
    display.textContent=title;
    display.title=title;
  }

  // Ta funkcja działa wyłącznie w ramce z sandbox="allow-scripts".
  function startJavaScriptPreview(serial: number,code: string,options: PreviewOptions){
    const send=(type: string,data: unknown)=>parent.postMessage({course:'html-academy-js',serial,type,data},'*');
    const consoleLines: string[]=[];
    const logs: string[]=[];
    const errors: string[]=[];
    const describe=(value: unknown)=>{
      if(value instanceof Element)return '<'+value.tagName.toLowerCase()+'>';
      if(typeof value!=='object'||value===null)return String(value);
      try{return JSON.stringify(value);}catch{return String(value);}
    };
    const display=(line: string)=>{
      consoleLines.push(line.slice(0,600));
      if(consoleLines.length>60)consoleLines.shift();
      send('console',consoleLines);
    };
    console.log=(...values)=>{
      const line=values.map(describe).join(' ');
      if(logs.length<120)logs.push(line.slice(0,600));
      display(line);
    };
    const reportError=(message: string)=>{
      if(errors.length<10)errors.push(message);
      display('Błąd: '+message);
    };
    window.addEventListener('error',event=>reportError(event.message||'Nie udało się uruchomić kodu.'));
    window.addEventListener('unhandledrejection',event=>reportError(String(event.reason)));
    const field=document.querySelector<HTMLInputElement>('#imie');
    const button=document.getElementById('pokaz');
    const result=document.getElementById('wynik');
    const form=document.querySelector<HTMLFormElement>('#zapisy');
    const output=()=>result?.textContent.trim()||'';
    let namedClickHandler=false;
    if(options.checkNamedHandler&&button){
      const addListener=button.addEventListener;
      button.addEventListener=function(type: string,handler: EventListenerOrEventListenerObject,...args: [options?: boolean | AddEventListenerOptions]){
        if(type==='click'&&typeof handler==='function'&&handler.name==='pokazKomunikat')namedClickHandler=true;
        return addListener.call(this,type,handler,...args);
      };
    }
    const script=document.createElement('script');
    script.nonce=document.currentScript.nonce;
    script.textContent=code;
    document.body.append(script);

    let localGroupName=false;
    if(options.checkScope){
      const probe=document.createElement('script');
      probe.nonce=script.nonce;
      probe.textContent='document.currentScript.dataset.bindingType = typeof nazwaGrupy;';
      document.body.append(probe);
      localGroupName=probe.dataset.bindingType==='undefined' && /(?:^|\n)\s*(?:const|let)\s+nazwaGrupy\s*=/.test(code);
      probe.remove();
    }
    const start={output:output(),logs:logs.slice()};
    const runs=options.samples.map(sample=>{
      if(typeof sample==='object'){
        const {fields}=sample;
        if(!form)return {fields,submitted:false,prevented:false,output:output()};
        for(const [name,value] of Object.entries(fields)){
          const input=form.elements.namedItem(name);
          if(input && 'value' in input)input.value=value;
        }
        let submitEvent: Event;
        const recordSubmit=(event: Event)=>{if(event.target===form)submitEvent=event;};
        // Capture the event, then read its state after all student listeners have run.
        window.addEventListener('submit',recordSubmit,true);
        const submitter=form.querySelector('button[type="submit"], button:not([type]), input[type="submit"]');
        HTMLFormElement.prototype.requestSubmit.call(form,submitter||undefined);
        window.removeEventListener('submit',recordSubmit,true);
        return {fields,submitted:!!submitEvent,prevented:!!submitEvent?.defaultPrevented,output:output()};
      }
      const previousLogs=logs.length;
      if(field)field.value=sample;
      button?.click();
      return {name:sample,output:output(),logs:logs.slice(previousLogs)};
    });
    const functionResults=options.testFunction?.args.map(argument=>{
      const fn: unknown=Reflect.get(window,options.testFunction.name);
      try{return {argument,value:typeof fn==='function'?fn(argument):null};}
      catch(error){reportError(error.message);return {argument,value:null};}
    });
    send('result',{start,runs,errors,functionResults,namedClickHandler,localGroupName});
  }

  let jsPreviewRun: { serial: number; finish: (data: JavaScriptPreview | null) => void };
  window.addEventListener('message',event=>{
    if(event.source!==$('javascript-preview-frame','iframe').contentWindow||event.origin!=='null')return;
    const message=event.data;
    if(!jsPreviewRun||message?.course!=='html-academy-js'||message.serial!==jsPreviewRun.serial)return;
    if(message.type==='console'&&Array.isArray(message.data)){
      $('javascript-output').textContent=message.data.filter((line: unknown)=>typeof line==='string').slice(-60).join('\n');
    }
    if(message.type==='result'){
      const data=message.data;
      if(Array.isArray(data?.errors)&&Array.isArray(data?.runs)&&Array.isArray(data?.start?.logs)){
        jsPreviewRun.finish(data);
        const output=$('javascript-output');
        if(!output.textContent)output.textContent='Tu pojawią się wpisy z console.log.';
      }
    }
  });

  function renderJavaScriptPreview(task: Lesson,test: boolean){
    jsPreviewRun?.finish(null);
    const serial=++previewSerial;
    const iframe=$('javascript-preview-frame','iframe');
    // The form lessons need native submit events. Their CSP still blocks the form action.
    iframe.setAttribute('sandbox',task.id===submitLessonId||task.mode==='full'?'allow-scripts allow-forms':'allow-scripts');
    const nonce=crypto.getRandomValues(new Uint32Array(4)).join('-');
    const options={
      samples:test?(task.samples??[]):[],
      testFunction:test?task.testFunction:undefined,
      checkNamedHandler:test&&task.id===eventFunctionLessonId,
      checkScope:test&&task.id===scopeLessonId
    };
    const args=JSON.stringify([serial,jsCode,options]).replace(/</g,'\\u003c');
    const launch=`(${startJavaScriptPreview.toString()})(...${args});`;
    const project=task.mode==='full'?new DOMParser().parseFromString(htmlCode,'text/html'):null;
    updatePreviewTitle(project?.title||'Ćwiczenie JavaScript');
    $('javascript-output').textContent='';
    return new Promise<JavaScriptPreview | null>(resolve=>{
      const timeout=setTimeout(()=>{
        $('javascript-output').textContent='Nie udało się uruchomić podglądu.';
        resolve(null);
      },4000);
      jsPreviewRun={serial,finish(data){clearTimeout(timeout);resolve(data);}};
      iframe.srcdoc=`<!doctype html><html lang="pl"><head><meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">
      <style>${project?escapeStyle(cssCode):`
        body {margin:0;padding:18px;color:#283950;background:#fff;font:15px/1.5 system-ui,sans-serif}
        h1 {margin:0 0 12px;font-size:23px}
        form {display:flex;flex-wrap:wrap;align-items:center;gap:8px}
        input,button {min-width:0;max-width:100%;box-sizing:border-box;font:inherit;padding:7px 10px;border:1px solid #c6d0e2;border-radius:7px}
        input {width:160px}
        button {background:#4149a4;color:white;cursor:pointer}
        #wynik {font-weight:700}
      `}</style></head><body>${project?project.body.innerHTML:task.jsMarkup}<script nonce="${nonce}">${launch}<\/script></body></html>`;
    });
  }

  function renderPreview(test=false){
    clearTimeout(livePreviewTimer);
    const task=lessons[current];
    const javascript=usesJavaScript(task);
    const jsFrame=$('javascript-preview-frame','iframe');
    $('preview-panel').classList.toggle('javascript-lesson',javascript);
    jsFrame.hidden=!javascript;
    $('preview-frame','iframe').hidden=javascript;
    $('javascript-console').hidden=!javascript;
    $('preview-mode').textContent=javascript?'JavaScript aktywny':'JavaScript wyłączony';
    if(javascript)return renderJavaScriptPreview(task,test);
    if(jsPreviewRun){
      jsPreviewRun.finish(null);
      jsPreviewRun=null;
      jsFrame.removeAttribute('srcdoc');
    }
    const iframe=$('preview-frame','iframe');const serial=++previewSerial;
    return new Promise<Document | null>(resolve=>{
      const onLoad=()=>{
        if(serial!==previewSerial){resolve(null);return;}
        try{
          const doc=iframe.contentDocument;
          const title=doc?.title.trim()||'Brak tytułu';
          updatePreviewTitle(title);
          if(doc){
            hydrateAssets(doc);
            if(task.livePreview){
              // Podglądy zawierają tylko jedną stronę. Zachowaj nawigację po jej sekcjach.
              doc.addEventListener('click',event=>{
                const link=(event.target as Element).closest('a[href]');
                if(link&&!link.getAttribute('href').startsWith('#'))event.preventDefault();
              });
            }
          }
          resolve(doc);
        }catch(err){resolve(null);}
      };
      iframe.addEventListener('load',onLoad,{once:true});
      iframe.srcdoc=docSource();
    });
  }
  // Walidacja edukacyjna: standardowy parser HTML naprawia błędy po cichu,
  // dlatego przed oceną analizujemy oryginalny tekst ucznia.
  const VOID_HTML_TAGS=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
  const VALUE_ATTRIBUTES=new Set('href src alt class id lang type name for title placeholder width height charset content rel action method value rows cols target'.split(' '));
  const MAX_SYNTAX_ERRORS=18;
  function sourceLine(source: string,offset: number){return 1+source.slice(0,Math.max(0,offset)).split('\n').length-1;}
  function syntaxError(errors: Diagnostic[],source: string,offset: number,message: string,lang: string){
    if(errors.length>=MAX_SYNTAX_ERRORS)return;
    errors.push({lang,line:sourceLine(source,offset),offset,message});
  }
  function htmlTagEnd(code: string,start: number){
    let quote=null;
    for(let j=start+1;j<code.length;j++){
      const char=code[j];
      if(quote){if(char===quote)quote=null;}
      else if(char==='"'||char==="'")quote=char;
      else if(char==='>')return j;
    }
    return -1;
  }
  function validateAttributes(tag: string,attributes: string,source: string,base: number,errors: Diagnostic[]){
    let i=0;const seen=new Set();
    while(i<attributes.length){
      while(/\s/.test(attributes[i]||'')&&i<attributes.length)i++;
      if(i>=attributes.length)break;
      if(attributes[i]==='/'){i++;continue;}
      const start=i;
      const match=/^[^\s=/>"']+/.exec(attributes.slice(i));
      if(!match){syntaxError(errors,source,base+i,'Niepoprawna składnia atrybutu w <'+tag+'>. Oczekiwano nazwy, np. href="adres".','HTML');break;}
      const name=match[0].toLowerCase();i+=match[0].length;
      if(seen.has(name))syntaxError(errors,source,base+start,'Atrybut '+name+' występuje dwa razy w jednym tagu.','HTML');
      seen.add(name);
      while(/\s/.test(attributes[i]||'')&&i<attributes.length)i++;
      if(attributes[i]!=='='){
        if(VALUE_ATTRIBUTES.has(name))syntaxError(errors,source,base+start,'Atrybut '+name+' wymaga wartości: '+name+'="wartość". Brakuje znaku =.','HTML');
        continue;
      }
      i++;
      while(/\s/.test(attributes[i]||'')&&i<attributes.length)i++;
      if(i>=attributes.length){syntaxError(errors,source,base+start,'Po '+name+'= trzeba podać wartość, np. '+name+'="tekst".','HTML');break;}
      if(attributes[i]==='"'||attributes[i]==="'"){
        const mark=attributes[i++],at=i;
        while(i<attributes.length&&attributes[i]!==mark)i++;
        if(i===attributes.length){syntaxError(errors,source,base+at,'Brakuje zamykającego cudzysłowu wartości atrybutu '+name+'.','HTML');break;}
        i++;
      } else {
        const value=/^[^\s"'`=<>]+/.exec(attributes.slice(i));
        if(!value){syntaxError(errors,source,base+i,'Nieprawidłowa wartość atrybutu '+name+'. Zastosuj zapis '+name+'="wartość".','HTML');break;}
        i+=value[0].length;
        // Bez cudzysłowów HTML też jest legalny; nie zgłaszamy go jako błędu.
      }
    }
  }
  function validateHTMLSyntax(source: string){
    const errors: Diagnostic[]=[], stack: { name: string; pos: number }[]=[];
    let i=0;
    while(i<source.length&&errors.length<MAX_SYNTAX_ERRORS){
      const pos=source.indexOf('<',i);
      if(pos<0)break;
      if(source.startsWith('<!--',pos)){
        const end=source.indexOf('-->',pos+4);
        if(end<0){syntaxError(errors,source,pos,'Komentarz HTML nie ma zakończenia -->.','HTML');break;}
        i=end+3;continue;
      }
      const end=htmlTagEnd(source,pos);
      if(end<0){syntaxError(errors,source,pos,'Niedokończony znacznik: brakuje znaku > lub zamknięcia cudzysłowu.','HTML');break;}
      const full=source.slice(pos,end+1);
      i=end+1;
      if(/^<!doctype\s+html\s*>$/i.test(full)||/^<![^>]*>$/.test(full)||/^<\?[^>]*\?>$/.test(full))continue;
      if(!/^<\/?[a-z][\w:-]*/i.test(full)){
        // Zwykły znak < w tekście jest dozwolony; wykrywamy tylko wyraźnie błędne tagi.
        if(/^<\s*\//.test(full))syntaxError(errors,source,pos,'Niepoprawny znacznik zamykający. Użyj np. </p>.','HTML');
        continue;
      }
      if(/^<\//.test(full)){
        const m=/^<\/([a-z][\w:-]*)\s*>$/i.exec(full);
        if(!m){syntaxError(errors,source,pos,'Niepoprawny znacznik zamykający. Przykład: </title>.','HTML');continue;}
        const name=m[1].toLowerCase();
        if(VOID_HTML_TAGS.has(name)){syntaxError(errors,source,pos,'<'+name+'> nie wymaga znacznika zamykającego.','HTML');continue;}
        if(!stack.length){syntaxError(errors,source,pos,'Nieoczekiwane </'+name+'> — nie ma odpowiadającego otwarcia.','HTML');continue;}
        const top=stack[stack.length-1];
        if(top.name===name){stack.pop();continue;}
        const matching=stack.findLastIndex(s=>s.name===name);
        if(matching>=0){
          syntaxError(errors,source,pos,'Przed </'+name+'> trzeba zamknąć <'+top.name+'> jako </'+top.name+'>.','HTML');
          stack.splice(matching);
        } else syntaxError(errors,source,pos,'Nieoczekiwane </'+name+'> — ostatni otwarty tag to <'+top.name+'>.','HTML');
        continue;
      }
      const m=/^<([a-z][\w:-]*)([\s\S]*?)>$/i.exec(full);
      if(!m)continue;
      const name=m[1].toLowerCase(), hasSlash=/\/\s*>$/.test(full);
      const attributes=m[2].replace(/\/\s*$/,'');
      validateAttributes(name,attributes,source,pos+1+m[1].length,errors);
      if(VOID_HTML_TAGS.has(name))continue;
      if(hasSlash){syntaxError(errors,source,pos,'Element <'+name+'> powinien mieć osobne zamknięcie </'+name+'>.','HTML');continue;}
      if(stack.some(s=>s.name===name)&&['html','head','body','title','main','form'].includes(name)){
        syntaxError(errors,source,pos,'Zagnieżdżony drugi <'+name+'>. Czy zamiast niego powinno być </'+name+'>?','HTML');
      }
      // Tekst w style jest CSS-em, nie HTML-em; analizujemy go osobno.
      if(name==='style'){
        const close=source.toLowerCase().indexOf('</style>',i);
        if(close>=0){
          const css=source.slice(i,close);
          for(const e of validateCSSSyntax(css))syntaxError(errors,source,i+e.offset,'W <style>: '+e.message,'CSS');
          i=close+'</style>'.length;continue;
        }
      }
      stack.push({name,pos});
    }
    for(let j=stack.length-1;j>=0&&errors.length<MAX_SYNTAX_ERRORS;j--){
      const s=stack[j];syntaxError(errors,source,s.pos,'Brakuje zamknięcia <'+s.name+'>. Dodaj </'+s.name+'>.','HTML');
    }
    return errors;
  }
  function cssClean(source: string){
    // Zachowujemy długość i znaki nowej linii, aby zgłaszać poprawne numery.
    let result='',i=0,quote=null;
    while(i<source.length){
      if(quote){
        result+=source[i];if(source[i]==='\\'&&i+1<source.length){result+=source[++i];}
        else if(source[i]===quote)quote=null;
        i++;continue;
      }
      if(source[i]==='"'||source[i]==="'"){quote=source[i];result+=source[i++];continue;}
      if(source.slice(i,i+2)==='/*'){
        const end=source.indexOf('*/',i+2);
        if(end<0){result+=source.slice(i);break;}
        for(let j=i;j<end+2;j++)result+=source[j]==='\n'?'\n':' ';
        i=end+2;continue;
      }
      result+=source[i++];
    }
    return result;
  }
  function cssTopSplit(text: string,delimiter: string){
    const items=[];let start=0,quote=null,parens=0,brackets=0;
    for(let i=0;i<text.length;i++){
      const ch=text[i];
      if(quote){if(ch==='\\')i++;else if(ch===quote)quote=null;continue;}
      if(ch==='"'||ch==="'"){quote=ch;continue;}
      if(ch==='(')parens++;
      else if(ch===')')parens=Math.max(0,parens-1);
      else if(ch==='[')brackets++;
      else if(ch===']')brackets=Math.max(0,brackets-1);
      else if(ch===delimiter&&!parens&&!brackets){items.push({text:text.slice(start,i),offset:start});start=i+1;}
    }
    items.push({text:text.slice(start),offset:start});return items;
  }
  function validateCSSSyntax(source: string){
    const errors: Diagnostic[]=[],clean=cssClean(source);
    if(/\/\*/.test(clean)){
      const start=clean.indexOf('/*');
      syntaxError(errors,source,start,'Komentarz CSS nie jest zamknięty przez */.','CSS');
      return errors;
    }
    function checkDeclarations(content: string,base: number){
      for(const part of cssTopSplit(content,';')){
        const raw=part.text.trim();if(!raw)continue;
        const offset=base+part.offset+part.text.search(/\S/);
        const colonParts=cssTopSplit(raw,':');
        if(colonParts.length===1){
          syntaxError(errors,source,offset,/,\s*$/.test(raw)?'Przecinek nie kończy deklaracji CSS. Zamiast niego użyj średnika `;` (np. `color: red;`).':'Brakuje dwukropka `:` między właściwością a wartością. Przykład: color: red;','CSS');continue;
        }
        if(colonParts.length>2){
          syntaxError(errors,source,offset,'Deklaracje CSS są połączone niepoprawnie. Oddziel je średnikiem `;` (nie przecinkiem).','CSS');continue;
        }
        const property=colonParts[0].text.trim(),value=colonParts[1].text.trim();
        if(!/^--[a-z\w-]+$|^-?[a-z][a-z\w-]*$/i.test(property)){
          syntaxError(errors,source,offset,'Niepoprawna nazwa właściwości CSS. Zapisz np. `color: red;`.','CSS');continue;
        }
        if(!value){syntaxError(errors,source,offset,'Po `'+property+':` brakuje wartości.','CSS');continue;}
        const allowsCommas=/^(font-family|box-shadow|text-shadow|animation|animation-name|background|background-image|transition|filter|transform|grid-template-areas)$/i.test(property);
        if(!allowsCommas&&/[,،]\s*$/.test(value)){
          syntaxError(errors,source,offset,'W deklaracji `'+property+'` jest przecinek na końcu. Zakończ ją średnikiem `;`.','CSS');
        }
        // Wartości sklejone bez średnika, np. "color: red background: blue".
        if(/\s+[a-z-]+\s*:/i.test(value)&&!/(?:url\(|https?:\/\/)/i.test(value))
          syntaxError(errors,source,offset,'Wygląda na brak średnika `;` między dwiema deklaracjami.','CSS');
      }
    }
    function parseRules(text: string,base: number,inStyle=false){
      let i=0;
      while(i<text.length&&errors.length<MAX_SYNTAX_ERRORS){
        while(i<text.length&&/\s/.test(text[i]))i++;
        if(i>=text.length)break;
        const ruleStart=i;let quote=null,parens=0,brackets=0;
        for(;i<text.length;i++){
          const ch=text[i];
          if(quote){if(ch==='\\')i++;else if(ch===quote)quote=null;continue;}
          if(ch==='\\'){i++;continue;}
          if(ch==='"'||ch==="'"){quote=ch;continue;}
          if(ch==='(')parens++;
          else if(ch===')')parens=Math.max(0,parens-1);
          else if(ch==='[')brackets++;
          else if(ch===']')brackets=Math.max(0,brackets-1);
          else if(!parens&&!brackets&&(ch==='{'||ch==='}'||ch===';'))break;
        }
        // Reguła stylu może zawierać zarówno deklaracje, jak i zagnieżdżone selektory.
        if(inStyle&&(i>=text.length||text[i]===';')){
          checkDeclarations(text.slice(ruleStart,i),base+ruleStart);
          i++;continue;
        }
        if(i>=text.length){
          syntaxError(errors,source,base+ruleStart,'Brakuje `{` i bloku deklaracji CSS. Przykład: h1 { color: blue; }.','CSS');break;
        }
        if(text[i]!== '{'){
          syntaxError(errors,source,base+i,'Reguła CSS potrzebuje `{` przed deklaracjami oraz `}` na końcu.','CSS');i++;continue;
        }
        const selector=text.slice(ruleStart,i).trim();
        if(!selector)syntaxError(errors,source,base+ruleStart,'Przed `{` brakuje selektora, np. `h1`.','CSS');
        const innerStart=++i;let depth=1;quote=null;parens=0; brackets=0;
        for(;i<text.length;i++){
          const ch=text[i];
          if(quote){if(ch==='\\')i++;else if(ch===quote)quote=null;continue;}
          if(ch==='\\'){i++;continue;}
          if(ch==='"'||ch==="'"){quote=ch;continue;}
          if(ch==='(')parens++;
          else if(ch===')')parens=Math.max(0,parens-1);
          else if(ch==='[')brackets++;
          else if(ch===']')brackets=Math.max(0,brackets-1);
          else if(!parens&&!brackets&&ch==='{')depth++;
          else if(!parens&&!brackets&&ch==='}'){
            depth--;if(!depth)break;
          }
        }
        if(depth){syntaxError(errors,source,base+ruleStart,'Nie zamknięto bloku CSS. Dodaj `}`.','CSS');break;}
        const inner=text.slice(innerStart,i);
        const groupingRule=/^@(?:media|supports|container|layer|scope)\b/i.test(selector);
        const keyframes=/^@(?:-webkit-)?keyframes\b/i.test(selector);
        parseRules(inner,base+innerStart,!keyframes&&(!groupingRule||inStyle));
        i++;
      }
    }
    if(clean.trim())parseRules(clean,0);
    return errors;
  }
  function checkAllSyntax(){
    if(lessons[current].mode==='javascript')return [];
    const html=validateHTMLSyntax(htmlCode).map(e=>({...e,editor:'html' as const}));
    const css=cssCode.trim()?validateCSSSyntax(cssCode).map(e=>({...e,editor:'css' as const})):[];
    return [...html,...css].slice(0,MAX_SYNTAX_ERRORS);
  }
  function showSyntaxErrors(errors: Diagnostic[]){
    const items=errors.map(e=>({label:e.lang+' · linia '+e.line+': '+e.message,passed:false,diagnostic:e}));
    setFeedback('failure','Znaleziono '+errors.length+' '+(errors.length===1?'błąd składni':errors.length%10>=2&&errors.length%10<=4&&(errors.length%100<12||errors.length%100>14)?'błędy składni':'błędów składni')+'.',items,'Najpierw popraw składnię. Przeglądarka potrafi po cichu naprawiać błędny HTML, więc sam podgląd nie wystarczy do sprawdzenia kodu. Kliknij błąd, aby przejść do właściwej linii.');
  }
  function goToSyntaxError(error: Diagnostic){
    const tab=error.editor||'html';
    if(tab!==activeTab)switchTab(tab);
    if(monacoEditor){
      selectMonacoOffsets(error.offset,error.offset+1);
      monacoEditor.focus();
      return;
    }
    const editor=$('editor','textarea');editor.focus();
    const pos=error.offset;
    editor.setSelectionRange(Math.min(pos,editor.value.length),Math.min(pos+1,editor.value.length));
    const lines=editor.value.slice(0,pos).split('\n').length;
    editor.scrollTop=Math.max(0,(lines-4)*23);
    paintCode();
  }
  function refreshSyntaxStatus(){
    const errors=checkAllSyntax();
    const status=$('syntax-status');
    if(lessons[current].mode==='javascript'){
      status.textContent='Błędy pojawią się w konsoli';
      status.className='syntax-status';
    }else{
      status.textContent=errors.length?('⚠ '+errors.length+' '+(errors.length===1?'błąd składni':'błędów składni')):'✓ Składnia bez wykrytych błędów';
      status.className='syntax-status '+(errors.length?'invalid':'valid');
    }
    if(monacoEditor)updateSyntaxMarkers(errors);
  }

  function updateSyntaxMarkers(errors: Diagnostic[]){
    for(const [tab,model] of Object.entries(monacoModels)){
      const markers=errors.filter(error=>error.editor===tab).map(error=>{
        const start=model.getPositionAt(error.offset);
        const end=model.getPositionAt(error.offset+1);
        return {
          startLineNumber:start.lineNumber,startColumn:start.column,
          endLineNumber:end.lineNumber,endColumn:end.column,
          message:error.message,severity:monacoApi.MarkerSeverity.Error,source:error.lang
        };
      });
      monacoApi.editor.setModelMarkers(model,'html-academy',markers);
    }
  }

  function hideFeedback(){const p=$('feedback');p.className='panel feedback';p.querySelector('#feedback-title').textContent='';p.querySelector('#feedback-body').replaceChildren();}
  function setFeedback(type: string,title: string,results: FeedbackResult[]=null,note=''){
    const panel=$('feedback');panel.className='panel feedback visible '+type;
    $('feedback-title').textContent=(type==='success'?'✓ ':type==='failure'?'◉ ':'ℹ ')+title;
    const body=$('feedback-body');body.replaceChildren();
    if(note){const p=document.createElement('div');p.style.cssText='font-size:12px;line-height:1.7;color:#5d6c7e';p.textContent=note;body.append(p);}
    if(results?.length){
      const checks=document.createElement('div');checks.className='checks';
      for(const item of results){const line=document.createElement('div');line.className='check';const b=document.createElement('span');b.className=item.passed?'pass':'fail';b.textContent=item.passed?'✓':'✕';const t=document.createElement(item.diagnostic?'button':'span');t.textContent=item.label;if(item.diagnostic && t instanceof HTMLButtonElement){t.className='check-button-diagnostic';t.type='button';t.addEventListener('click',()=>goToSyntaxError(item.diagnostic));}line.append(b,t);checks.append(line);}body.append(checks);
    }
  }
  let running=false;
  async function verify(){
    const task=lessons[current];
    if(running||task.livePreview)return;
    running=true;$('check-btn','button').disabled=true;
    const javascript=usesJavaScript(task);
    const checkedCode=jsCode,checkedHTML=htmlCode,checkedCSS=cssCode;
    let results;
    let layoutChecks;
    try{
      const syntaxProblems=checkAllSyntax();
      if(syntaxProblems.length){showSyntaxErrors(syntaxProblems);return;}
      if(task.checkWidths?.length)layoutChecks=loadLayoutChecks(docSource(task),task.checkWidths);
      const [preview,views]=await Promise.all([renderPreview(javascript),layoutChecks?.ready||({} as LayoutViews)]);
      if(task!==lessons[current]||checkedCode!==jsCode||checkedHTML!==htmlCode||checkedCSS!==cssCode)return;
      if(!preview){
        setFeedback('failure','Nie udało się odczytać podglądu.',null,'Sprawdź, czy kod nie powoduje przejścia na inną stronę.');
        return;
      }
      const scriptPreview='errors' in preview ? preview : null;
      if(task.mode==='javascript'&&scriptPreview?.errors.length){
        setFeedback('failure','JavaScript zgłosił błąd.',null,scriptPreview.errors[0]);
        return;
      }
      if(Object.values(views).some(view=>!view)){
        setFeedback('failure','Nie udało się sprawdzić układu przy zadanej szerokości.',null,'Spróbuj ponownie.');
        return;
      }
      const evaluate=<Input>(check: Check<Input>,input: Input)=>{
        try{return {label:check.label,passed:!!check.run(input,views as LayoutViews)};}
        catch{return {label:check.label,passed:false};}
      };
      if(task.mode==='javascript'){
        results=task.checks.map(check=>evaluate(check,scriptPreview));
      }else{
        const doc=task.mode==='full'?views[task.checkWidths[0]]:preview as Document;
        results=task.checks.map(check=>evaluate(check,doc));
      }
      if(task.scriptChecks && scriptPreview){
        if(scriptPreview.errors.length)results.push({label:'JavaScript: '+scriptPreview.errors[0],passed:false});
        results.push(...task.scriptChecks.map(check=>evaluate(check,scriptPreview)));
      }
    }finally{
      layoutChecks?.remove();
      running=false;$('check-btn','button').disabled=false;
    }
    const count=results.filter(r=>r.passed).length;
    if(count===results.length){
      if(!state.completed.includes(task.id))state.completed.push(task.id);
      store();renderSidebar();
      const note=task.mode==='full'?'Ukończono projekt HTML, CSS i JavaScript!':
        task.mode==='both'&&task.id!==cssResetLessonId?'Ukończono projekt HTML i CSS! Możesz wracać do dowolnego zadania i dalej eksperymentować.':
        lessonPosition(task.id)===lessons.length?'Ukończono ostatnią lekcję! Możesz wracać do dowolnego zadania i dalej eksperymentować.':
          'Możesz przejść do kolejnego zadania albo zmodyfikować rozwiązanie.';
      setFeedback('success','Brawo! Wszystkie warunki spełnione ('+count+'/'+results.length+').',results,note);
    }else{
      setFeedback('failure','Jeszcze nie wszystko — '+count+' z '+results.length+' warunków.',results,'Popraw elementy oznaczone krzyżykiem. Możesz skorzystać z podpowiedzi, a potem ponownie sprawdzić kod.');
    }
  }
  function notify(msg: string){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000);}
  $('editor','textarea').addEventListener('input',()=>flushEditor($('editor','textarea').value));
  $('editor','textarea').addEventListener('scroll',paintCode);
  $('editor','textarea').addEventListener('keydown',e=>{
    if(e.key==='Tab'){
      e.preventDefault();
      runFallbackTab(e.currentTarget as HTMLTextAreaElement,!e.shiftKey&&!e.ctrlKey&&!e.altKey&&!e.metaKey);
    } else if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){
      e.preventDefault();verify();
    }
  });
  $('tab-html').addEventListener('click',()=>switchTab('html'));
  $('tab-css').addEventListener('click',()=>switchTab('css'));
  $('tab-javascript').addEventListener('click',()=>switchTab('javascript'));
  $('check-btn','button').addEventListener('click',verify);
  $('preview-btn').addEventListener('click',async()=>{
    const task=lessons[current];
    const result=await renderPreview();
    if(task!==lessons[current])return;
    if(!result)notify('Nie można załadować podglądu.');
    else if('errors' in result)notify(result.errors.length?'Sprawdź błąd w konsoli.':'Kod uruchomiony. Możesz wypróbować podgląd.');
    else notify(checkAllSyntax().length?'Podgląd odświeżony, ale kod ma błędy składni.':'Podgląd odświeżony. Teraz możesz sprawdzić odpowiedź.');
  });
  $('desktop-btn').addEventListener('click',()=>setViewport('desktop'));
  $('phone-btn').addEventListener('click',()=>setViewport('phone'));
  function setViewport(mode: string){$('frame-shell').classList.toggle('phone',mode==='phone');$('desktop-btn').classList.toggle('active',mode==='desktop');$('phone-btn').classList.toggle('active',mode==='phone');$('desktop-btn').setAttribute('aria-pressed',String(mode==='desktop'));$('phone-btn').setAttribute('aria-pressed',String(mode==='phone'));}
  $('hint-btn','button').addEventListener('click',()=>{
    const task=lessons[current];if(!task.hints.length)return;
    hintIndex=Math.min(task.hints.length,hintIndex+1);
    $('hint-box').hidden=false;
    $('hint-box').innerHTML='<strong>Podpowiedź '+hintIndex+'/'+task.hints.length+':</strong> '+inline(task.hints[hintIndex-1]);
    $('hint-btn','button').textContent=hintIndex<task.hints.length?'Kolejna podpowiedź ('+(hintIndex+1)+'/'+task.hints.length+')':'Wszystkie podpowiedzi';
    $('hint-btn','button').disabled=hintIndex===task.hints.length;
  });
  $('solution-btn').addEventListener('click',()=>{
    const task=lessons[current];
    if(task.hasSolution===false)return;
    htmlCode=task.answerHTML;cssCode=task.answerCSS;jsCode=task.answerJS||'';saveDraft();
    switchTab(defaultTab(task));
    renderPreview();
    setFeedback('note','Wstawiono przykładowe rozwiązanie.',null,'Prześledź kod w edytorze, a następnie kliknij „Sprawdź odpowiedź”, aby zobaczyć, jakie warunki sprawdza aplikacja.');
  });
  $('reset-code').addEventListener('click',()=>{
    const task=lessons[current];htmlCode=task.starterHTML;cssCode=task.starterCSS;jsCode=task.starterJS||'';saveDraft();switchTab(defaultTab(task));renderPreview();hideFeedback();notify(task.livePreview?'Przywrócono kod początkowy etapu.':'Przywrócono kod startowy tego zadania.');
  });
  $('next-btn','button').addEventListener('click',()=>selectLesson(courseOrder[lessonPosition(lessons[current].id)]));
  $('reset-progress').addEventListener('click',()=>{
    if(!confirm('Usunąć wszystkie zaliczenia i zapisane kody ćwiczeń? Tej operacji nie można cofnąć.'))return;
    state={completed:[],drafts:{},lastId:1};store();selectLesson(1);notify('Postępy zostały wyczyszczone.');
  });
  const emmetLessonLinks=new Map([['emmet-html',emmetHTMLLessonId],['emmet-css',emmetCSSLessonId]]);
  for(const link of $('emmet-links').querySelectorAll('a')){
    link.addEventListener('click',event=>{
      if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      const slug=new URL(link.href).searchParams.get('lekcja');
      selectLesson(emmetLessonLinks.get(slug));
      $('theory-heading').focus();
    });
  }
  const linkedLesson=emmetLessonLinks.get(new URLSearchParams(location.search).get('lekcja'));
  selectLesson(linkedLesson??current+1);
  loadMonaco();
  loadPrism();
  loadFullEmmet();
}
