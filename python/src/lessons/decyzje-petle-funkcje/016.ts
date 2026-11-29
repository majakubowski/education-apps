import type { Lesson } from '../../lesson';

export default {
  "id": "016",
  "cat": 1,
  "title": "if i else — pierwsza decyzja",
  "goal": "Sprawisz, że program wykona jedną z dwóch ścieżek.",
  "story": "Wyobraź sobie skrzyżowanie: jeśli światło jest zielone, idziesz, w przeciwnym razie czekasz. Program z if działa podobnie.",
  "steps": [
    "Najpierw sprawdź warunek po słowie if.",
    "Jeżeli warunek jest True, wykonaj wcięty blok.",
    "W przeciwnym wypadku wykonaj blok else.",
    "Po wyjściu z bloku program biegnie dalej."
  ],
  "code": "liczba = 7\nif liczba % 2 == 0:\n    print(\"parzysta\")\nelse:\n    print(\"nieparzysta\")",
  "output": "nieparzysta",
  "explain": [
    "7 % 2 daje 1, a więc warunek 1 == 0 jest fałszywy.",
    "Python pomija blok if i przechodzi do else.",
    "Wcięcie rozróżnia wnętrze obu bloków."
  ],
  "task": {
    "title": "Parzysta czy nie?",
    "input": "12",
    "output": "parzysta",
    "hint": "Wczytaj liczbę całkowitą i zastosuj resztę z dzielenia przez 2.",
    "harder": "Wypisz TAK, jeżeli liczba jest jednocześnie dodatnia i parzysta.",
    "instruction": "Wczytaj liczbę całkowitą. Za pomocą if/else wypisz „parzysta” dla liczby podzielnej przez 2 lub „nieparzysta” w przeciwnym razie.",
    "challenge": {
      "instruction": "Wczytaj liczbę całkowitą. Wypisz „TAK” tylko wtedy, gdy jest jednocześnie dodatnia i parzysta; w pozostałych przypadkach wypisz „NIE”.",
      "input": "4, -2, 3 (osobne uruchomienia)",
      "output": "TAK\nNIE\nNIE"
    },
    "solution": "n = int(input())\nif n % 2 == 0:\n    print(\"parzysta\")\nelse:\n    print(\"nieparzysta\")",
    "starter": "# Parzysta czy nie?\n",
    "check": {
      "stdout": "parzysta"
    },
    "stdin": [
      "12"
    ]
  },
  "adv": "",
  "visual": "decision",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Dopiero tutaj wcięcia stają się niezbędne: wiersz rozpoczynający się od if kończy się dwukropkiem, a polecenia należące do warunku mają zwykle cztery spacje wcięcia. Blok else również kończy się dwukropkiem i ma swój wcięty kod. Po powrocie do lewego marginesu program wykonuje kolejną instrukcję niezależnie od decyzji.",
  "trace": [
    [
      "liczba = 7",
      "Zmienna ma wartość 7."
    ],
    [
      "7 % 2 == 0",
      "Reszta to 1, więc odpowiedź to False."
    ],
    [
      "else",
      "Program wykonuje drugą gałąź."
    ],
    [
      "print(\"nieparzysta\")",
      "Na ekranie pojawia się „nieparzysta”."
    ]
  ]
} satisfies Lesson;
