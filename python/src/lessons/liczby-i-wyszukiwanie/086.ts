import type { Lesson } from '../../lesson';

export default {
  "id": "086",
  "title": "Pierwiastek bez math.sqrt — metoda Herona",
  "goal": "Przybliżysz pierwiastek kwadratowy, poprawiając kolejne zgadywane wartości.",
  "story": "Jeśli x ma być pierwiastkiem z n, to x*x powinno być bliskie n. Metoda Herona bierze aktualne przybliżenie x i zastępuje je średnią z x oraz n/x. Ta prosta poprawka bardzo szybko zbliża się do właściwego wyniku, o ile n jest dodatnie.",
  "steps": [
    "Wybierz początkowe przybliżenie x>0",
    "Policz nowe x=(x+n/x)/2",
    "Powtarzaj kilka razy albo do uzyskania zadanej dokładności",
    "Sprawdź osobno n=0 i dane ujemne"
  ],
  "code": "n = 9.0\nx = n\nfor _ in range(8):\n    x = (x + n/x)/2\nprint(round(x, 4))",
  "output": "3.0",
  "explain": [
    "Zaczynamy od nieidealnego zgadywania x=9",
    "Każda poprawka średniej zmniejsza błąd",
    "Po kilku krokach uzyskujemy wartość bardzo bliską 3"
  ],
  "visual": "",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Pierwiastek z 16",
    "instruction": "Zastosuj metodę Herona do n=16 i wypisz wynik z dokładnością do 2 miejsc po przecinku.",
    "input": "n=16",
    "output": "4.00",
    "hint": "Weź początkowe przybliżenie i wielokrotnie zastępuj je średnią z x oraz n/x. Zakończ, gdy zmiana stanie się mała.",
    "harder": "Dla n=2 wypisz przybliżenie √2 do 3 miejsc po przecinku.",
    "challenge": {
      "instruction": "Dla n=2 wypisz przybliżenie √2 do 3 miejsc po przecinku.",
      "input": "n=2",
      "output": "1.414"
    },
    "solution": "n = 16.0\nx = n\nfor _ in range(8):\n    x = (x + n/x)/2\nprint(f\"{x:.2f}\")",
    "starter": "# Pierwiastek z 16\n",
    "check": {
      "stdout": "4.00"
    }
  },
  "cat": 4,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
