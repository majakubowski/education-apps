import type { Lesson } from '../../lesson';

export default {
  "id": "070",
  "cat": 4,
  "title": "Dzielniki liczby",
  "goal": "Poznasz algorytm na Prymo i przećwiczysz jego samodzielne zapisanie w Pythonie.",
  "story": "Dzielnik liczby pozostawia resztę 0. Wystarczy sprawdzić liczby do pierwiastka, bo każdy znaleziony dzielnik ma parę. Kwarc poprowadzi Cię przez naukę na stronie Prymo.",
  "steps": [],
  "code": "from math import isqrt\n\nn = 12\ndzielniki = set()\nfor d in range(1, isqrt(n) + 1):\n    if n % d == 0:\n        dzielniki.update((d, n // d))\nprint(*sorted(dzielniki))",
  "output": "1 2 3 4 6 12",
  "explain": [],
  "task": {
    "title": "Wypisz dzielniki",
    "instruction": "Wypisz dodatnie dzielniki 12 w kolejności rosnącej, oddzielone spacją.",
    "input": "12",
    "output": "1 2 3 4 6 12",
    "hint": "Dla każdego d spełniającego n % d == 0 dopisz także n // d.",
    "solution": "from math import isqrt\n\nn = 12\ndzielniki = set()\nfor d in range(1, isqrt(n) + 1):\n    if n % d == 0:\n        dzielniki.update((d, n // d))\nprint(*sorted(dzielniki))",
    "starter": "# Wypisz dzielniki\n",
    "check": {
      "stdout": "1 2 3 4 6 12"
    }
  },
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "",
  "prereq": ""
} satisfies Lesson;
