import type { Lesson } from '../../lesson';

export default {
  "id": "154",
  "cat": 8,
  "title": "Geometria: orientacja trzech punktów",
  "goal": "Sprawdzisz, po której stronie odcinka znajduje się punkt.",
  "story": "Na mapie znasz punkty A i B wyznaczające kierunek drogi oraz punkt C. Pytasz, czy C leży po lewej, po prawej czy dokładnie na prostej. Iloczyn wektorowy w 2D daje wartość dodatnią, ujemną albo zero. To podstawa badania przecięć odcinków oraz otoczki wypukłej.",
  "steps": [
    "Zbuduj wektor AB=(bx−ax,by−ay)",
    "Zbuduj AC=(cx−ax,cy−ay)",
    "Oblicz ABx*ACy−ABy*ACx",
    "Dodatni wynik oznacza skręt w lewo, ujemny w prawo, zero współliniowość"
  ],
  "code": "A = (0, 0)\nB = (2, 0)\nC = (1, 3)\nwartosc = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])\nprint(wartosc)",
  "output": "6",
  "explain": [
    "AB jest poziomy o długości 2",
    "AC ma składową pionową 3",
    "Iloczyn wektorowy wynosi 2·3=6, więc punkt C leży po lewej stronie AB"
  ],
  "task": {
    "title": "Orientacja punktów",
    "input": "A=(0,0), B=(2,0), C=(1,-1)",
    "output": "-2",
    "hint": "Podstaw współrzędne do wzoru.",
    "harder": "Sprawdź współliniowość i przecięcie dwóch odcinków.",
    "instruction": "Dla punktów A=(0,0), B=(2,0), C=(1,-1) oblicz wyznacznik (Bx−Ax)(Cy−Ay) − (By−Ay)(Cx−Ax). Wypisz liczbę otrzymaną ze wzoru.",
    "challenge": {
      "instruction": "Dla punktów A=(0,0), B=(2,2), C=(3,3) sprawdź, czy są współliniowe. Wypisz „TAK” dla wyznacznika równego zero, inaczej „NIE”.",
      "input": "A=(0,0), B=(2,2), C=(3,3)",
      "output": "TAK"
    },
    "solution": "A = (0, 0)\nB = (2, 0)\nC = (1, -1)\nwartosc = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])\nprint(wartosc)",
    "starter": "# Orientacja punktów\n",
    "check": {
      "stdout": "-2"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "O(1)",
  "library": "",
  "level": "OLIMPIADA"
} satisfies Lesson;
