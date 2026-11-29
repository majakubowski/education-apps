import type { Lesson } from '../../lesson';

export default {
  "id": "116",
  "cat": 6,
  "title": "Programowanie dynamiczne (DP): Fibonacci iteracyjnie, bez rekurencji",
  "goal": "Wyliczysz duże wyrazy ciągu bez powtarzania obliczeń.",
  "story": "Ciąg Fibonacciego zaczyna się od 0,1, a każdy kolejny wyraz jest sumą dwóch poprzednich. Naiwna rekurencja liczy wiele razy te same wartości. To przykład programowania dynamicznego (DP, od Dynamic Programming): korzystamy z wcześniejszych wyników, zamiast liczyć je ponownie. Możesz przechowywać całą tabelę, ale jeśli potrzebujesz tylko ostatniego wyniku, wystarczą dwie zmienne.",
  "steps": [
    "Zacznij od a=0, b=1",
    "Powtórz n razy zamianę (a,b)=(b,a+b)",
    "Po wykonaniu wszystkich kroków w a znajduje się F(n)",
    "Obsłuż także n=0"
  ],
  "code": "a,b=0,1\nfor _ in range(10):\n    a,b=b,a+b\nprint(a)",
  "output": "55",
  "explain": [
    "Po pierwszym kroku a=1, b=1",
    "Po drugim a=1, b=2",
    "Po dziesiątym otrzymujemy F(10)=55"
  ],
  "task": {
    "title": "Fibonacci F(8)",
    "input": "8",
    "output": "21",
    "hint": "Wykonaj osiem aktualizacji dwóch zmiennych.",
    "harder": "Porównaj tabulację z memoizacją @cache.",
    "instruction": "Oblicz F(8) iteracyjnie, pamiętając jedynie dwie poprzednie wartości. Przyjmij F(0)=0 i F(1)=1. Wypisz wynik.",
    "challenge": {
      "instruction": "Oblicz F(10) dwoma sposobami: iteracyjnie i rekurencyjnie z @cache. Wypisz oba wyniki i sprawdź, że są równe.",
      "input": "F(0)=0, F(1)=1, n=10",
      "output": "55\n55"
    },
    "solution": "a,b=0,1\nfor _ in range(8):\n    a,b=b,a+b\nprint(a)",
    "starter": "# Fibonacci F(8)\n",
    "check": {
      "stdout": "21"
    }
  },
  "adv": "",
  "visual": "dp",
  "complexity": "O(n) czasu, O(1) dodatkowej pamięci",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
