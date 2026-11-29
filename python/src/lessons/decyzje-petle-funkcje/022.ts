import type { Lesson } from '../../lesson';

export default {
  "id": "022",
  "cat": 1,
  "title": "break, continue i pętle zagnieżdżone",
  "goal": "Poznasz dwa sposoby zmiany zwykłego przebiegu pętli i przeglądania siatki.",
  "story": "Jeżeli przeszukujesz szuflady i znalazłeś klucz, przestajesz szukać — break. Jeśli szuflada jest pusta i przechodzisz do następnej — continue.",
  "steps": [
    "break kończy najbliższą pętlę.",
    "continue pomija pozostałe instrukcje bieżącego obiegu.",
    "Pętla wewnątrz pętli pozwala przechodzić po wierszach i kolumnach.",
    "Zwróć uwagę, że break kończy tylko pętlę, w której wystąpił."
  ],
  "code": "for x in range(1, 7):\n    if x == 2:\n        continue\n    if x == 5:\n        break\n    print(x)",
  "output": "1\n3\n4",
  "explain": [
    "Przy x=2 pomijamy wyświetlanie.",
    "Przy x=5 kończymy pętlę.",
    "Wartość 6 nie jest już sprawdzana."
  ],
  "task": {
    "title": "Pierwsza wielokrotność 7",
    "input": "1 20",
    "output": "7",
    "hint": "Wypisz pierwszą liczbę podzielną przez 7 w przedziale 1–20; przerwij pętlę po jej znalezieniu.",
    "harder": "Wyświetl tabliczkę mnożenia 1–5 przy użyciu dwóch pętli for.",
    "instruction": "Przeglądaj liczby całkowite od 1 do 20. Wypisz pierwszą liczbę podzielną przez 7 i zakończ przeglądanie instrukcją break.",
    "challenge": {
      "instruction": "Za pomocą dwóch pętli for wypisz tabliczkę mnożenia od 1 do 3. W każdym wierszu wypisz trzy wyniki mnożenia, rozdzielone spacją.",
      "input": "liczby 1, 2, 3 dla wierszy i kolumn",
      "output": "1 2 3\n2 4 6\n3 6 9"
    },
    "solution": "for x in range(1, 21):\n    if x % 7 == 0:\n        print(x)\n        break",
    "starter": "# Pierwsza wielokrotność 7\n",
    "check": {
      "stdout": "7"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "break kończy tylko najbliższą pętlę, a nie cały program. continue nie kończy pętli — przechodzi od razu do kolejnego obiegu. Jeśli w środku jednej pętli jest druga, łatwo o pomyłkę, dlatego warto rozpisać kolejne wartości liczników."
} satisfies Lesson;
