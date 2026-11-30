import type { Lesson } from '../../types';
import { JS_START_PAGE } from '../examples';
import { C } from '../checks';

const lesson: Lesson = {
  id: 71,
  chapter: 8,
  title: 'Pierwsza funkcja — parametr i wynik',
  goal: 'Uzupełnij funkcję `powitanie`, aby zwracała tekst „Cześć, Ola!” dla argumentu „Ola”. Wywołaj ją też z innym imieniem.',
  info: 'W środku funkcji dopisz `return "Cześć, " + imie + "!";`.',
  mode: 'javascript',
  starterHTML: JS_START_PAGE,
  answerHTML: JS_START_PAGE,
  starterCSS: '',
  answerCSS: '',
  starterJS:
    'function powitanie(imie) {\n  // Zwróć powitanie.\n}\n\nconsole.log(powitanie("Ola"));',
  answerJS:
    'function powitanie(imie) {\n  return "Cześć, " + imie + "!";\n}\n\nconsole.log(powitanie("Ola"));\nconsole.log(powitanie("Kuba"));',
  jsMarkup: JS_START_PAGE,
  samples: [],
  checks: [
    C.script(
      'Funkcja zwraca powitanie z imieniem dla różnych argumentów',
      (d) =>
        d.functionResults?.length === 2 &&
        d.functionResults.every(({ argument, value }) => value === 'Cześć, ' + argument + '!'),
    ),
  ],
  hints: ['W środku funkcji dopisz `return "Cześć, " + imie + "!";`.'],
  testFunction: {
    name: 'powitanie',
    args: ['Iga', 'Antek'],
  },
  theory: {
    what: 'Funkcja to nazwany fragment kodu, który można wykonać wielokrotnie. `function` rozpoczyna definicję. Po nazwie, w nawiasach, wpisujemy parametr. Klamry obejmują instrukcje funkcji.',
    example: `function powitanie(imie) {
  return "Cześć, " + imie + "!";
}

console.log(powitanie("Ola"));`,
    steps: [
      '`powitanie("Ola")` wywołuje funkcję. Wartość "Ola" podana przy wywołaniu to argument. W środku funkcji jest dostępna pod nazwą parametru `imie`.',
      '`return` kończy działanie funkcji i oddaje wynik tam, gdzie została wywołana.',
      '`console.log` pokazuje oddany tekst w konsoli. Zmień argument, żeby zobaczyć inny wynik.',
    ],
    tip: 'W środku funkcji dopisz `return "Cześć, " + imie + "!";`.',
    extra: '',
  },
};

export default lesson;
