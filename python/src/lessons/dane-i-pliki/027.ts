import type { Lesson } from '../../lesson';

export default {
  "id": "027",
  "cat": 2,
  "title": "Lista: po co trzymać wiele wartości?",
  "goal": "Utworzysz listę i odczytasz dowolny jej element.",
  "story": "Wyobraź sobie wyniki pięciu zawodników. Pięć osobnych zmiennych szybko robi się niewygodnych. Lista trzyma wartości pod wspólną nazwą, a każda ma numer pozycji — indeks. W Pythonie pierwszy indeks to 0, nie 1.",
  "steps": [
    "Zapisz elementy w nawiasach kwadratowych",
    "Odczytaj pierwszy przez lista[0]",
    "Użyj len() do policzenia elementów",
    "Zmień element, wskazując jego indeks"
  ],
  "code": "wyniki = [4, 9, 2]\nprint(wyniki[0])\nprint(len(wyniki))\nwyniki[1] = 7\nprint(wyniki)",
  "output": "4\n3\n[4, 7, 2]",
  "explain": [
    "wyniki[0] daje 4, bo liczymy od zera",
    "len liczy elementy, nie największy indeks",
    "Przypisanie wyniki[1]=7 zmienia tylko drugi element"
  ],
  "task": {
    "title": "Wypisz pierwszy i ostatni element listy [7, 5, 3]",
    "input": "7 5 3",
    "output": "7\n3",
    "hint": "Zmień element, wskazując jego indeks",
    "harder": "Dla [2,4,6,8] długość to 4, ostatni element: 8",
    "instruction": "Utwórz listę [7,5,3] i wypisz pierwszy oraz ostatni element, każdy w osobnym wierszu. Nie modyfikuj listy.",
    "challenge": {
      "instruction": "Utwórz listę [2,4,6,8]. Wypisz jej długość i ostatni element, każdy w osobnym wierszu.",
      "input": "[2,4,6,8]",
      "output": "4\n8"
    },
    "solution": "liczby = [7, 5, 3]\nprint(liczby[0])\nprint(liczby[-1])",
    "starter": "# Wypisz pierwszy i ostatni element listy [7, 5, 3]\n",
    "check": {
      "stdout": "7\n3"
    }
  },
  "adv": "",
  "visual": "array",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Pierwszy element listy ma indeks 0, drugi 1, a ostatni len(lista) - 1. Możesz też odczytać ostatni element przez lista[-1]. Pamiętaj, że numer pozycji i wartość na tej pozycji to dwie różne rzeczy."
} satisfies Lesson;
