import type { Lesson } from '../../lesson';

export default {
  "id": "017",
  "cat": 1,
  "title": "elif i wiele możliwych decyzji",
  "goal": "Napiszesz program obsługujący więcej niż dwa warianty.",
  "story": "W szkole wynik 95 punktów oznacza inną ocenę niż 65. Nie wystarczą tylko dwie możliwości — potrzebna jest sekwencja pytań.",
  "steps": [
    "Sprawdzaj warunki od najbardziej szczegółowego lub najwyższego progu.",
    "Pierwszy prawdziwy warunek wybiera gałąź.",
    "elif sprawdza dodatkowe warianty.",
    "else obsługuje pozostałe przypadki."
  ],
  "code": "punkty = 76\nif punkty >= 90:\n    print(5)\nelif punkty >= 70:\n    print(4)\nelse:\n    print(3)",
  "output": "4",
  "explain": [
    "76 nie spełnia progu 90.",
    "76 spełnia próg 70, więc program wypisuje 4.",
    "Po znalezieniu pasującego elif program nie sprawdza else."
  ],
  "task": {
    "title": "Ocena",
    "input": "55",
    "output": "3",
    "hint": "Załóż progi: 90→5, 70→4, 50→3, poniżej 50→2.",
    "harder": "Sprawdź wyniki równe granicom: 50, 70, 90.",
    "instruction": "Wczytaj liczbę punktów od 0 do 100. Wypisz ocenę według progów: co najmniej 90→5, co najmniej 70→4, co najmniej 50→3, pozostałe→2.",
    "challenge": {
      "instruction": "Uruchom program dla trzech wartości leżących dokładnie na granicach progów. Zapisz, jaką ocenę otrzyma każda z nich.",
      "input": "50, 70, 90 (osobne uruchomienia)",
      "output": "3\n4\n5"
    },
    "solution": "punkty = int(input())\nif punkty >= 90:\n    print(5)\nelif punkty >= 70:\n    print(4)\nelif punkty >= 50:\n    print(3)\nelse:\n    print(2)",
    "starter": "# Ocena\n",
    "check": {
      "stdout": "3"
    },
    "stdin": [
      "55"
    ]
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
