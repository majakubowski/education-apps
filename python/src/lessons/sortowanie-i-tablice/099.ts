import type { Lesson } from '../../lesson';

export default {
  "id": "099",
  "title": "Sumy prefiksowe 2D (dwuwymiarowe) — prostokąty w tabeli",
  "goal": "Obliczysz sumę liczb z dowolnego prostokąta macierzy w stałym czasie.",
  "story": "Wyobraź sobie planszę z wartościami w kratkach. Kiedy pytania dotyczą wielu różnych prostokątów, dodawanie każdej kratki od początku jest powolne. Można wcześniej przygotować tabelę sum od lewego górnego rogu. Suma prostokąta to suma większego obszaru minus nadmiarowe pasy, z poprawką za podwójnie odjęty róg.",
  "steps": [
    "Przygotuj macierz prefiksową z dodatkowym zerowym wierszem i kolumną",
    "Dla każdej kratki dodaj wartość i prefiksy z góry oraz lewej, odejmij przekątne nakładanie",
    "Suma prostokąta to cztery odczyty z prefiksów",
    "Najpierw przećwicz na macierzy 2x2"
  ],
  "code": "a = [[1, 2], [3, 4]]\np = [[0]*3 for _ in range(3)]\nfor i in range(2):\n    for j in range(2):\n        p[i+1][j+1] = a[i][j]+p[i][j+1]+p[i+1][j]-p[i][j]\nprint(p[2][2] - p[0][2] - p[2][0] + p[0][0])",
  "output": "10",
  "explain": [
    "p[2][2] to suma czterech kratek: 1+2+3+4",
    "Prefiksy indeksujemy o 1 dalej, aby uniknąć osobnych warunków na brzegu",
    "Dla całej tablicy suma wynosi 10"
  ],
  "visual": "matrix",
  "library": "",
  "complexity": "O(w·k) przygotowania, O(1) na pytanie",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Suma całej planszy",
    "instruction": "Dla macierzy [[2,1],[4,3]] utwórz prefiksy 2D i wypisz sumę całego prostokąta.",
    "input": "2 1 / 4 3",
    "output": "10",
    "hint": "Zbuduj sumy 2D tak, by suma[i][j] oznaczała podsumowanie prostokąta od lewego górnego rogu do punktu (i−1,j−1).",
    "harder": "Dla macierzy [[2,1],[4,3]] oblicz sumę tylko drugiego wiersza.",
    "challenge": {
      "instruction": "Dla macierzy [[2,1],[4,3]] oblicz sumę tylko drugiego wiersza.",
      "input": "2 1 / 4 3, wiersz 2",
      "output": "7"
    },
    "solution": "a = [[2, 1], [4, 3]]\np = [[0]*3 for _ in range(3)]\nfor i in range(2):\n    for j in range(2):\n        p[i+1][j+1] = a[i][j]+p[i][j+1]+p[i+1][j]-p[i][j]\nprint(p[2][2] - p[0][2] - p[2][0] + p[0][0])",
    "starter": "# Suma całej planszy\n",
    "check": {
      "stdout": "10"
    }
  },
  "cat": 5,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
