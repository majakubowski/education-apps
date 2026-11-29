import type { Lesson } from '../../lesson';

export default {
  "id": "030",
  "cat": 2,
  "title": "Wycinki list i kopiowanie",
  "goal": "Wybierzesz fragment listy i unikniesz przypadkowej wspólnej referencji.",
  "story": "Jeśli dwóch uczniów patrzy na tę samą kartkę, poprawka jednego jest widoczna dla drugiego. Przypisanie b=a sprawia, że obie nazwy wskazują na tę samą listę. Wycinek a[:] tworzy nową, płytką kopię.",
  "steps": [
    "a[p:q] bierze indeksy od p do q-1",
    "a[::-1] odwraca kolejność",
    "b=a nie kopiuje listy",
    "b=a[:] daje niezależną płytką kopię"
  ],
  "code": "a = [10, 20, 30, 40]\nb = a[1:3]\nc = a[:] \nc[0] = 99\nprint(b)\nprint(a[0])",
  "output": "[20, 30]\n10",
  "explain": [
    "Indeksy 1 i 2 odpowiadają liczbom 20 i 30",
    "Kopia c może się zmienić bez zmiany a",
    "Płytka kopia nie kopiuje rekurencyjnie zagnieżdżonych obiektów"
  ],
  "task": {
    "title": "Z listy [1,2,3,4,5] wypisz elementy od indeksu 1 do 3",
    "input": "1 2 3 4 5",
    "output": "[2, 3, 4]",
    "hint": "b=a[:] daje niezależną płytką kopię",
    "harder": "[1,2,3][::-1] daje [3,2,1]",
    "instruction": "Utwórz listę [1,2,3,4,5]. Za pomocą wycinka wypisz nową listę zawierającą elementy o indeksach 1, 2 i 3.",
    "challenge": {
      "instruction": "Używając wycinka [::-1], utwórz odwróconą kopię listy [1,2,3]. Wypisz wynik.",
      "input": "[1,2,3]",
      "output": "[3, 2, 1]"
    },
    "solution": "a = [1, 2, 3, 4, 5]\nprint(a[1:4])",
    "starter": "# Z listy [1,2,3,4,5] wypisz elementy od indeksu 1 do 3\n",
    "check": {
      "stdout": "[2, 3, 4]"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Wycinek lista[a:b] obejmuje indeks a, ale nie b. Co ważne, lista[:] tworzy nową listę. Natomiast przypisanie kopia = lista nie tworzy kopii — obie nazwy wskazują na ten sam obiekt i zmiana przez jedną może być widoczna przez drugą."
} satisfies Lesson;
