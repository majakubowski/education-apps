import type { Lesson } from '../../lesson';

export default {
  "id": "076",
  "cat": 4,
  "title": "Czy liczba jest pierwsza?",
  "goal": "Sprawdzisz, czy liczba ma dokładnie dwa dodatnie dzielniki.",
  "story": "Liczba pierwsza nie dzieli się bez reszty przez żadną liczbę poza 1 i sobą. Nie trzeba jednak sprawdzać wszystkich kandydatów do n−1: jeśli n ma dzielnik większy od pierwiastka, musi mieć drugi mniejszy. Wystarczy więc sprawdzać dzielniki do √n.",
  "steps": [
    "Dla n<2 zwróć False",
    "Zacznij od dzielnika 2",
    "Dopóki d*d<=n, sprawdzaj n%d",
    "Jeśli trafisz na dzielnik, zwróć False",
    "Jeśli nie znajdziesz żadnego, zwróć True"
  ],
  "code": "def pierwsza(n):\n    if n < 2: return False\n    d = 2\n    while d*d <= n:\n        if n % d == 0: return False\n        d += 1\n    return True\nprint(pierwsza(29))\nprint(pierwsza(30))",
  "output": "True\nFalse",
  "explain": [
    "29 nie dzieli się przez 2, 3, 4 ani 5",
    "30 dzieli się już przez 2, więc nie jest pierwsza",
    "Zatrzymujemy się na d*d>n"
  ],
  "task": {
    "title": "Pierwszość 97",
    "input": "97",
    "output": "TAK",
    "hint": "Zaimplementuj pierwsza(n) i wypisz TAK/NIE.",
    "harder": "Policz, ile liczb pierwszych jest w przedziale 1..100.",
    "instruction": "Napisz funkcję pierwsza(n), która sprawdza podzielność tylko do pierwiastka z n. Dla 97 wypisz „TAK”, jeśli jest pierwsza, w przeciwnym razie „NIE”.",
    "challenge": {
      "instruction": "Policz, ile liczb pierwszych należy do przedziału od 1 do 100 włącznie. Wypisz ich liczbę.",
      "input": "1..100",
      "output": "25"
    },
    "solution": "def pierwsza(n):\n    if n < 2: return False\n    d = 2\n    while d*d <= n:\n        if n % d == 0: return False\n        d += 1\n    return True\nprint(\"TAK\" if pierwsza(97) else \"NIE\")",
    "starter": "# Pierwszość 97\n",
    "check": {
      "stdout": "TAK"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "O(√n) czasu, O(1) pamięci",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "Liczba pierwsza to liczba całkowita większa od 1, która ma dokładnie dwa dodatnie dzielniki: 1 i samą siebie. Dlatego 0 i 1 nie są pierwsze. Aby sprawdzić, czy liczba jest pierwsza, wystarczy próbować dzielników nie większych niż jej pierwiastek."
} satisfies Lesson;
