import type { Lesson } from '../../lesson';

export default {
  "id": "028",
  "cat": 2,
  "title": "Zmiana listy: append(), pop(), insert()",
  "goal": "Dodasz i usuniesz elementy bez tworzenia nowej listy.",
  "story": "Lista zakupów zmienia się w czasie: dopisujesz produkt na końcu, czasem wyjmujesz ostatni, a czasem wstawiasz produkt na konkretną pozycję. Te działania mają własne metody.",
  "steps": [
    "append(x) dopisuje na koniec",
    "pop() usuwa ostatni element i go zwraca",
    "insert(i,x) wstawia na pozycję i",
    "remove(x) usuwa pierwszą znalezioną wartość x"
  ],
  "code": "a = [2, 4]\na.append(6)\na.insert(1, 3)\nprint(a)\nprint(a.pop())\nprint(a)",
  "output": "[2, 3, 4, 6]\n6\n[2, 3, 4]",
  "explain": [
    "Po append mamy [2,4,6]",
    "insert(1,3) przesuwa 4 i 6 w prawo",
    "pop usuwa i zwraca 6"
  ],
  "task": {
    "title": "Z [1,3] utwórz [1,2,3,4] i wypisz listę",
    "input": "1 3",
    "output": "[1, 2, 3, 4]",
    "hint": "remove(x) usuwa pierwszą znalezioną wartość x",
    "harder": "Dla [5,5,7], remove(5) daje [5,7]",
    "instruction": "Utwórz listę [1,3]. Użyj metod append() i insert(), aby uzyskać listę [1,2,3,4], a następnie ją wypisz.",
    "challenge": {
      "instruction": "Utwórz listę [5,5,7], usuń tylko pierwsze wystąpienie liczby 5 metodą remove(), a następnie wypisz listę.",
      "input": "[5,5,7]",
      "output": "[5, 7]"
    },
    "solution": "a = [1, 3]\na.append(4)\na.insert(1, 2)\nprint(a)",
    "starter": "# Z [1,3] utwórz [1,2,3,4] i wypisz listę\n",
    "check": {
      "stdout": "[1, 2, 3, 4]"
    }
  },
  "adv": "",
  "visual": "array",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "append() dodaje element na końcu listy; pop() usuwa i zwraca element (domyślnie ostatni); insert() wstawia wartość na wskazanej pozycji. Pomyśl, czy operacja zmienia samą listę, czy tylko zwraca nową wartość."
} satisfies Lesson;
