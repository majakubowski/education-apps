import type { Lesson } from '../../lesson';

export default {
  "id": "039",
  "cat": 2,
  "title": "Zliczanie wystąpień słownikiem",
  "goal": "Policzysz, ile razy występuje każda wartość.",
  "story": "Na liście głosów możesz policzyć osobno głosy na każdą osobę. Zamiast wykonywać nowe przejście dla każdej możliwości, przechodzimy raz i zwiększamy licznik odpowiadający danej wartości.",
  "steps": [
    "Przygotuj pusty słownik",
    "Dla każdego elementu odczytaj dotychczasowy licznik przez get",
    "Zwiększ go o jeden",
    "Na końcu sprawdź licznik interesującego elementu"
  ],
  "code": "d = {}\nfor x in [2, 3, 2, 2, 3]:\n    d[x] = d.get(x, 0) + 1\nprint(d[2])\nprint(d[3])",
  "output": "3\n2",
  "explain": [
    "Na początku dla liczby 2 get zwraca 0",
    "Każde kolejne 2 powiększa wynik o jeden",
    "Dla liczby 3 prowadzimy niezależny licznik"
  ],
  "task": {
    "title": "Policz wystąpienia 7 w [7,1,7,2,7]",
    "input": "7 1 7 2 7",
    "output": "3",
    "hint": "Na końcu sprawdź licznik interesującego elementu",
    "harder": "W [4,4,5] element 5 występuje raz",
    "instruction": "Dla listy [7,1,7,2,7] policz słownikiem, ile razy występuje liczba 7. Wypisz sam licznik.",
    "challenge": {
      "instruction": "Dla listy [4,4,5] policz słownikiem, ile razy występuje liczba 5. Wypisz samą liczbę wystąpień.",
      "input": "[4,4,5], szukana liczba: 5",
      "output": "1"
    },
    "solution": "d = {}\nfor x in [7, 1, 7, 2, 7]:\n    d[x] = d.get(x, 0) + 1\nprint(d[7])",
    "starter": "# Policz wystąpienia 7 w [7,1,7,2,7]\n",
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
