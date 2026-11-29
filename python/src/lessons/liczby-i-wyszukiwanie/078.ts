import type { Lesson } from '../../lesson';

export default {
  "id": "078",
  "cat": 4,
  "title": "Rozkład na czynniki pierwsze",
  "goal": "Rozbijesz dodatnią liczbę na iloczyn liczb pierwszych.",
  "story": "Liczba 60 jest zbudowana z czynników 2·2·3·5. Żeby je znaleźć, kolejno dzielimy liczbę przez najmniejszy możliwy dzielnik, dopóki jest podzielna. Dzięki temu zyskujemy informacje o dzielnikach, liczbie dzielników i potęgach liczb pierwszych.",
  "steps": [
    "Zacznij od d=2",
    "Dopóki n%d==0, zapisz d i podziel n przez d",
    "Gdy n nie dzieli się przez d, zwiększ d",
    "Skończ, gdy d*d>n",
    "Jeśli n>1, to ostatni czynnik pierwszy"
  ],
  "code": "n = 60\nd = 2\nczynniki = []\nwhile d*d <= n:\n    while n % d == 0:\n        czynniki.append(d)\n        n //= d\n    d += 1\nif n > 1: czynniki.append(n)\nprint(czynniki)",
  "output": "[2, 2, 3, 5]",
  "explain": [
    "60 dzieli się dwa razy przez 2",
    "Pozostałe 15 dzieli się przez 3 i zostaje 5",
    "5 jest końcowym czynnikiem pierwszym"
  ],
  "task": {
    "title": "Czynniki liczby 84",
    "input": "84",
    "output": "2 2 3 7",
    "hint": "Wypisz wszystkie czynniki pierwsze rosnąco.",
    "harder": "Policz liczbę różnych czynników.",
    "instruction": "Rozłóż liczbę 84 na czynniki pierwsze. Wypisz je niemalejąco, zachowując wielokrotne wystąpienia tego samego czynnika.",
    "challenge": {
      "instruction": "Rozłóż liczbę 84 na czynniki pierwsze i policz, ile różnych liczb pierwszych pojawia się w rozkładzie.",
      "input": "84 = 2×2×3×7",
      "output": "3"
    },
    "solution": "n = 84\nd = 2\nczynniki = []\nwhile d*d <= n:\n    while n % d == 0:\n        czynniki.append(d)\n        n //= d\n    d += 1\nif n > 1: czynniki.append(n)\nprint(*czynniki)",
    "starter": "# Czynniki liczby 84\n",
    "check": {
      "stdout": "2 2 3 7"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "O(√n) w prostym wariancie",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
