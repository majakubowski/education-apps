import type { Lesson } from '../../lesson';

export default {
  "id": "092",
  "cat": 5,
  "title": "Sortowanie przez scalanie: połącz dwa uporządkowane fragmenty",
  "goal": "Zrozumiesz ideę dziel i zwyciężaj na posortowanych listach.",
  "story": "Dwa gotowe, uporządkowane stosy kartek można połączyć w jeden bez ponownego sortowania wszystkiego. Patrzymy na najmniejszy element każdego stosu i wybieramy mniejszy. Kiedy jeden stos się skończy, dopisujemy resztę drugiego. Scalanie jest sercem Merge Sort.",
  "steps": [
    "Przygotuj dwa posortowane fragmenty",
    "Ustaw wskaźnik na początku każdego",
    "Porównaj wskazywane wartości",
    "Przenieś mniejszą do wyniku i przesuń odpowiedni wskaźnik",
    "Dopisz pozostałe elementy"
  ],
  "code": "a, b = ([1, 4, 7], [2, 3, 8])\ni = j = 0\nc = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        c.append(a[i])\n        i += 1\n    else:\n        c.append(b[j])\n        j += 1\nc.extend(a[i:])\nc.extend(b[j:])\nprint(c)",
  "output": "[1, 2, 3, 4, 7, 8]",
  "explain": [
    "Porównujemy 1 i 2: wybieramy 1",
    "Potem 4 i 2: wybieramy 2",
    "Następnie 4 i 3: wybieramy 3",
    "Gdy jeden fragment się skończy, dopisujemy resztę"
  ],
  "task": {
    "title": "Połącz dwie listy",
    "input": "1 5 / 2 3 4",
    "output": "1 2 3 4 5",
    "hint": "Wskaźniki i oraz j przesuwają się niezależnie.",
    "harder": "Co stanie się z równymi wartościami, gdy użyjesz <=?",
    "instruction": "Połącz dwie już posortowane listy [1,5] i [2,3,4] w jedną posortowaną listę. Użyj dwóch wskaźników, nie sortuj wyniku od początku.",
    "challenge": {
      "instruction": "Scal dwa posortowane zbiory elementów o tej samej wartości, przechowując przy wartości także etykietę źródła. Przy warunku <= wybieraj najpierw element lewej listy. Wypisz etykiety źródła w kolejności scalenia.",
      "input": "lewa=[(2,\"L\")], prawa=[(2,\"P\")]",
      "output": "L P"
    },
    "solution": "a, b = ([1, 5], [2, 3, 4])\ni = j = 0\nc = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        c.append(a[i])\n        i += 1\n    else:\n        c.append(b[j])\n        j += 1\nc.extend(a[i:])\nc.extend(b[j:])\nprint(*c)",
    "starter": "# Połącz dwie listy\n",
    "check": {
      "stdout": "1 2 3 4 5"
    }
  },
  "adv": "",
  "visual": "merge",
  "complexity": "O(n+m) czasu i pamięci",
  "library": "",
  "level": "PRAKTYKA",
  "trace": [
    [
      "Początek",
      "Porównujemy 1 z 2, do wyniku trafia 1."
    ],
    [
      "Następnie",
      "Porównujemy 4 z 2, trafia 2."
    ],
    [
      "Dalej",
      "Porównujemy 4 z 3, trafia 3."
    ],
    [
      "Potem",
      "Trafiają 4, 7, a po wyczerpaniu lewej listy pozostałe 8."
    ]
  ],
  "prereq": "Lekcje 023–026: listy, indeksy i wycinki."
} satisfies Lesson;
