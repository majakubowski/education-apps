import type { Lesson } from '../../lesson';

export default {
  "id": "060",
  "cat": 3,
  "title": "random: tworzenie próbnych danych",
  "goal": "Wygenerujesz dużo losowych testów programu.",
  "story": "Ręczne pisanie stu testów zajmuje czas. random potrafi wylosować liczby lub przetasować małą listę, dzięki czemu wygenerujesz wiele przypadków i porównasz wynik szybkiego algorytmu z prostym. Dla powtarzalności ustaw seed — ten sam seed daje identyczną sekwencję w danym środowisku.",
  "steps": [
    "Ustaw seed(7), jeśli chcesz odtwarzać serię",
    "randint(a,b) losuje liczbę całkowitą włącznie z końcami",
    "shuffle przestawia elementy listy",
    "Losowanie służy do testów, a nie do zagwarantowania poprawności"
  ],
  "code": "import random\nrandom.seed(1)\na = list(range(1,6))\nrandom.shuffle(a)\nprint(sorted(a))",
  "output": "[1, 2, 3, 4, 5]",
  "explain": [
    "Kolejność po shuffle jest losowa, ale zawartość nie zmienia się",
    "sorted zwraca zawsze te same pięć wartości",
    "Własne testy powinny obok losowych uwzględniać przypadki brzegowe"
  ],
  "task": {
    "title": "Losowy test sortowania",
    "input": "5 elementów",
    "output": "True",
    "hint": "Wygeneruj 5 liczb, posortuj je dwa razy i porównaj wyniki.",
    "harder": "Generuj tysiąc małych danych i porównuj dwa algorytmy.",
    "instruction": "Wygeneruj pięć pseudolosowych liczb całkowitych od 1 do 20. Posortuj kopię listy metodą sort(), a drugą kopię funkcją sorted(). Wypisz wynik porównania obu posortowanych list.",
    "challenge": {
      "instruction": "Ustaw random.seed(7), wygeneruj 10 liczb od 1 do 5 i sprawdź, czy posortowanie kopii przez sorted() daje tę samą listę co sort() zastosowane do drugiej kopii. Wypisz wynik porównania.",
      "input": "seed=7, liczba elementów=10, zakres=1..5",
      "output": "True"
    },
    "solution": "import random\n\na = [random.randint(1, 20) for _ in range(5)]\nb = a.copy()\nb.sort()\nprint(b == sorted(a))",
    "starter": "# Losowy test sortowania\n",
    "check": {
      "stdout": "True"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "random",
  "level": "PRAKTYKA",
  "deeper": "Dane pseudolosowe dobrze nadają się do testów. Ustawienie seed() pozwala powtórzyć tę samą serię wartości w tym samym środowisku, ale nie oznacza prawdziwej nieprzewidywalności. Nie używaj zwykłego modułu random do generowania haseł i tokenów bezpieczeństwa."
} satisfies Lesson;
