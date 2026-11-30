import type { Lesson } from './course';
export const esc = (text: unknown) => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));

const PRYMO_INDEX='https://prymo.pl/informatyka/algorytmy/';
const PRYMO_LESSONS: Record<string, string>={"035": "Sprawdzanie anagramu", "036": "Sprawdzanie palindromu", "037": "Szyfr Cezara", "068": "Znajdowanie minimum i maksimum", "070": "Dzielniki liczby", "073": "Suma cyfr liczby", "074": "NWD – algorytm Euklidesa", "075": "NWW – Najmniejsza Wspólna Wielokrotność", "076": "Sprawdzanie liczby pierwszej", "077": "Sito Eratostenesa", "078": "Rozkład na czynniki pierwsze", "079": "Konwersja binarno-dziesiętna", "080": "Konwersja dziesiętno-binarna", "085": "Metoda bisekcji", "086": "Pierwiastek metodą babilońską", "088": "Sortowanie bąbelkowe", "089": "Sortowanie kubełkowe", "090": "Sortowanie przez wybór", "091": "Sortowanie przez wstawianie", "093": "Sortowanie przez scalanie", "094": "Sortowanie szybkie", "096": "Wyszukiwanie binarne", "107": "Silnia (n!)", "109": "Ciąg Fibonacciego (rekurencyjny)", "113": "Wydawanie reszty (zachłanny)", "116": "Ciąg Fibonacciego (iteracyjny)", "118": "Wydawanie reszty (programowanie dynamiczne)", "124": "Stos (stack)", "126": "Odwrotna Notacja Polska (ONP)", "128": "Kolejka (queue)"};
const VIS: Record<string, {a: (string | number)[]; h: number[]; t: string}[]>={
  bubble:[
    {a:[5,2,4,1],h:[0,1],t:'Krok 1 · Porównujemy 5 i 2. Lewy sąsiad jest większy — zamieniamy.'},
    {a:[2,5,4,1],h:[1,2],t:'Teraz 5 i 4. Zamiana przesuwa 5 w prawo.'},
    {a:[2,4,5,1],h:[2,3],t:'5 i 1. Zamiana przenosi piątkę na koniec pierwszego przebiegu.'},
    {a:[2,4,1,5],h:[0,1],t:'Drugie przejście. 2 i 4 są w dobrym porządku.'},
    {a:[2,4,1,5],h:[1,2],t:'4 i 1 — zamiana.'},
    {a:[2,1,4,5],h:[0,1],t:'Trzecie przejście. 2 i 1 — zamiana.'},
    {a:[1,2,4,5],h:[],t:'Gotowe! Liczby są posortowane rosnąco.'}],
  selection:[
    {a:[4,1,3,2],h:[0],t:'Szukamy najmniejszej wartości w całej tablicy.'},
    {a:[1,4,3,2],h:[0],t:'Najmniejsza 1 zamienia się z pierwszym elementem. Pierwsza pozycja jest gotowa.'},
    {a:[1,2,3,4],h:[1],t:'Z pozostałych [4,3,2] wybieramy 2 i zamieniamy z 4.'},
    {a:[1,2,3,4],h:[2],t:'Trzeci element 3 jest już poprawny.'},
    {a:[1,2,3,4],h:[],t:'Cała lista posortowana.'}],
  insertion:[
    {a:[4,1,3,2],h:[0],t:'Pierwszą kartę 4 uznajemy za ułożoną.'},
    {a:[1,4,3,2],h:[0,1],t:'Wstawiamy 1 przed 4 — początek [1,4] jest uporządkowany.'},
    {a:[1,3,4,2],h:[0,1,2],t:'Wstawiamy 3 pomiędzy 1 i 4.'},
    {a:[1,2,3,4],h:[],t:'Wstawiamy 2 pomiędzy 1 i 3. Koniec.'}],
  merge:[
    {a:[1,4,7,2,3,8],h:[0,3],t:'Mamy dwa uporządkowane fragmenty [1,4,7] oraz [2,3,8]. Porównujemy 1 i 2.'},
    {a:[1,2,4,7,3,8],h:[1,2],t:'Bierzemy 1, potem 2. Kolejny kandydat: 4 kontra 3.'},
    {a:[1,2,3,4,7,8],h:[2,3],t:'Bierzemy 3, potem 4; na końcu 7 i 8. Połączone fragmenty są posortowane.'}],
  binary:[
    {a:[1,3,5,7,9,11],h:[2],t:'Posortowane dane. Środek indeks 2 ma wartość 5. Szukamy 7: odrzucamy lewą połowę.'},
    {a:[1,3,5,7,9,11],h:[4],t:'Zawężony zakres [7,9,11]. Środek to 9, czyli zbyt dużo. Odrzucamy prawą część.'},
    {a:[1,3,5,7,9,11],h:[3],t:'W środku pozostał 7. Znaleziono na indeksie 3.'}],
  euclid:[
    {a:[48,18],h:[0,1],t:'Start: a=48, b=18. Reszta 48 % 18 = 12.'},
    {a:[18,12],h:[0,1],t:'Nowa para 18,12. Reszta 18 % 12 = 6.'},
    {a:[12,6],h:[0,1],t:'Nowa para 12,6. Reszta 12 % 6 = 0.'},
    {a:[6,0],h:[0],t:'Gdy b=0, kończymy. NWD wynosi 6.'}],
  prefix:[
    {a:[2,4,1,3],h:[0],t:'Dane: [2,4,1,3]. Dodajemy zero na początek tablicy prefiksowej.'},
    {a:[0,2,6,7,10],h:[1,2],t:'Prefiksy [0,2,6,7,10] zawierają sumy pierwszych 0,1,2,3,4 elementów.'},
    {a:[0,2,6,7,10],h:[1,4],t:'Suma indeksów 1..3 to pref[4]-pref[1] = 10-2 = 8.'}],
  dp:[
    {a:[1,0,0,0,0,0],h:[0],t:'dp[0]=1: jeden sposób, aby zostać na ziemi, nie wykonując ruchu.'},
    {a:[1,1,2,0,0,0],h:[1,2],t:'Do schodka 1: jeden sposób; do schodka 2: dwa sposoby.'},
    {a:[1,1,2,3,5,8],h:[3,4,5],t:'Kolejne wyniki to sumy dwóch poprzednich. Do piątego schodka mamy osiem sposobów.'}],
  sieve:[
    {a:[2,3,4,5,6,7,8,9,10,11,12],h:[0],t:'Najpierw uznajemy wszystkie liczby od 2 za kandydatów.'},
    {a:[2,3,'·',5,'·',7,'·',9,'·',11,'·'],h:[0],t:'Skreślamy wielokrotności liczby 2 (oprócz samej dwójki).'},
    {a:[2,3,'·',5,'·',7,'·','·','·',11,'·'],h:[1],t:'Skreślamy kolejne wielokrotności 3, m.in. 9. Pozostają liczby pierwsze.'}],
  search:[
    {a:[4,7,2],h:[0],t:'Pierwszy element 4 nie jest szukaną siódemką.'},
    {a:[4,7,2],h:[1],t:'Drugi element 7 pasuje. Wyszukiwanie liniowe może się skończyć.'}]
};
function illustration(visual: string){
  if(!visual)return '';
  if(VIS[visual])return `<div class="sort-visual" role="group" aria-label="Wizualizacja algorytmu krok po kroku"><div class="diagram-label">◫ &nbsp; Sprawdź na liczbach · krok po kroku</div><div id="visualBars" class="sort-bars"></div><p id="visualCaption" class="sort-hint"></p><div class="sort-controls"><button data-vprev type="button" aria-label="Poprzedni krok">← Poprzedni</button><button data-vnext type="button" aria-label="Następny krok">Następny →</button><span class="sort-step" id="visualCount"></span></div></div>`;
  const diagramMap: Record<string, string[][]>={
    graph:[['A','Punkt startowy'],['B','Połączenie'],['C','Cel']],
    tree:[['Korzeń','Poziom 0'],['Dziecko','Poziom 1'],['Wnuk','Poziom 2']],
    queue:[['A','wchodzi pierwsza'],['B','czeka'],['C','wchodzi ostatnia']],
    stack:[['A','na dole'],['B','w środku'],['C','na górze']],
    array:[['0','pierwszy indeks'],['1','drugi indeks'],['2','trzeci indeks']],
    matrix:[['[0][0]','górny lewy'],['[0][1]','górny prawy'],['[1][0]','dolny lewy']],
    variables:[["x = 3", "nadanie wartości"], ["x = x + 1", "zmiana"], ["x = 4", "nowa wartość"]],
    types:[["int", "całkowita"], ["str", "tekst"], ["bool", "True / False"]],
    loop:[["Warunek", "sprawdź"], ["Instrukcje", "wykonaj"], ["Powtórz", "wróć"]],
    function:[["Wywołanie", "argument"], ["Funkcja", "instrukcje"], ["return", "wartość"]],
    heap:[["Dodawanie", "heappush"], ["Minimum", "na szczycie"], ["Pobieranie", "heappop"]],
    window:[["Początek", "lewy kraniec"], ["Koniec", "prawy kraniec"], ["Przesuń", "całe okno"]],
    twopointers:[["Lewy", "początek"], ["Prawy", "koniec"], ["Porównaj", "przesuń wskaźnik"]],
    bits:[['1 0 1 1','zapis binarny'],['8+0+2+1','wagi pozycji'],['11','liczba dziesiętna']],
    digits:[['347','%10 = 7'],['34','%10 = 4'],['3','%10 = 3']],
    decision:[['Pytanie','warunek'],['TAK / NIE','wybór'],['Działanie','wynik']],
    pipeline:[['Wejście','dane'],['Program','obliczenia'],['Wyjście','wynik']],
    recursion:[['n=3','suma(3)'],['n=2','suma(2)'],['n=0','warunek bazowy']],
    accummulator:[['0','suma na początku'],['2+3','dodawanie'],['5','wynik']],
  };
  let nodes=diagramMap[visual]; if(!nodes)return '';
  return `<div class="diagram"><div class="diagram-label">Prosty schemat · ${esc(visual)}</div><div class="diagram-flow">${nodes.map((n,i)=>`${i?'<span class="flow-arrow">→</span>':''}<div class="flow-node"><b>${esc(n[0])}</b><small>${esc(n[1])}</small></div>`).join('')}</div></div>`;
}
function codeBlock(code: string,caption='Python') {return `<div class="codebox"><div class="codebar"><span>${esc(caption)}</span><div class="codebar-actions"><button class="play-btn" data-run-code type="button" aria-haspopup="dialog" title="Uruchom" aria-label="Uruchom"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg></button><button class="copy-btn" data-copy type="button" title="Kopiuj kod" aria-label="Kopiuj kod"><svg class="copy-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg><svg class="copied-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 5 5L20 7"/></svg></button></div></div><pre class="python language-python"><code class="language-python">${esc(code)}</code></pre></div>`;}
/* Lekcje nie mają już obowiązkowych pięciu identycznych sekcji.
   Kolejność wynika z charakteru tematu, nie z narzuconego szablonu. */
