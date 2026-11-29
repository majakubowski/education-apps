import type { Lesson } from '../../lesson';

export default {
  "id": "040",
  "cat": 2,
  "title": "Zbiory set: unikalne wartości",
  "goal": "Sprawdzisz, czy element już wystąpił, i usuniesz duplikaty.",
  "story": "Lista uczestników może zawierać kilka identycznych zgłoszeń. Zbiór przechowuje każdy element tylko raz i pozwala szybko zapytać, czy już go znamy.",
  "steps": [
    "Utwórz zbiór przez set(lista)",
    "Zbiór nie zachowuje znaczącej kolejności",
    "Operator in sprawdza przynależność",
    "add dodaje element tylko jeśli go jeszcze nie ma"
  ],
  "code": "a = set([3, 1, 3, 2])\nprint(len(a))\nprint(3 in a)\na.add(2)\nprint(len(a))",
  "output": "3\nTrue\n3",
  "explain": [
    "Powtórzone 3 staje się jednym elementem",
    "Sprawdzenie in na zbiorze jest zwykle szybkie",
    "Dodanie ponownie 2 nie zmienia liczności"
  ],
  "task": {
    "title": "Podaj liczbę unikalnych wartości w [8,8,9,10,10]",
    "input": "8 8 9 10 10",
    "output": "3",
    "hint": "add dodaje element tylko jeśli go jeszcze nie ma",
    "harder": "set([1,1,1]) ma długość 1",
    "instruction": "Dla listy [8,8,9,10,10] wypisz liczbę różnych wartości, korzystając ze zbioru set.",
    "challenge": {
      "instruction": "Utwórz set z listy [1,1,1]. Wypisz liczbę jego elementów.",
      "input": "[1,1,1]",
      "output": "1"
    },
    "solution": "a = [8, 8, 9, 10, 10]\nprint(len(set(a)))",
    "starter": "# Podaj liczbę unikalnych wartości w [8,8,9,10,10]\n",
    "check": {
      "stdout": "3"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
