import type { Lesson } from '../../lesson';

export default {
  "id": "084",
  "cat": 4,
  "title": "Szybkie potęgowanie: mniej mnożeń",
  "goal": "Policzysz ogromne potęgi bez wykonywania wykładnika mnożeń.",
  "story": "Aby obliczyć 2^100, nie musisz mnożyć sto razy. Korzystamy z obserwacji, że potęgę z parzystym wykładnikiem można otrzymać przez podniesienie do kwadratu potęgi z wykładnikiem o połowę mniejszym. Iteracyjnie sprawdzamy bity wykładnika; gdy bit jest 1, mnożymy wynik przez bieżącą podstawę.",
  "steps": [
    "Ustaw wynik na 1",
    "Dopóki wykładnik jest dodatni, sprawdź jego parzystość",
    "Jeśli nieparzysty, pomnóż wynik przez podstawę",
    "Podnieś podstawę do kwadratu i podziel wykładnik przez 2",
    "Zakończ, gdy wykładnik wynosi zero"
  ],
  "code": "a, n = 3, 5\nwynik = 1\nwhile n > 0:\n    if n % 2 == 1:\n        wynik *= a\n    a *= a\n    n //= 2\nprint(wynik)",
  "output": "243",
  "explain": [
    "5 jest nieparzyste, więc wynik=3; podstawa=9, wykładnik=2",
    "2 jest parzyste, więc wynik pozostaje 3; podstawa=81, wykładnik=1",
    "1 jest nieparzyste, więc wynik=3*81=243"
  ],
  "task": {
    "title": "Szybko 2^10",
    "input": "2 10",
    "output": "1024",
    "hint": "Zastosuj algorytm z pętlą while.",
    "harder": "Dodaj % m po mnożeniach, by policzyć a^n mod m.",
    "instruction": "Wykorzystaj algorytm szybkiego potęgowania z pętlą while do obliczenia 2^10 bez wykonania dziesięciu oddzielnych mnożeń. Wypisz wynik.",
    "challenge": {
      "instruction": "Oblicz 3^13 modulo 7, używając szybkiego potęgowania i redukcji % 7 po każdym mnożeniu.",
      "input": "podstawa=3, wykładnik=13, modulo=7",
      "output": "3"
    },
    "solution": "a, n = 2, 10\nwynik = 1\nwhile n > 0:\n    if n % 2 == 1:\n        wynik *= a\n    a *= a\n    n //= 2\nprint(wynik)",
    "starter": "# Szybko 2^10\n",
    "check": {
      "stdout": "1024"
    }
  },
  "adv": "",
  "visual": "pow",
  "complexity": "O(log n) mnożeń",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "W szybkim potęgowaniu zamiast mnożyć podstawę n razy, podnosisz ją kolejno do kwadratu i wykorzystujesz bity wykładnika. Pozwala to obliczać nawet duże potęgi w liczbie kroków rosnącej jak logarytm wykładnika."
} satisfies Lesson;
