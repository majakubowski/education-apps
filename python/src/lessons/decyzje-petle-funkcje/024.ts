import type { Lesson } from '../../lesson';

export default {
  "id": "024",
  "cat": 1,
  "title": "return kontra print(): jak funkcja zwraca wynik",
  "goal": "Napiszesz funkcje, których wynik można później wykorzystać.",
  "story": "Kalkulator powinien oddać Ci wynik, żeby dało się użyć go w kolejnym działaniu. print tylko pokazuje rezultat; return przekazuje wartość do miejsca wywołania.",
  "steps": [
    "W funkcji oblicz wynik.",
    "Zwróć go poleceniem return.",
    "Przypisz wywołanie funkcji do zmiennej.",
    "Użyj wyniku w nowym obliczeniu."
  ],
  "code": "def pole(a, b):\n    return a * b\n\nx = pole(3, 4)\nprint(x + 2)",
  "output": "14",
  "explain": [
    "pole(3,4) zwraca liczbę 12.",
    "Zmienna x otrzymuje 12.",
    "print(x+2) wyświetla 14. Funkcja z samym print nie dałaby tego efektu."
  ],
  "task": {
    "title": "Pole prostokąta",
    "input": "3 7",
    "output": "21",
    "hint": "Napisz funkcję pole(a,b), która zwraca iloczyn; wypisz jej wynik.",
    "harder": "Napisz funkcję obwod(a,b) i użyj obu funkcji do policzenia pola oraz obwodu.",
    "instruction": "Napisz funkcję pole(a,b), która zwraca pole prostokąta. Wywołaj ją dla boków 3 i 7, a wynik wypisz poza funkcją.",
    "challenge": {
      "instruction": "Dodaj funkcję obwod(a,b). Dla prostokąta o bokach 3 i 7 wypisz pole i obwód w osobnych wierszach.",
      "input": "a=3, b=7",
      "output": "Pole: 21\nObwód: 20"
    },
    "solution": "def pole(a, b):\n    return a * b\n\nprint(pole(3, 7))",
    "starter": "# Pole prostokąta\n",
    "check": {
      "stdout": "21"
    }
  },
  "adv": "",
  "visual": "function",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "return kończy wykonanie bieżącego wywołania funkcji i przekazuje wartość do miejsca wywołania. print() jedynie pokazuje coś na ekranie. Funkcja, która tylko wypisuje rezultat, domyślnie zwraca None, czyli brak przydatnej wartości. To ważna różnica w późniejszej algorytmice."
} satisfies Lesson;
