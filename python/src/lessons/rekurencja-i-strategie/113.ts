import type { Lesson } from '../../lesson';

export default {
  "id": "113",
  "cat": 6,
  "title": "Wydawanie reszty metodą zachłanną",
  "goal": "Poznasz algorytm na Prymo i przećwiczysz jego samodzielne zapisanie w Pythonie.",
  "story": "Strategia zachłanna bierze największą monetę, która mieści się w pozostałej kwocie. Dla niektórych nominałów może dać więcej monet niż rozwiązanie optymalne. Kwarc poprowadzi Cię przez naukę na stronie Prymo.",
  "steps": [],
  "code": "monety = [10, 5, 2, 1]\nkwota = 13\nwynik = []\nfor m in monety:\n    while kwota >= m:\n        kwota -= m\n        wynik.append(m)\nprint(*wynik)",
  "output": "10 2 1",
  "explain": [],
  "task": {
    "title": "Wydaj resztę zachłannie",
    "instruction": "Wydaj zachłannie 13 przy nominałach 10, 5, 2 i 1. Wypisz monety w kolejności wyboru.",
    "input": "13; monety 10, 5, 2, 1",
    "output": "10 2 1",
    "hint": "Dla kolejnych nominałów odejmuj wartość monety, dopóki wystarcza kwoty.",
    "solution": "monety = [10, 5, 2, 1]\nkwota = 13\nwynik = []\nfor m in monety:\n    while kwota >= m:\n        kwota -= m\n        wynik.append(m)\nprint(*wynik)",
    "starter": "# Wydaj resztę zachłannie\n",
    "check": {
      "stdout": "10 2 1"
    }
  },
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "ALGORITHMY",
  "deeper": "",
  "prereq": ""
} satisfies Lesson;
