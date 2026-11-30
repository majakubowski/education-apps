import type { Lesson } from '../../lesson';

export default {
  "id": "029",
  "cat": 2,
  "title": "Przechodzenie po liście: for, enumerate(), zip()",
  "goal": "Poznasz wartości i pozycje elementów podczas przeglądania kolekcji.",
  "story": "Przy sprawdzaniu kartkówek interesują nas czasem same oceny, a czasem również numer ucznia. enumerate automatycznie dostarcza numer, a zip łączy pasujące do siebie elementy dwóch list.",
  "steps": [
    "for x in lista bierze kolejne wartości",
    "enumerate(lista) daje indeks i wartość",
    "zip(a,b) daje pary z obu list",
    "Zwróć uwagę, że zip kończy na krótszej liście"
  ],
  "code": "oceny = [4, 5, 3]\nfor i, x in enumerate(oceny, start=1):\n    print(i, x)",
  "output": "1 4\n2 5\n3 3",
  "explain": [
    "start=1 służy do wyświetlania ludzkich numerów, choć indeksy listy nadal zaczynają się od 0",
    "i i x są rozpakowywane z pary",
    "Każde przejście pętli wypisuje jedną ocenę"
  ],
  "task": {
    "title": "Dla listy [8,6] wypisz numer i wartość każdej pozycji",
    "input": "8 6",
    "output": "1 8\n2 6",
    "hint": "Zwróć uwagę, że zip kończy na krótszej liście",
    "harder": "zip([1,2],[3,4]) daje pary (1,3) i (2,4)",
    "instruction": "Utwórz listę [8,6]. Użyj enumerate(..., start=1), aby wypisać numer porządkowy i wartość każdej pozycji w osobnym wierszu.",
    "challenge": {
      "instruction": "Połącz dwie listy [1,2] i [3,4] za pomocą zip(). Wypisz otrzymane pary, każdą w osobnym wierszu.",
      "input": "[1,2] oraz [3,4]",
      "output": "(1, 3)\n(2, 4)"
    },
    "solution": "oceny = [8, 6]\nfor i, x in enumerate(oceny, start=1):\n    print(i, x)",
    "starter": "# Dla listy [8,6] wypisz numer i wartość każdej pozycji\n",
    "check": {
      "stdout": "1 8\n2 6"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
