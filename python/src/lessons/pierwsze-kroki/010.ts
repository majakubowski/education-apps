import type { Lesson } from '../../lesson';

export default {
  "id": "010",
  "cat": 0,
  "title": "Konwersje danych: int(), float(), str()",
  "goal": "Zamienisz tekst wejściowy na liczby i unikniesz błędów typów.",
  "story": "Jeśli w formularzu wpiszesz „25”, formularz przesyła znaki. Dopiero gdy program chce dodać tę wartość jako liczbę, musi ją zamienić na int lub float.",
  "steps": [
    "Najpierw pobierz wartość jako tekst za pomocą input().",
    "Zamień ją na int, jeżeli jest liczbą całkowitą.",
    "Zamień na float, jeżeli ma część ułamkową.",
    "Zamień liczbę na tekst funkcją str, gdy wymaga tego łączenie napisów."
  ],
  "code": "a = int(\"12\")\nb = int(\"8\")\nprint(a + b)\nprint(\"Wynik: \" + str(a + b))",
  "output": "20\nWynik: 20",
  "explain": [
    "int(\"12\") daje liczbę całkowitą 12.",
    "Bez konwersji \"12\" + \"8\" daje tekst \"128\", a nie 20.",
    "str jest przydatny przy łączeniu tekstów przez +."
  ],
  "task": {
    "title": "Suma dwóch liczb",
    "input": "12\n9",
    "output": "21",
    "hint": "Wczytaj dwa oddzielne wiersze, zamień obie wartości na int.",
    "harder": "Obsłuż także liczby ujemne.",
    "instruction": "Wczytaj dwie liczby całkowite, każdą w osobnym wierszu. Zamień tekst z input() na int, oblicz sumę i wypisz wynik.",
    "challenge": {
      "instruction": "Zmień program tak, aby poprawnie sumował także liczby ujemne. Sprawdź go na podanym przykładzie.",
      "input": "-12\n9",
      "output": "-3"
    },
    "solution": "a = int(input())\nb = int(input())\nprint(a + b)",
    "starter": "# Suma dwóch liczb\n",
    "check": {
      "stdout": "21"
    },
    "stdin": [
      "12",
      "9"
    ]
  },
  "adv": "int(\"12.5\") spowoduje ValueError. Do liczb ułamkowych wykorzystaj float.",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Najczęstsza pomyłka: input() zawsze daje napis. Dlatego przy dodawaniu liczb należy zapisać int(input()), a nie samo input(). Gdy użytkownik poda tekst, którego nie można zamienić na liczbę, Python zgłosi wyjątek. Obsługą takich sytuacji zajmiemy się później."
} satisfies Lesson;
