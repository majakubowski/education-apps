import type { Lesson } from '../../lesson';

export default {
  "id": "109",
  "title": "Fibonacci rekurencyjny — ćwiczenia na Prymo",
  "goal": "Poznasz algorytm na Prymo i przećwiczysz jego samodzielne zapisanie w Pythonie.",
  "story": "W ciągu Fibonacciego F(0)=0, F(1)=1, a każdy kolejny wyraz jest sumą dwóch poprzednich. Kwarc poprowadzi Cię przez naukę na stronie Prymo.",
  "steps": [],
  "code": "def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(6))",
  "output": "8",
  "explain": [],
  "visual": null,
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Oblicz liczbę Fibonacciego",
    "instruction": "Napisz rekurencyjną funkcję i wypisz F(6).",
    "input": "6",
    "output": "8",
    "hint": "Zwróć n dla n < 2. W pozostałych przypadkach dodaj dwa wyniki rekurencyjne.",
    "solution": "def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(6))",
    "starter": "# Oblicz liczbę Fibonacciego\n",
    "check": {
      "stdout": "8"
    }
  },
  "cat": 6,
  "level": "ALGORITHMY",
  "sample_input": "",
  "prereq": ""
} satisfies Lesson;
