import type { Lesson } from '../../lesson';

export default {
  "id": "107",
  "cat": 6,
  "title": "Silnia — ćwiczenia na Prymo",
  "goal": "Poznasz algorytm na Prymo i przećwiczysz jego samodzielne zapisanie w Pythonie.",
  "story": "Silnia n! to iloczyn liczb od 1 do n. Dla 0 wynosi 1, dla n > 0 zachodzi n! = n · (n−1)!. Kwarc poprowadzi Cię przez naukę na stronie Prymo.",
  "steps": [],
  "code": "def silnia(n):\n    if n == 0:\n        return 1\n    return n * silnia(n - 1)\n\nprint(silnia(5))",
  "output": "120",
  "explain": [],
  "task": {
    "title": "Oblicz silnię",
    "instruction": "Napisz rekurencyjną funkcję liczącą silnię i wypisz 5!.",
    "input": "5",
    "output": "120",
    "hint": "Warunkiem bazowym może być n == 0.",
    "solution": "def silnia(n):\n    if n == 0:\n        return 1\n    return n * silnia(n - 1)\n\nprint(silnia(5))",
    "starter": "# Oblicz silnię\n",
    "check": {
      "stdout": "120"
    }
  },
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "ALGORITHMY",
  "prereq": "",
  "deeper": ""
} satisfies Lesson;
