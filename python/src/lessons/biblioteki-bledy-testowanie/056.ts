import type { Lesson } from '../../lesson';

export default {
  "id": "056",
  "cat": 3,
  "title": "itertools: product i accumulate",
  "goal": "Poznasz iloczyn kartezjański i narastające sumy.",
  "story": "Wyobraź sobie dwa kolory koszulek i trzy rozmiary: wszystkie dostępne warianty powstają przez połączenie każdej wartości z pierwszej listy z każdą wartością z drugiej. To product. Z kolei accumulate dodaje wartości narastająco: po pierwszym dniu masz pierwszy wynik, po drugim sumę dwóch dni itd.",
  "steps": [
    "product(A,B) tworzy wszystkie uporządkowane pary A×B",
    "repeat pozwala powtarzać ten sam zbiór",
    "accumulate(a) tworzy kolejne sumy prefiksowe",
    "Pamiętaj, że product może generować bardzo dużo wyników"
  ],
  "code": "from itertools import product, accumulate\nprint(list(product([\"S\",\"M\"],[\"red\",\"blue\"])))\nprint(list(accumulate([2,3,4])))",
  "output": "[('S', 'red'), ('S', 'blue'), ('M', 'red'), ('M', 'blue')]\n[2, 5, 9]",
  "explain": [
    "Powstają cztery pary rozmiar–kolor",
    "Suma narastająca zaczyna się od 2",
    "Potem dodajemy 3, a następnie 4"
  ],
  "task": {
    "title": "Sumy narastające",
    "input": "5 1 2",
    "output": "[5, 6, 8]",
    "hint": "Użyj list(accumulate([5,1,2])).",
    "harder": "Wygeneruj wszystkie rzuty dwiema monetami.",
    "instruction": "Dla liczb 5, 1, 2 użyj itertools.accumulate(), aby wypisać listę sum narastających, zaczynając od pierwszej liczby.",
    "challenge": {
      "instruction": "Za pomocą itertools.product() wygeneruj wszystkie wyniki dwóch rzutów monetą. Użyj oznaczeń O = orzeł, R = reszka; wypisz dwuliterowe napisy.",
      "input": "O lub R w każdym z dwóch rzutów",
      "output": "OO\nOR\nRO\nRR"
    },
    "solution": "from itertools import accumulate\n\nprint(list(accumulate([5, 1, 2])))",
    "starter": "# Sumy narastające\n",
    "check": {
      "stdout": "[5, 6, 8]"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "itertools",
  "level": "PRAKTYKA",
  "deeper": "product() tworzy wszystkie pary (lub dłuższe krotki) wyborów z podanych zbiorów. accumulate() wypisuje kolejne sumy narastające: po pierwszym elemencie, po pierwszych dwóch i tak dalej. Nie pomyl go z sum(), które daje tylko jedną końcową sumę."
} satisfies Lesson;
