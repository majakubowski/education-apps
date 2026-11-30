import type { Lesson } from '../../lesson';

export default {
  "id": "068",
  "cat": 4,
  "title": "Minimum i maksimum: jedno przejście po danych",
  "goal": "Znajdziesz skrajne wartości także wśród liczb ujemnych.",
  "story": "Wyobraź sobie konkurs, w którym chcesz poznać najlepszy wynik. Przeglądasz wyniki kolejno i trzymasz w pamięci najlepszy dotychczas. Bardzo ważne jest poprawne rozpoczęcie: jako pierwszy kandydat służy pierwszy element listy, a nie zero — lista może zawierać wyłącznie liczby ujemne.",
  "steps": [
    "Przyjmij pierwszy element jako wynik początkowy",
    "Dla każdego kolejnego elementu porównaj go z wynikiem",
    "Zastąp wynik, jeśli element jest większy",
    "Po przetworzeniu całej listy wypisz maksimum"
  ],
  "code": "a = [-8, -3, -12]\nnaj = a[0]\nfor x in a[1:]:\n    if x > naj:\n        naj = x\nprint(naj)",
  "output": "-3",
  "explain": [
    "Zaczynamy od -8",
    "Wartość -3 jest większa, więc staje się nowym maksimum",
    "-12 jest mniejsze i nie zmienia wyniku"
  ],
  "task": {
    "title": "Maksimum temperatur",
    "input": "-5 -9 -2 -7",
    "output": "-2",
    "hint": "Nie ustawiaj maksimum na 0 — zacznij od pierwszej liczby.",
    "harder": "Znajdź jednocześnie minimum i maksimum.",
    "instruction": "Dla listy podanych temperatur, także ujemnych, znajdź największą wartość w jednym przejściu. Nie ustawiaj początkowego maksimum na zero.",
    "challenge": {
      "instruction": "Dla tej samej listy znajdź w jednym przejściu zarówno minimum, jak i maksimum. Wypisz je oddzielone spacją.",
      "input": "-5 -9 -2 -7",
      "output": "-9 -2"
    },
    "solution": "a = [-5, -9, -2, -7]\nnaj = a[0]\nfor x in a[1:]:\n    if x > naj:\n        naj = x\nprint(naj)",
    "starter": "# Maksimum temperatur\n",
    "check": {
      "stdout": "-2"
    }
  },
  "adv": "",
  "visual": "accumulator",
  "complexity": "O(n) czasu, O(1) dodatkowej pamięci",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
