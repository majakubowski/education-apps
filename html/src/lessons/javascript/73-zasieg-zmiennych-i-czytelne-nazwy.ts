import type { Lesson } from '../../types';
import { JS_START_PAGE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 73,
  chapter: 8,
  title: 'Zasięg zmiennych i czytelne nazwy',
  goal: 'W funkcji zadeklaruj lokalną zmienną `nazwaGrupy` z tekstem „Grupa A”. Pokaż ją dwa razy: wewnątrz bloku i zaraz po nim. Na końcu pokaż zewnętrzną nazwę „Klub”.',
  info: 'Przenieś deklarację `const nazwaGrupy` między linię `function pokazGrupe() {` a klamrę bloku.',
  mode: 'javascript',
  starterHTML: JS_START_PAGE,
  answerHTML: JS_START_PAGE,
  starterCSS: '',
  answerCSS: '',
  starterJS:
    'const nazwaKlubu = "Klub";\n\nfunction pokazGrupe() {\n  {\n    const nazwaGrupy = "Grupa A";\n    let opisSpotkania = nazwaGrupy;\n    console.log(opisSpotkania);\n  }\n  console.log(nazwaGrupy);\n}\n\npokazGrupe();\nconsole.log(nazwaKlubu);',
  answerJS:
    'const nazwaKlubu = "Klub";\n\nfunction pokazGrupe() {\n  const nazwaGrupy = "Grupa A";\n  {\n    let opisSpotkania = nazwaGrupy;\n    console.log(opisSpotkania);\n  }\n  console.log(nazwaGrupy);\n}\n\npokazGrupe();\nconsole.log(nazwaKlubu);',
  jsMarkup: JS_START_PAGE,
  samples: [],
  checks: [
    C.script(
      'W bloku i zaraz po nim pojawia się Grupa A, a poza funkcją Klub',
      (d) => d.start.logs.join('|') === 'Grupa A|Grupa A|Klub',
    ),
    C.script('Zmienna lokalna ma nazwę nazwaGrupy zapisaną w camelCase', (d) => d.localGroupName),
  ],
  hints: [
    'Przenieś deklarację `const nazwaGrupy` między linię `function pokazGrupe() {` a klamrę bloku.',
  ],
  theory: {
    what: 'Zasięg mówi, w której części kodu można użyć zmiennej. Funkcja widzi zmienne z miejsca, w którym została zdefiniowana. Zmienne zadeklarowane w funkcji są dostępne wewnątrz niej. `let` i `const` zadeklarowane w bloku, czyli między klamrami, są dostępne tylko w tym bloku.',
    example: `const nazwaKlubu = "Klub";

function pokazGrupe() {
  const nazwaGrupy = "Grupa A";
  {
    let opisSpotkania = nazwaGrupy;
    console.log(opisSpotkania);
  }
  console.log(nazwaGrupy);
}

pokazGrupe();
console.log(nazwaKlubu);`,
    steps: [
      'Instrukcje w bloku wewnątrz funkcji widzą `nazwaGrupy`. Po bloku funkcja nadal widzi tę zmienną, bo zadeklarowano ją przed blokiem.',
      '`opisSpotkania` istnieje tylko wewnątrz bloku. Poza funkcją możesz użyć `nazwaKlubu`, a próba odczytania tam `nazwaGrupy` spowoduje błąd.',
      'Nazwę wielowyrazową zwykle piszemy w `camelCase`: pierwsze słowo zaczyna się małą literą, a kolejne wielką. Przykład to `opisSpotkania`. Nazwa mówi, co przechowuje zmienna.',
    ],
    tip: 'Przenieś deklarację `const nazwaGrupy` między linię `function pokazGrupe() {` a klamrę bloku.',
    extra:
      'W starszym kodzie spotkasz var. Zadeklarowane w funkcji var ma zasięg funkcji, nawet jeśli zapisano je w bloku. Myślnik w JS oznacza odejmowanie, więc zapis nazwa-grupy nadaje się np. na klasę CSS.',
  },
};

export default lesson;
