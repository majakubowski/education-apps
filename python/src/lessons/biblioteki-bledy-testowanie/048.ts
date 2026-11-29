import type { Lesson } from '../../lesson';

export default {
  "id": "048",
  "cat": 3,
  "title": "math: pierwiastki, NWD (największy wspólny dzielnik) i zaokrąglenia",
  "goal": "Dobierzesz funkcję matematyczną do konkretnego problemu.",
  "story": "W zadaniach o długościach, dzielnikach i obliczeniach całkowitych warto od razu poznać math. math.sqrt(n) daje pierwiastek zmiennoprzecinkowy, a math.isqrt(n) — jego część całkowitą bez błędu zaokrąglenia. math.ceil i math.floor zaokrąglają w górę i w dół. math.gcd wyznacza największy wspólny dzielnik (NWD), a math.lcm — najmniejszą wspólną wielokrotność (NWW).",
  "steps": [
    "isqrt użyj do sprawdzania liczb pierwszych bez float",
    "ceil przy liczeniu pełnych paczek z ewentualną niepełną",
    "floor przy dzieleniu wartości na pełne jednostki",
    "gcd gdy szukasz wspólnego dzielnika",
    "factorial do policzenia silni"
  ],
  "code": "import math\nprint(math.ceil(17 / 5))\nprint(math.isqrt(99))\nprint(math.factorial(5))",
  "output": "4\n9\n120",
  "explain": [
    "17 przedmiotów mieści się w czterech paczkach po pięć",
    "isqrt(99) daje 9, bo 9² ≤ 99, a 10² > 99",
    "Silnia 5 to 1·2·3·4·5 = 120"
  ],
  "task": {
    "title": "Ile paczek?",
    "input": "23 przedmioty, 6 w paczce",
    "output": "4",
    "hint": "Użyj math.ceil(23/6).",
    "harder": "Dla liczb 48 i 60 wypisz NWD i NWW.",
    "instruction": "Oblicz, ile paczek o pojemności 6 potrzeba do spakowania 23 przedmiotów, przyjmując, że ostatnia paczka może być niepełna. Wykorzystaj math.ceil().",
    "challenge": {
      "instruction": "Za pomocą math.gcd() i math.lcm() wyznacz NWD i NWW liczb 48 oraz 60. Wypisz wyniki osobno.",
      "input": "48 i 60",
      "output": "12\n240"
    },
    "solution": "import math\n\nprint(math.ceil(23 / 6))",
    "starter": "# Ile paczek?\n",
    "check": {
      "stdout": "4"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "math",
  "level": "PRAKTYKA",
  "deeper": "Największy wspólny dzielnik (NWD) dwóch liczb to największa dodatnia liczba, przez którą obie dzielą się bez reszty. Najmniejsza wspólna wielokrotność (NWW) to najmniejsza dodatnia liczba będąca wielokrotnością obu. Poznasz również algorytm obliczania NWD bez gotowej biblioteki."
} satisfies Lesson;
