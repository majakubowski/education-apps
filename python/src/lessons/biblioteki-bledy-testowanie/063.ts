import type { Lesson } from '../../lesson';

export default {
  "id": "063",
  "cat": 3,
  "title": "assert, testy jednostkowe i przypadki brzegowe",
  "goal": "Stworzysz testy, które wykrywają błędy przed wysłaniem programu.",
  "story": "Jedno poprawne wyjście nie dowodzi poprawności algorytmu. Trzeba też sprawdzić najkrótsze dane, wartości równe granicom, powtórzenia i skrajnie duże liczby. assert sprawdza, czy warunek jest prawdziwy, a przy jego naruszeniu zgłasza AssertionError. Własne asercje są pomocne podczas nauki, ale zazwyczaj nie drukuje się ich na konkursowym wyjściu.",
  "steps": [
    "Wyznacz ręcznie oczekiwany wynik",
    "Napisz assert dla zwykłego przypadku",
    "Dodaj minimalne i brzegowe dane",
    "Dla algorytmu wydajnego porównaj z wolnym, prostym rozwiązaniem na małych danych"
  ],
  "code": "def maksimum(a):\n    wynik = a[0]\n    for x in a:\n        if x > wynik:\n            wynik = x\n    return wynik\nassert maksimum([-5, -2, -9]) == -2\nassert maksimum([7]) == 7\nprint(\"Testy OK\")",
  "output": "Testy OK",
  "explain": [
    "Zaczynamy od a[0], nie od 0 — to ważne dla liczb ujemnych",
    "Pierwsza asercja testuje tylko ujemne wartości",
    "Druga sprawdza listę jednoelementową"
  ],
  "task": {
    "title": "Testy maksimum",
    "input": "[-5, -2, -9]",
    "output": "-2",
    "hint": "Zapisz asercję testującą wynik maksimum dla listy ujemnych liczb.",
    "harder": "Dodaj test dla wszystkich identycznych wartości.",
    "instruction": "Napisz funkcję maksimum(lista), która zwraca największy element. Dodaj assert sprawdzający, że dla [-5,-2,-9] funkcja zwraca -2. Na końcu wypisz otrzymane maksimum.",
    "challenge": {
      "instruction": "Dodaj do funkcji maksimum test asercją dla listy zawierającej tylko identyczne liczby. Jeśli wszystkie testy przejdą, wypisz „Testy OK”.",
      "input": "[4,4,4]",
      "output": "Testy OK"
    },
    "solution": "def maksimum(a):\n    wynik = a[0]\n    for x in a:\n        if x > wynik:\n            wynik = x\n    return wynik\nassert maksimum([-5, -2, -9]) == -2\nprint(maksimum([-5, -2, -9]))",
    "starter": "# Testy maksimum\n",
    "check": {
      "stdout": "-2"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "assert warunek oznacza: „Spodziewam się, że ten warunek jest prawdziwy”. Jeżeli nie jest, Python zgłasza AssertionError. Najważniejsze testy to nie tylko zwykłe dane, ale również jeden element, powtarzające się wartości, liczby ujemne i puste dane — o ile zadanie dopuszcza taki przypadek."
} satisfies Lesson;
