import type { Lesson } from '../../lesson';

export default {
  "id": "106",
  "cat": 6,
  "title": "Rekurencja w algorytmach — utrwalenie i śledzenie wywołań",
  "goal": "Zrozumiesz rekurencję przez analogię do schodzenia po schodach.",
  "story": "Rekurencję znasz już z lekcji 022a. Teraz przećwiczymy ją dokładniej: każde wywołanie funkcji dostaje własną wartość parametru i czeka na wynik kolejnego, mniejszego przypadku. Dopiero po dojściu do warunku bazowego możemy wracać do wcześniejszych wywołań.",
  "steps": [
    "Zdefiniuj najprostszy przypadek, który nie wymaga dalszego wywołania",
    "Dla większego problemu wywołaj tę samą funkcję z mniejszym argumentem",
    "Zapisz, co ma zwrócić funkcja po powrocie",
    "Prześledź ręcznie stos wywołań"
  ],
  "code": "def suma(n):\n    if n==0: return 0\n    return n+suma(n-1)\nprint(suma(4))",
  "output": "10",
  "explain": [
    "suma(4) czeka na 4+suma(3)",
    "suma(3) czeka na 3+suma(2) i tak dalej",
    "Przy suma(0) dostajemy 0 i wracamy, dodając kolejno 1,2,3,4"
  ],
  "task": {
    "title": "Rekurencyjna suma",
    "input": "5",
    "output": "15",
    "hint": "Użyj warunku bazowego n==0 i wywołania dla n-1.",
    "harder": "Napisz rekurencyjną silnię.",
    "instruction": "Napisz rekurencyjną funkcję sumuj(n) liczącą 1+2+...+n. Warunkiem bazowym jest n==0. Dla n=5 wypisz wynik.",
    "challenge": {
      "instruction": "Napisz rekurencyjną silnię liczby n z warunkiem bazowym n<=1. Wypisz wynik dla n=5.",
      "input": "n=5",
      "output": "120"
    },
    "solution": "def sumuj(n):\n    if n==0: return 0\n    return n+sumuj(n-1)\nprint(sumuj(5))",
    "starter": "# Rekurencyjna suma\n",
    "check": {
      "stdout": "15"
    }
  },
  "adv": "",
  "visual": "recursion",
  "complexity": "O(n) czasu, O(n) pamięci stosu",
  "library": "",
  "level": "ALGORITHMY",
  "prereq": "Lekcja 022a: pierwsze wywołania rekurencyjne.",
  "deeper": "Przy ręcznym śledzeniu narysuj strzałki: suma(4) → suma(3) → suma(2) → suma(1) → suma(0), a następnie wyniki wracające w przeciwnym kierunku. Dzięki temu łatwiej zrozumieć bardziej złożone algorytmy dziel i zwyciężaj."
} satisfies Lesson;
