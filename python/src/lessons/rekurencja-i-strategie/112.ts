import type { Lesson } from '../../lesson';

export default {
  "id": "112",
  "cat": 6,
  "title": "Zachłannie: wybierz najlepszą lokalną decyzję",
  "goal": "Zobaczysz zarówno siłę, jak i ryzyko metody zachłannej.",
  "story": "Wyobraź sobie wybór monet do wydania reszty: być może chcesz zawsze wziąć największy nominał, który nie przekracza kwoty. Dla niektórych systemów to działa, ale dla innych nie. Algorytm zachłanny podejmuje decyzję „tu i teraz” bez cofania. Musimy wykazać, że lokalny wybór prowadzi do poprawnego globalnego rozwiązania.",
  "steps": [
    "Zaproponuj kryterium wyboru lokalnego",
    "Ustal, dlaczego wybrana decyzja nie zepsuje optimum",
    "Wykonuj ją w każdej iteracji",
    "Sprawdź kontrprzykłady i małe przypadki brute force"
  ],
  "code": "monety = [10, 5, 2, 1]\nkwota = 18\nwynik = []\nfor m in monety:\n    while kwota >= m:\n        kwota -= m\n        wynik.append(m)\nprint(wynik)",
  "output": "[10, 5, 2, 1]",
  "explain": [
    "Bierzemy największą monetę 10, zostaje 8",
    "Następnie 5, potem 2 i 1",
    "Dla nietypowych nominałów, np. 1,3,4 i kwoty 6, zachłanny wybór 4+1+1 jest gorszy od 3+3"
  ],
  "task": {
    "title": "Reszta z monet",
    "input": "nominały 1,2,5; kwota 8",
    "output": "5 2 1",
    "hint": "Stosuj największą dopuszczalną monetę jako pierwszą.",
    "harder": "Znajdź kontrprzykład dla nominałów [1,3,4].",
    "instruction": "Dla kwoty 8 i nominałów monet 5, 2, 1 wybieraj zachłannie największy nominał, który nie przekracza pozostałej kwoty. Wypisz użyte monety w kolejności wyboru.",
    "challenge": {
      "instruction": "Dla nominałów 1, 3, 4 i kwoty 6 porównaj wynik strategii zachłannej z rozwiązaniem używającym najmniejszej liczby monet. Wypisz obie liczby monet.",
      "input": "nominały 1,3,4; kwota=6",
      "output": "Zachłannie: 3\nOptymalnie: 2"
    },
    "solution": "monety = [5, 2, 1]\nkwota = 8\nwynik = []\nfor m in monety:\n    while kwota >= m:\n        kwota -= m\n        wynik.append(m)\nprint(*wynik)",
    "starter": "# Reszta z monet\n",
    "check": {
      "stdout": "5 2 1"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "Zależy od reprezentacji danych i liczby wybranych monet",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
