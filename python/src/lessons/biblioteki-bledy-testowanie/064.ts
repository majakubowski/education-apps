import type { Lesson } from '../../lesson';

export default {
  "id": "064",
  "cat": 3,
  "title": "Testy losowe kontra wolne rozwiązanie",
  "goal": "Poznasz metodę porównywania własnego algorytmu z prostym wzorcem.",
  "story": "Bardzo często potrafimy napisać prosty, wolny algorytm, ale nie mamy pewności, czy wersja szybka jest poprawna. Wtedy generujemy dużo małych przypadków, na których obie metody mieszczą się w czasie, i porównujemy wyniki. Każda różnica to kontrprzykład: dane, dla których przynajmniej jedna implementacja jest błędna.",
  "steps": [
    "Zapisz wolny wzorzec, którego poprawność łatwo uzasadnić",
    "Zapisz wersję zoptymalizowaną",
    "Generuj małe przypadki, również z duplikatami",
    "Porównuj wyniki i natychmiast pokaż niezgodność",
    "Po poprawce sprawdź także duże dane pod kątem czasu"
  ],
  "code": "dane = [4, 1, 3, 1]\nwolno = []\nfor x in dane:\n    if x not in wolno:\n        wolno.append(x)\nszybko = set(dane)\nprint(len(wolno) == len(szybko))",
  "output": "True",
  "explain": [
    "Pierwsza metoda sprawdza obecność w liście liniowo",
    "Druga używa zbioru",
    "Oba wyniki oznaczają 3 różne wartości, dlatego porównanie jest prawdziwe"
  ],
  "task": {
    "title": "Duplikaty",
    "input": "2 2 3 4 4",
    "output": "3",
    "hint": "Policz unikalne wartości na dwa sposoby i porównaj wyniki.",
    "harder": "Dodaj 100 losowych zestawów danych do testu.",
    "instruction": "Dla listy [2,2,3,4,4] policz liczbę różnych wartości na dwa sposoby: za pomocą zbioru set i ręcznie, bez zbioru. Sprawdź, czy oba wyniki wynoszą 3, i wypisz ten wynik.",
    "challenge": {
      "instruction": "Napisz test porównujący liczbę unikalnych elementów obliczoną za pomocą set oraz ręcznie dla 100 pseudolosowych list o długości 5. Wypisz „OK”, jeśli wszystkie wyniki są zgodne.",
      "input": "100 list długości 5 z liczbami od 0 do 4",
      "output": "OK"
    },
    "solution": "dane = [2, 2, 3, 4, 4]\nwolno = []\nfor x in dane:\n    if x not in wolno:\n        wolno.append(x)\nszybko = set(dane)\nassert len(wolno) == len(szybko) == 3\nprint(len(szybko))",
    "starter": "# Duplikaty\n",
    "check": {
      "stdout": "3"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "Porównanie prostego, wolniejszego rozwiązania z bardziej pomysłowym to jedna z najlepszych technik testowania algorytmów. Dla małych danych możesz wykonać oba programy, a następnie sprawdzić, czy wynik jest taki sam. Różnica wskazuje przypadek wart zbadania."
} satisfies Lesson;
