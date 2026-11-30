import type { Lesson } from '../../lesson';

export default {
  "id": "139",
  "cat": 7,
  "title": "Drzewo Fenwicka: sumy z aktualizacjami",
  "goal": "Odpowiesz szybko na pytania o sumy, nawet gdy dane się zmieniają.",
  "story": "Zwykła suma prefiksowa jest świetna do odczytu niezmiennych danych, ale po zmianie jednej liczby trzeba przeliczyć wiele prefiksów. Fenwick przechowuje częściowe sumy w sprytnych blokach. Pozwala w czasie logarytmicznym aktualizować pojedynczy element oraz obliczać sumę prefiksową.",
  "steps": [
    "Zacznij z tablicą bit długości n+1",
    "Dla aktualizacji dodawaj delta i przesuwaj indeks przez i+=i&-i",
    "Dla odczytu sumy odejmuj i&-i od indeksu",
    "Suma [l,r] to pref(r)-pref(l−1)"
  ],
  "code": "n = 5\nbit = [0] * (n + 1)\n\ndef add(i, v):\n    while i <= n:\n        bit[i] += v\n        i += i & -i\n\ndef pref(i):\n    s = 0\n    while i > 0:\n        s += bit[i]\n        i -= i & -i\n    return s\nfor i, x in enumerate([2, 1, 3, 4, 5], 1):\n    add(i, x)\nprint(pref(3))",
  "output": "6",
  "explain": [
    "Pierwsze trzy wartości 2,1,3 sumują się do 6",
    "Fenwick przechowuje sumy odpowiednio dobranych przedziałów",
    "Skok i&-i pozwala przejść po niewielu węzłach"
  ],
  "task": {
    "title": "Suma prefiksu",
    "input": "1 2 3 4",
    "output": "6",
    "hint": "Zbuduj Fenwick dla czterech liczb i oblicz pref(3).",
    "harder": "Dodaj 5 do drugiego elementu i ponownie odczytaj wynik.",
    "instruction": "Zbuduj drzewo Fenwicka dla [1,2,3,4] (indeksy struktury od 1). Oblicz sumę pierwszych trzech elementów za pomocą pref(3).",
    "challenge": {
      "instruction": "W drzewie Fenwicka dla [1,2,3,4] zwiększ wartość drugiego elementu o 5. Oblicz sumę pierwszych trzech elementów po aktualizacji.",
      "input": "pierwotnie [1,2,3,4], zwiększ indeks 2 (1-based) o 5",
      "output": "11"
    },
    "solution": "n = 4\nbit = [0] * (n + 1)\n\ndef add(i, v):\n    while i <= n:\n        bit[i] += v\n        i += i & -i\n\ndef pref(i):\n    s = 0\n    while i > 0:\n        s += bit[i]\n        i -= i & -i\n    return s\nfor i, x in enumerate([1, 2, 3, 4], 1):\n    add(i, x)\nprint(pref(3))",
    "starter": "# Suma prefiksu\n",
    "check": {
      "stdout": "6"
    }
  },
  "adv": "",
  "visual": "prefix",
  "complexity": "O(log n) aktualizacja i zapytanie; O(n) pamięci",
  "library": "",
  "level": "ALGORITHMY",
  "deeper": "Drzewo Fenwicka przechowuje sumy wybranych fragmentów tablicy. Pozwala aktualizować jedną pozycję i obliczać sumę prefiksu w O(log n). W kodzie tej struktury indeksy zaczynają się od 1 — to celowy wybór, bo umożliwia skoki przez i & -i."
} satisfies Lesson;
