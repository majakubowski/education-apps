import type { Lesson } from '../../lesson';

export default {
  "id": "031",
  "cat": 2,
  "title": "Krotki i rozpakowywanie wartości",
  "goal": "Poznasz tuple i jednoczesne przypisywanie kilku wartości.",
  "story": "Współrzędne punktu (x,y) zwykle mają być rozpatrywane jako para. Krotka przechowuje uporządkowany zestaw wartości, którego elementów nie zmieniamy przez indeks.",
  "steps": [
    "Krotkę zapisujemy zwykle jako (x,y)",
    "Możesz rozpakować parę: x,y = punkt",
    "Działa też zamiana a,b = b,a",
    "Krotka jest niemutowalna"
  ],
  "code": "punkt = (3, 5)\nx, y = punkt\nprint(x + y)\na, b = 7, 9\na, b = b, a\nprint(a, b)",
  "output": "8\n9 7",
  "explain": [
    "Rozpakowanie rozdziela elementy do dwóch nazw",
    "Python bezpiecznie zamienia wartości bez pomocniczej zmiennej",
    "punkt[0]=4 spowodowałoby TypeError"
  ],
  "task": {
    "title": "Rozpakuj parę (6,4) i wypisz różnicę",
    "input": "(6,4)",
    "output": "2",
    "hint": "Krotka jest niemutowalna",
    "harder": "Dla a=1,b=2 po zamianie wypisz 2 1",
    "instruction": "Utwórz krotkę (6,4). Rozpakuj jej wartości do dwóch zmiennych i wypisz różnicę pierwszej i drugiej.",
    "challenge": {
      "instruction": "Utwórz dwie zmienne a=1, b=2. Zamień ich wartości bez zmiennej pomocniczej i wypisz obie wartości w jednym wierszu.",
      "input": "a=1, b=2",
      "output": "2 1"
    },
    "solution": "punkt = (6, 4)\nx, y = punkt\nprint(x - y)",
    "starter": "# Rozpakuj parę (6,4) i wypisz różnicę\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
