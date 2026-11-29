import { JS_START_PAGE } from '../examples.js';
import { C } from '../checks.js';

export default {
  id: 49,
  chapter: 8,
  title: 'Pierwszy console.log',
  goal: 'Zmień komunikat w `console.log` na „Uczę się JavaScriptu!”. Kliknij „Uruchom kod” i przeczytaj wynik pod podglądem.',
  info: 'Edytuj tylko tekst między cudzysłowami. Cudzysłowy pozostają w kodzie, a w konsoli pojawi się sam tekst.',
  mode: 'javascript',
  starterHTML: JS_START_PAGE,
  answerHTML: JS_START_PAGE,
  starterCSS: '',
  answerCSS: '',
  starterJS: 'console.log("Cześć!");',
  answerJS: 'console.log("Uczę się JavaScriptu!");',
  jsMarkup: JS_START_PAGE,
  samples: [],
  checks: [
    C.custom('Konsola pokazuje „Uczę się JavaScriptu!”', (d) =>
      d.start.logs.includes('Uczę się JavaScriptu!'),
    ),
  ],
  hints: [
    'Edytuj tylko tekst między cudzysłowami. Cudzysłowy pozostają w kodzie, a w konsoli pojawi się sam tekst.',
  ],
  theory: {
    what: 'JavaScript pozwala stronie zareagować na działanie użytkownika. Na początek uruchomimy jedną instrukcję, żeby zobaczyć jej wynik. **Konsola** to miejsce, w którym możesz podejrzeć, co wypisuje kod.',
    example: 'console.log("Cześć!");',
    steps: [
      '`console.log` wypisuje wartość w konsoli pod podglądem.',
      'Tekst do wypisania podajesz w nawiasach. Cudzysłowy oznaczają początek i koniec tekstu.',
      'Po zmianie kodu kliknij „Uruchom kod”.',
    ],
    tip: 'Edytuj tylko tekst między cudzysłowami. Cudzysłowy pozostają w kodzie, a w konsoli pojawi się sam tekst.',
    extra: '',
  },
};
