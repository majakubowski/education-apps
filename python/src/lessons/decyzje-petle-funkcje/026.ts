import type { Lesson } from '../../lesson';

export default {
  "id": "026",
  "cat": 1,
  "title": "Rekurencja od podstaw: funkcja może wywołać siebie",
  "goal": "Zobaczysz, jak funkcja rozwiązuje coraz mniejszy problem i kiedy przestaje się wywoływać.",
  "story": "Wyobraź sobie stos pudełek: otwierasz pierwsze, a w środku znajdujesz mniejsze, i tak dalej. Rekurencja działa podobnie — funkcja wywołuje samą siebie, ale za każdym razem otrzymuje prostszy przypadek. Musi istnieć moment zatrzymania, zwany warunkiem bazowym. Bez niego program będzie wywoływał funkcję w nieskończoność, aż Python zgłosi błąd.",
  "steps": [
    "Zdecyduj, jaki jest najprostszy przypadek, którego wynik już znasz.",
    "W tym przypadku natychmiast zwróć wynik przez return.",
    "W pozostałych przypadkach sprowadź problem do mniejszego, na przykład z n do n−1.",
    "Gdy najmniejsze wywołanie zwróci wynik, wcześniejsze wywołania zakończą swoje obliczenia."
  ],
  "code": "def suma_do(n):\n    if n == 0:\n        return 0\n    return n + suma_do(n - 1)\n\nprint(suma_do(3))",
  "output": "6",
  "explain": [
    "suma_do(3) potrzebuje wyniku 3 + suma_do(2).",
    "suma_do(2) potrzebuje 2 + suma_do(1), a suma_do(1) potrzebuje 1 + suma_do(0).",
    "suma_do(0) zwraca 0 — to koniec schodzenia w głąb.",
    "Program wraca kolejno z wynikami 1, 3 i 6."
  ],
  "task": {
    "title": "Suma od 1 do 4",
    "instruction": "Utwórz rekurencyjną funkcję suma_do(n), która zwraca sumę liczb od 1 do n. Dla n = 0 powinna zwracać 0. Wypisz suma_do(4).",
    "input": "n = 4",
    "output": "10",
    "hint": "Przy n == 0 zwróć 0. W innym przypadku zwróć n + suma_do(n - 1).",
    "challenge": {
      "instruction": "Prześledź na papierze wszystkie wywołania funkcji suma_do(2). Wypisz wynik i liczbę wywołań (łącznie z bazowym n = 0), oddzielone spacją.",
      "input": "n = 2",
      "output": "3 3"
    },
    "solution": "def suma_do(n):\n    if n == 0:\n        return 0\n    return n + suma_do(n - 1)\n\nprint(suma_do(4))",
    "starter": "# Suma od 1 do 4\n",
    "check": {
      "stdout": "10"
    }
  },
  "adv": "Na początku korzystaj z rekurencji tylko na małych liczbach. Duża głębokość wywołań może przekroczyć limit Pythona. W kolejnych działach poznasz sposoby iteracyjne.",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "prereq": "Lekcje 020–021: funkcja i return.",
  "trace": [
    [
      "suma_do(3)",
      "Czekamy na 3 + suma_do(2)."
    ],
    [
      "suma_do(2)",
      "Czekamy na 2 + suma_do(1)."
    ],
    [
      "suma_do(1)",
      "Czekamy na 1 + suma_do(0)."
    ],
    [
      "suma_do(0)",
      "Zwracamy 0 i rozpoczynamy powrót."
    ],
    [
      "Powrót",
      "Otrzymujemy kolejno 1, potem 3 i na końcu 6."
    ]
  ]
} satisfies Lesson;
