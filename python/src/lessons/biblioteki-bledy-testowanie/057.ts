import type { Lesson } from '../../lesson';

export default {
  "id": "057",
  "cat": 3,
  "title": "functools.cache: pamiętanie wyników funkcji",
  "goal": "Zobaczysz, jak uniknąć wielokrotnego liczenia tego samego podproblemu.",
  "story": "Jeżeli zadanie ciągle pyta o to samo, zapamiętanie odpowiedzi może dramatycznie przyspieszyć program. Dekorator @cache automatycznie zapisuje wynik funkcji dla podanych argumentów. To memoizacja — zrozumiesz ją dokładniej przy programowaniu dynamicznym. Zwróć uwagę, że argumenty muszą nadawać się do haszowania.",
  "steps": [
    "Zaimportuj cache",
    "Umieść @cache nad definicją funkcji",
    "Dla identycznych argumentów funkcja użyje wcześniej obliczonego wyniku",
    "Uważaj na głęboką rekurencję i zajmowaną pamięć"
  ],
  "code": "from functools import cache\n@cache\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n-1) + fib(n-2)\nprint(fib(10))",
  "output": "55",
  "explain": [
    "Funkcja Fibonacci odwołuje się do dwóch poprzednich wyrazów",
    "Bez cache te same wyniki liczyłyby się wiele razy",
    "Z cache każda wartość n obliczana jest tylko raz"
  ],
  "task": {
    "title": "Fibonacci",
    "input": "8",
    "output": "21",
    "hint": "W wersji z @cache treść funkcji jest wykonywana tylko raz dla argumentów 0, 1, 2, 3, 4, 5, 6. Bez cache dodaj licznik przy każdym wywołaniu funkcji.",
    "harder": "Porównaj liczbę wywołań funkcji z cache i bez cache.",
    "instruction": "Zdefiniuj funkcję Fibonacci z dekoratorem @cache. Wypisz ósmą liczbę Fibonacciego przy założeniu F(0)=0, F(1)=1.",
    "challenge": {
      "instruction": "Porównaj liczbę faktycznie wykonywanych obliczeń funkcji fib(6) w wersji bez cache i z cache. W obu przypadkach zwiększaj licznik wewnątrz funkcji. W wersji z cache opakuj licznikiem funkcję przed zapisaniem wyniku do pamięci, aby policzyć tylko wykonania jej treści. Wypisz obie liczby.",
      "input": "n = 6; F(0) = 0; F(1) = 1",
      "output": "25\n7"
    },
    "solution": "from functools import cache\n@cache\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n-1) + fib(n-2)\nprint(fib(8))",
    "starter": "# Fibonacci\n",
    "check": {
      "stdout": "21"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "functools",
  "level": "PRAKTYKA",
  "deeper": "Dekorator @cache zapisuje już obliczone wyniki funkcji dla określonych argumentów. Dzięki temu funkcja fib(5) nie liczy wielokrotnie tych samych mniejszych wywołań. To rozszerzenie rekurencji poznanej w lekcji 022a. Niektóre argumenty (np. zwykłe listy) nie mogą być kluczem pamięci podręcznej; w tym przykładzie używamy wyłącznie liczb całkowitych.",
  "prereq": "Lekcja 022a: warunek bazowy i wywołanie rekurencyjne."
} satisfies Lesson;
