import type { Lesson } from '../../lesson';

export default {
  "id": "117",
  "title": "Programowanie dynamiczne (DP) na siatce — ile dróg prowadzi do celu?",
  "goal": "Zliczysz ścieżki na planszy, wykorzystując wyniki z sąsiednich kratek.",
  "story": "Robot może iść tylko w prawo lub w dół. Do każdej kratki można dojść wyłącznie z góry albo z lewej, więc liczba dróg do niej jest sumą dróg do obu tych sąsiadów. Zamiast wypisywać wszystkie trasy, budujemy tabelę odpowiedzi od narożnika początkowego. Tak działa tu programowanie dynamiczne (DP, od Dynamic Programming): wynik dla kolejnego pola zależy od wcześniej policzonych pól.",
  "steps": [
    "W pierwszej kratce ustaw 1 sposób dotarcia",
    "Przechodź przez planszę wiersz po wierszu",
    "Liczba sposobów do kratki to suma z góry i z lewej",
    "Kratki z przeszkodami mają zero sposobów",
    "Odczytaj ostatnią kratkę"
  ],
  "code": "w, h = 3, 3\ndp = [[0]*w for _ in range(h)]\ndp[0][0] = 1\nfor r in range(h):\n    for c in range(w):\n        if r == 0 and c == 0:\n            continue\n        dp[r][c] = (dp[r-1][c] if r else 0) + (dp[r][c-1] if c else 0)\nprint(dp[-1][-1])",
  "output": "6",
  "explain": [
    "Na dolny prawy róg siatki 3x3 prowadzi sześć różnych tras",
    "Nie przechowujemy tras, tylko ich liczby",
    "Każdą komórkę obliczamy raz"
  ],
  "visual": "matrix",
  "library": "",
  "complexity": "O(w·h) czasu i pamięci",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Mała plansza",
    "instruction": "Policz liczbę tras od lewego górnego do prawego dolnego rogu siatki 2x3, poruszając się tylko w prawo i w dół.",
    "input": "2 wiersze, 3 kolumny",
    "output": "3",
    "hint": "Dla każdej komórki liczbę dróg oblicz jako sumę dróg prowadzących z góry i z lewej (jeśli takie komórki istnieją).",
    "harder": "Policz liczbę tras na siatce 3x3, jeżeli środkowa kratka jest zablokowana.",
    "challenge": {
      "instruction": "Policz liczbę tras na siatce 3x3, jeżeli środkowa kratka jest zablokowana.",
      "input": "3x3, zablokowane (1,1)",
      "output": "2"
    },
    "solution": "w, h = 3, 2\ndp = [[0]*w for _ in range(h)]\ndp[0][0] = 1\nfor r in range(h):\n    for c in range(w):\n        if r == 0 and c == 0:\n            continue\n        dp[r][c] = (dp[r-1][c] if r else 0) + (dp[r][c-1] if c else 0)\nprint(dp[-1][-1])",
    "starter": "# Mała plansza\n",
    "check": {
      "stdout": "3"
    }
  },
  "cat": 6,
  "level": "ALGORITHMY",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
