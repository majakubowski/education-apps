import type { Lesson } from '../../lesson';

export default {
  "id": "075",
  "cat": 4,
  "title": "NWW: najmniejsza wspólna wielokrotność",
  "goal": "Znajdziesz pierwszy wspólny moment powtarzających się zdarzeń.",
  "story": "Dwa autobusy przyjeżdżają co 12 i co 18 minut. Jeśli teraz odjechały jednocześnie, kiedy znów pojawią się razem? Potrzebujemy najmniejszej wspólnej wielokrotności (NWW), czyli najmniejszej dodatniej liczby podzielnej przez oba odstępy. Związek z największym wspólnym dzielnikiem (NWD) pozwala obliczyć ją szybko: NWW(a,b)=|a·b|/NWD(a,b).",
  "steps": [
    "Zrozum, że NWW jest wielokrotnością obu liczb",
    "Wyznacz NWD algorytmem Euklidesa lub math.gcd",
    "Oblicz a//nwd*b dla dodatnich liczb",
    "Sprawdź wynik na małym przykładzie"
  ],
  "code": "from math import gcd\na, b = 12, 18\nprint(a // gcd(a, b) * b)",
  "output": "36",
  "explain": [
    "NWD(12,18) wynosi 6",
    "12//6*18 = 36",
    "36 jest pierwszą wspólną dodatnią wielokrotnością 12 i 18"
  ],
  "task": {
    "title": "Wspólny odjazd",
    "input": "8 14",
    "output": "56",
    "hint": "Wyznacz NWD i oblicz NWW.",
    "harder": "Znajdź NWW trzech liczb, łącząc wynik kolejno.",
    "instruction": "Dla dwóch rozkładów jazdy: autobus A odjeżdża co 8 minut, autobus B co 14 minut. Oblicz, po ilu minutach ich odjazdy znowu się pokryją, zakładając wspólny odjazd w chwili 0.",
    "challenge": {
      "instruction": "Oblicz NWW trzech dodatnich liczb, kolejno łącząc NWW pierwszych dwóch z trzecią liczbą.",
      "input": "4 6 10",
      "output": "60"
    },
    "solution": "from math import gcd\na, b = 8, 14\nprint(a // gcd(a, b) * b)",
    "starter": "# Wspólny odjazd\n",
    "check": {
      "stdout": "56"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "Złożoność zdominowana przez NWD: O(log min(a,b))",
  "library": "math",
  "level": "PRAKTYKA"
} satisfies Lesson;
