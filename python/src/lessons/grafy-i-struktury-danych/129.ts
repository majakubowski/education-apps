import type { Lesson } from '../../lesson';

export default {
  "id": "129",
  "title": "Kolejka monotoniczna — maksimum w ruchomym oknie",
  "goal": "Policzysz maksima wielu sąsiednich fragmentów bez każdorazowego skanowania całego okna.",
  "story": "Masz pomiary temperatury z kolejnych dni. Chcesz znać maksimum dla każdego okresu trzech dni. Naiwna metoda wielokrotnie porównuje te same wartości. Kolejka monotoniczna przechowuje indeksy potencjalnych maksimów w kolejności malejących wartości i wyrzuca te, które wyszły poza okno.",
  "steps": [
    "Usuń z początku indeksy, które są już poza aktualnym oknem",
    "Usuń z końca indeksy wartości nie większych od aktualnej",
    "Dodaj bieżący indeks",
    "Gdy okno ma pełny rozmiar, maksimum jest pod indeksem z początku kolejki"
  ],
  "code": "from collections import deque\na = [1, 3, 2, 5]\nk = 2\nq, wyniki = deque(), []\nfor i,x in enumerate(a):\n    while q and q[0] <= i-k:\n        q.popleft()\n    while q and a[q[-1]] <= x:\n        q.pop()\n    q.append(i)\n    if i >= k-1:\n        wyniki.append(a[q[0]])\nprint(wyniki)",
  "output": "[3, 3, 5]",
  "explain": [
    "Okna długości 2 to [1,3], [3,2], [2,5]",
    "Ich maksima wynoszą 3, 3 i 5",
    "W kolejce zostają tylko kandydaci, którzy mogą być największym elementem któregoś następnego okna"
  ],
  "visual": "queue",
  "library": "collections",
  "complexity": "O(n) czasu, O(k) pamięci",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Maksima okien",
    "instruction": "Dla [4,1,3] i k=2 wypisz maksima kolejnych okien.",
    "input": "4 1 3; k=2",
    "output": "[4, 3]",
    "hint": "Utrzymuj w deque indeksy elementów w kolejności malejących wartości. Usuwaj indeksy poza bieżącym oknem.",
    "harder": "Dla [2,5,1,6] i k=3 wypisz maksima okien.",
    "challenge": {
      "instruction": "Dla [2,5,1,6] i k=3 wypisz maksima okien.",
      "input": "2 5 1 6; k=3",
      "output": "[5, 6]"
    },
    "solution": "from collections import deque\na = [4, 1, 3]\nk = 2\nq, wyniki = deque(), []\nfor i,x in enumerate(a):\n    while q and q[0] <= i-k:\n        q.popleft()\n    while q and a[q[-1]] <= x:\n        q.pop()\n    q.append(i)\n    if i >= k-1:\n        wyniki.append(a[q[0]])\nprint(wyniki)",
    "starter": "# Maksima okien\n",
    "check": {
      "stdout": "[4, 3]"
    }
  },
  "cat": 7,
  "level": "ALGORITHMY",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
