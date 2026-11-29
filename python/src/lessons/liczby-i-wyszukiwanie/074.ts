import type { Lesson } from '../../lesson';

export default {
  "id": "074",
  "cat": 4,
  "title": "NWD (największy wspólny dzielnik): algorytm Euklidesa",
  "goal": "Znajdziesz największy wspólny dzielnik bez sprawdzania wszystkich dzielników.",
  "story": "Masz wstążki o długości 48 i 18 cm i chcesz pociąć je na możliwie długie, równe kawałki bez reszty. Szukasz największego wspólnego dzielnika, w skrócie NWD. Algorytm Euklidesa wykorzystuje prostą własność: wspólne dzielniki dwóch liczb nie zmieniają się po zastąpieniu większej przez resztę dzielenia przez mniejszą.",
  "steps": [
    "Zacznij od pary a,b",
    "Oblicz resztę r=a%b",
    "Zastąp parę przez b,r",
    "Powtarzaj, aż b będzie zerem",
    "Ostatnia niezerowa liczba to NWD"
  ],
  "code": "a, b = 48, 18\nwhile b != 0:\n    a, b = b, a % b\nprint(a)",
  "output": "6",
  "explain": [
    "48 % 18 = 12, więc nowa para to (18,12)",
    "18 % 12 = 6, nowa para (12,6)",
    "12 % 6 = 0, więc wynik to 6"
  ],
  "task": {
    "title": "Wspólny dzielnik",
    "input": "72 30",
    "output": "6",
    "hint": "Przepisz pętlę Euklidesa i sprawdź, ile razy wykona się dla 72,30.",
    "harder": "Policz NWW(a,b)=a//NWD(a,b)*b.",
    "instruction": "Zastosuj algorytm Euklidesa do liczb 72 i 30. Wypisz NWD tych liczb (nie liczbę przebiegów pętli).",
    "challenge": {
      "instruction": "Napisz funkcję NWW(a,b) wykorzystującą algorytm Euklidesa do obliczenia NWD. Wypisz NWW dla podanych liczb.",
      "input": "a=72, b=30",
      "output": "360"
    },
    "solution": "a, b = 72, 30\nwhile b != 0:\n    a, b = b, a % b\nprint(a)",
    "starter": "# Wspólny dzielnik\n",
    "check": {
      "stdout": "6"
    }
  },
  "adv": "",
  "visual": "euclid",
  "complexity": "O(log min(a,b))",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
