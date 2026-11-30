import type { Lesson } from '../../lesson';

export default {
  "id": "111",
  "cat": 6,
  "title": "Backtracking: próbuj, cofaj i wybieraj inną drogę",
  "goal": "Nauczysz się przeszukiwać możliwości z możliwością wycofania decyzji.",
  "story": "Wyobraź sobie labirynt, w którym wybierasz korytarz, a gdy trafisz w ślepy zaułek, cofasz się do ostatniego rozwidlenia i próbujesz następnej drogi. Backtracking to takie przeglądanie rozwiązań: dodajesz decyzję, kontynuujesz rekurencyjnie, a po powrocie cofasz zmianę.",
  "steps": [
    "Ustal częściowo zbudowane rozwiązanie",
    "Wybierz jedną z dostępnych decyzji",
    "Dodaj ją do rozwiązania",
    "Wywołaj kolejną warstwę",
    "Po powrocie usuń wybór i sprawdź następny"
  ],
  "code": "wyniki = []\n\ndef buduj(s, n):\n    if len(s) == n:\n        wyniki.append(s)\n        return\n    for znak in '01':\n        buduj(s + znak, n)\nbuduj('', 2)\nprint(wyniki)",
  "output": "['00', '01', '10', '11']",
  "explain": [
    "Najpierw wybieramy 0, a potem kolejno 0 i 1",
    "Po wyczerpaniu możliwości wracamy i wybieramy 1",
    "Powstają wszystkie cztery dwubitowe napisy"
  ],
  "task": {
    "title": "Wszystkie ciągi 2-bitowe",
    "input": "2",
    "output": "00 01 10 11",
    "hint": "Generuj rekurencyjnie i wypisuj rozwiązania.",
    "harder": "Generuj ciągi bez dwóch kolejnych jedynek.",
    "instruction": "Wygeneruj rekurencyjnie wszystkie napisy długości 2 złożone wyłącznie z cyfr 0 i 1. Wypisz je rosnąco, oddzielone spacją.",
    "challenge": {
      "instruction": "Wygeneruj wszystkie binarne napisy długości 3, w których nie ma dwóch sąsiednich jedynek. Wypisz je rosnąco, po jednym w wierszu.",
      "input": "długość=3; alfabet 0,1",
      "output": "000\n001\n010\n100\n101"
    },
    "solution": "wyniki = []\n\ndef buduj(s, n):\n    if len(s) == n:\n        wyniki.append(s)\n        return\n    for znak in '01':\n        buduj(s + znak, n)\nbuduj('', 2)\nprint(*wyniki)",
    "starter": "# Wszystkie ciągi 2-bitowe\n",
    "check": {
      "stdout": "00 01 10 11"
    }
  },
  "adv": "",
  "visual": "tree",
  "complexity": "Dla n bitów O(2^n) rozwiązań",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
