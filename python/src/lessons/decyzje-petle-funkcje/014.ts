import type { Lesson } from '../../lesson';

export default {
  "id": "014",
  "cat": 1,
  "title": "Porównania: ==, !=, <, <=, >, >=",
  "goal": "Nauczysz się tworzyć pytania o liczby i inne wartości.",
  "story": "Gdy kontroler biletów sprawdza wiek, potrzebuje odpowiedzi tak albo nie. Porównanie zwraca True lub False, czyli wartość logiczną.",
  "steps": [
    "== pyta, czy dwie wartości są równe.",
    "!= sprawdza, czy są różne.",
    "<, <=, > i >= porównują wielkości.",
    "Użyj wyniku porównania w dalszej części programu."
  ],
  "code": "wiek = 17\nprint(wiek >= 18)\nprint(wiek == 17)\nprint(wiek != 17)",
  "output": "False\nTrue\nFalse",
  "explain": [
    "17 nie jest co najmniej 18, więc pierwszy wynik to False.",
    "== to porównanie, nie przypisanie.",
    "!= oznacza „różne od”."
  ],
  "task": {
    "title": "Sprawdź granicę",
    "input": "18",
    "output": "True",
    "hint": "Wczytaj wiek i wypisz wynik sprawdzenia, czy wiek >= 18.",
    "harder": "Sprawdź, czy liczba należy do przedziału od 10 do 20 włącznie.",
    "instruction": "Wczytaj wiek jako liczbę całkowitą i wypisz True, jeżeli ma co najmniej 18 lat, w przeciwnym razie False.",
    "challenge": {
      "instruction": "Wczytaj liczbę całkowitą i wypisz True, jeżeli należy do przedziału od 10 do 20 włącznie. Sprawdź podane trzy wartości.",
      "input": "9, 10 i 20 (uruchom osobno dla każdej)",
      "output": "False\nTrue\nTrue"
    },
    "solution": "wiek = int(input())\nprint(wiek >= 18)",
    "starter": "# Sprawdź granicę\n",
    "check": {
      "stdout": "True"
    },
    "stdin": [
      "18"
    ]
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Uwaga: pojedyncze = służy do przypisywania wartości, a podwójne == do porównywania. Python rozróżnia te zapisy. Większość pytań logicznych daje odpowiedź True albo False, którą można wykorzystać w instrukcji if."
} satisfies Lesson;
