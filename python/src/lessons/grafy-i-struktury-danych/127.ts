import type { Lesson } from '../../lesson';

export default {
  "id": "127",
  "title": "Stos monotoniczny — znajdź najbliższą większą wartość",
  "goal": "Znajdziesz dla każdego elementu pierwszy większy element po prawej w czasie liniowym.",
  "story": "Wyobraź sobie wysokości budynków. Dla każdego budynku chcesz wiedzieć, jaki pierwszy wyższy stoi na prawo. Sprawdzanie wszystkich późniejszych budynków osobno kosztowałoby nawet O(n²). Stos trzyma tylko pozycje, które nadal czekają na większą wartość, dzięki czemu każda pozycja wchodzi i wychodzi ze stosu najwyżej raz.",
  "steps": [
    "Idź po elementach od lewej do prawej",
    "Dopóki aktualna liczba jest większa od liczby na szczycie stosu, zdejmij oczekującą pozycję",
    "Zapisz dla niej znalezioną większą liczbę",
    "Na stos dodaj indeks aktualnej liczby",
    "Niewyjaśnione pozycje pozostają bez większego elementu"
  ],
  "code": "a = [2, 1, 4, 3]\nwynik = [-1] * len(a)\nstos = []\nfor i,x in enumerate(a):\n    while stos and a[stos[-1]] < x:\n        wynik[stos.pop()] = x\n    stos.append(i)\nprint(wynik)",
  "output": "[4, 4, -1, -1]",
  "explain": [
    "Dla 2 i 1 pierwszym większym po prawej jest 4",
    "Dla 4 nie ma większego na prawo",
    "Dla 3 także nie ma większej liczby"
  ],
  "visual": "stack",
  "library": "",
  "complexity": "O(n), bo każdy indeks zostaje odłożony i zdjęty najwyżej raz",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Pierwsza większa liczba",
    "instruction": "Dla [1,3,2] wypisz pierwszą większą liczbę po prawej dla każdego elementu; użyj -1, gdy jej nie ma.",
    "input": "1 3 2",
    "output": "[3, -1, -1]",
    "hint": "Przechowuj indeksy na stosie. Zdejmuj te, których wartości nie mogą już być odpowiedzią dla kolejnego elementu.",
    "harder": "Powtórz dla [5,2,6], używając tego samego algorytmu.",
    "challenge": {
      "instruction": "Powtórz dla [5,2,6], używając tego samego algorytmu.",
      "input": "5 2 6",
      "output": "[6, 6, -1]"
    },
    "solution": "a = [1, 3, 2]\nwynik = [-1] * len(a)\nstos = []\nfor i,x in enumerate(a):\n    while stos and a[stos[-1]] < x:\n        wynik[stos.pop()] = x\n    stos.append(i)\nprint(wynik)",
    "starter": "# Pierwsza większa liczba\n",
    "check": {
      "stdout": "[3, -1, -1]"
    }
  },
  "cat": 7,
  "level": "ALGORITHMY",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
