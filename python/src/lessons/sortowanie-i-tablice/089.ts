import type { Lesson } from '../../lesson';

export default {
  "id": "089",
  "cat": 5,
  "title": "Sortowanie kubełkowe",
  "goal": "Poznasz algorytm na Prymo i przećwiczysz jego samodzielne zapisanie w Pythonie.",
  "story": "W sortowaniu kubełkowym wartości rozdzielamy na kubełki według zakresu. Sortujemy zawartość kubełków i czytamy je po kolei. Kwarc poprowadzi Cię przez naukę na stronie Prymo.",
  "steps": [],
  "code": "a = [8, 1, 7, 2, 1]\nkubelki = [[], []]\nfor x in a:\n    kubelki[x // 5].append(x)\nwynik = []\nfor kubel in kubelki:\n    wynik.extend(sorted(kubel))\nprint(*wynik)",
  "output": "1 1 2 7 8",
  "explain": [],
  "task": {
    "title": "Posortuj liczby kubełkami",
    "instruction": "Użyj kubełków 0–4 i 5–9, by posortować podaną listę. Wypisz liczby oddzielone spacją.",
    "input": "8 1 7 2 1",
    "output": "1 1 2 7 8",
    "hint": "Wybierz kubełek jako x // 5. Zachowaj wszystkie powtórzenia.",
    "solution": "a = [8, 1, 7, 2, 1]\nkubelki = [[], []]\nfor x in a:\n    kubelki[x // 5].append(x)\nwynik = []\nfor kubel in kubelki:\n    wynik.extend(sorted(kubel))\nprint(*wynik)",
    "starter": "# Posortuj liczby kubełkami\n",
    "check": {
      "stdout": "1 1 2 7 8"
    }
  },
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "",
  "prereq": ""
} satisfies Lesson;
