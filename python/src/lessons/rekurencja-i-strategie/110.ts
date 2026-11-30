import type { Lesson } from '../../lesson';

export default {
  "id": "110",
  "cat": 6,
  "title": "Dziel i zwyciężaj: podziel problem na części",
  "goal": "Rozpoznasz problemy, które łatwiej rozwiązać po podziale.",
  "story": "Podzielenie ciężkiego zadania na mniejsze bywa lepsze niż rozwiązywanie go od razu. W strategii dziel i zwyciężaj rozbijamy dane, rozwiązujemy części i łączymy odpowiedzi. Sortowanie przez scalanie jest klasycznym przykładem. Ale sam podział nie wystarcza — kluczowe jest efektywne połączenie wyników.",
  "steps": [
    "Sprawdź, czy mały przypadek jest oczywisty",
    "Podziel większe dane na dwa fragmenty",
    "Rozwiąż oba fragmenty",
    "Zdefiniuj, jak połączyć uzyskane wyniki",
    "Oceń koszt dzielenia i łączenia"
  ],
  "code": "def suma(a):\n    if len(a)<=1: return sum(a)\n    s=len(a)//2\n    return suma(a[:s])+suma(a[s:])\nprint(suma([1,2,3,4,5]))",
  "output": "15",
  "explain": [
    "Dzielimy pięć liczb na dwie części",
    "Każdą część dzielimy dalej, aż zawiera najwyżej jeden element",
    "Dodając wyniki mniejszych fragmentów, dostajemy 15"
  ],
  "task": {
    "title": "Suma przez dzielenie",
    "input": "1 2 3 4",
    "output": "10",
    "hint": "Podziel listę na połówki i zsumuj wyniki.",
    "harder": "Porównaj tę wersję ze zwykłym sum pod względem praktycznej szybkości.",
    "instruction": "Podziel listę [1,2,3,4] na dwie połowy. Oblicz rekurencyjnie sumę każdej połowy i dodaj wyniki. Wypisz sumę całości.",
    "challenge": {
      "instruction": "Porównaj działanie sum(lista) i rekurencyjnego dzielenia na połówki na tej samej liście. Wypisz oba wyniki, po jednym w wierszu.",
      "input": "[1,2,3,4]",
      "output": "10\n10"
    },
    "solution": "def suma(a):\n    if len(a)<=1: return sum(a)\n    s=len(a)//2\n    return suma(a[:s])+suma(a[s:])\nprint(suma([1, 2, 3, 4]))",
    "starter": "# Suma przez dzielenie\n",
    "check": {
      "stdout": "10"
    }
  },
  "adv": "",
  "visual": "recursion",
  "complexity": "",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
