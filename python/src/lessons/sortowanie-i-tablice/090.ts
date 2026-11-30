import type { Lesson } from '../../lesson';

export default {
  "id": "090",
  "cat": 5,
  "title": "Sortowanie przez wybór: szukaj najmniejszego",
  "goal": "Zrozumiesz, jak budować posortowaną część tablicy od lewej.",
  "story": "Wyobraź sobie nieuporządkowane książki. Najpierw wybierasz najcieńszą i odkładasz na pierwszą pozycję. Potem z pozostałych wybierasz kolejną. W ten sposób rośnie gotowy fragment po lewej. Algorytm sortowania przez wybór wykonuje mało zamian, ale nadal dużo porównań.",
  "steps": [
    "Dla pozycji i znajdź indeks najmniejszego elementu od i do końca",
    "Zamień znaleziony element z a[i]",
    "Zwiększ i o jeden",
    "Ukończ, kiedy wszystkie pozycje są gotowe"
  ],
  "code": "a = [4, 1, 3, 2]\nfor i in range(len(a)):\n    k = i\n    for j in range(i+1, len(a)):\n        if a[j] < a[k]: k = j\n    a[i], a[k] = a[k], a[i]\nprint(a)",
  "output": "[1, 2, 3, 4]",
  "explain": [
    "Najpierw wybieramy 1 i zamieniamy z 4",
    "Potem w pozostałej części [4,3,2] wybieramy 2",
    "Po każdej rundzie gotowy prefiks jest o jeden element dłuższy"
  ],
  "task": {
    "title": "Selekcja",
    "input": "5 2 4 1",
    "output": "1 2 4 5",
    "hint": "Korzystaj z indeksu najmniejszego elementu.",
    "harder": "Policz łączną liczbę porównań dla n=5.",
    "instruction": "Posortuj rosnąco listę [5,2,4,1] algorytmem przez wybór: w każdej iteracji znajdź najmniejszy element nieposortowanej części i zamień go na właściwe miejsce.",
    "challenge": {
      "instruction": "Dla sortowania przez wybór policz, ile porównań elementów wykonuje klasyczna implementacja na liście pięciu liczb (bez dodatkowych porównań pomocniczych).",
      "input": "n=5",
      "output": "10"
    },
    "solution": "a = [5, 2, 4, 1]\nfor i in range(len(a)):\n    k = i\n    for j in range(i+1, len(a)):\n        if a[j] < a[k]: k = j\n    a[i], a[k] = a[k], a[i]\nprint(*a)",
    "starter": "# Selekcja\n",
    "check": {
      "stdout": "1 2 4 5"
    }
  },
  "adv": "",
  "visual": "selection",
  "complexity": "O(n²) czasu, O(1) pamięci",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