function storyParagraphs(s: string) {
  const text=String(s||'').trim();
  if(text.length<350)return `<p class="story">${esc(text)}</p>`;
  const sentences=text.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g)||[text];
  let chunks=[],part='';
  for(const raw of sentences){
    const v=raw.trim();
    if(part.length>160 && part.length+v.length>310){chunks.push(part);part='';}
    part+=(part?' ':'')+v;
  }
  if(part)chunks.push(part);
  return chunks.map(t=>`<p class="story">${esc(t)}</p>`).join('');
}
export function renderTheory(l: Lesson){
  const algorithmic=l.cat>=4&&l.cat<=8;
  const library=l.cat===3;
  const exam=l.cat===9;
  const n=l.steps||[];
  const containsActions=n.length>0;
  const intro=storyParagraphs(l.story);
  const details=l.deeper?`<p class="lesson-deeper">${esc(l.deeper)}</p>`:'';
  const prerequisites=l.prereq?`<div class="prerequisites"><b>Przed rozpoczęciem</b><p>${esc(l.prereq)}</p></div>`:'';
  const trace=l.trace?.length?`<section class="guided-trace"><h2>Prześledźmy przykład krok po kroku</h2><ol>${l.trace.map(pair=>`<li><strong>${esc(pair[0])}</strong><span>${esc(pair[1])}</span></li>`).join('')}</ol></section>`:'';
  const lead=l.adv?`<aside class="lesson-tip"><b>Kwarc zwraca uwagę</b><span>${esc(l.adv)}</span></aside>`:'';
  let guidance='';
  if(containsActions){
    const items=n.map((t,i)=>algorithmic?`<li><span class="step-number">${i+1}</span><p>${esc(t)}</p></li>`:`<li>${esc(t)}</li>`).join('');
    if(algorithmic){
      const heading=l.cat===5?'Przejdźmy przez działanie algorytmu':l.cat===7?'Najpierw prześledźmy sytuację':l.cat===8?'Pomysł na rozwiązanie':'Jak można to rozwiązać?';
      guidance=`<h2>${heading}</h2><ol class="human-steps">${items}</ol>`;
    }else{
      const h=library?'Co warto znać w praktyce':exam?'Ważne elementy zadania':l.cat===0?'Spróbuj krok po kroku':'Zwróć uwagę na te zasady';
      guidance=`<div class="concept-points"><b>${h}</b><ul>${items}</ul></div>`;
    }
  }
  const graphic=illustration(l.visual ?? "");
  const codeTitle=algorithmic?'Tak wygląda rozwiązanie w kodzie':library?'Przykład zastosowania':exam?'Przykład do przećwiczenia':'Zobacz na przykładzie';
  const explanation=(l.explain||[]).map(t=>`<li>${esc(t)}</li>`).join('');
  const explainTitle=algorithmic?'Dlaczego otrzymujemy taki wynik?':library?'Co robią użyte tu funkcje?':exam?'Jak odczytać wynik?':'Co dzieje się w tym przykładzie?';
  const explanationBlock=l.explain?.length?`<div class="reading-code"><b>${explainTitle}</b><ul>${explanation}</ul></div>`:'';
  const info=l.complexity?`<p class="complexity-line"><b>Koszt obliczeń:</b> ${esc(l.complexity)}</p>`:'';
  return `<div class="lesson-opening">${intro}</div>${prerequisites}${guidance}${graphic}
    <h2>${codeTitle}</h2>
    ${l.sample_input?`<div class="output-box"><span>Dane przykładowe</span><pre>${esc(l.sample_input)}</pre></div>`:''}
    ${codeBlock(l.code,l.code_language||'Python')}
    <div class="output-box"><span>${l.code_language?.startsWith('HTML')?'Efekt w przeglądarce':'Wynik działania'}</span><pre>${esc(l.output)}</pre></div>
    ${explanationBlock}${trace}${details}${info}${lead}`;
}
export { VIS, PRYMO_LESSONS, PRYMO_INDEX };
