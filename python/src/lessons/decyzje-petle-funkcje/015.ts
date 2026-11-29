import type { Lesson } from '../../lesson';

export default {
  "id": "015",
  "cat": 1,
  "title": "Logika: and, or, not",
  "goal": "Połączysz dwa pytania w jeden warunek.",
  "story": "Aby wejść na wydarzenie, możesz potrzebować biletu ORAZ dokumentu; do zniżki wystarczy status ucznia LUB studenta. Takie zdania to dokładnie operatory logiczne.",
  "steps": [
    "and daje True tylko wtedy, gdy obie części są prawdziwe.",
    "or daje True, gdy co najmniej jedna część jest prawdziwa.",
    "not odwraca wartość logiczną.",
    "W trudniejszych warunkach używaj nawiasów dla przejrzystości."
  ],
  "code": "wiek = 16\nma_bilet = True\nprint(wiek < 18 and ma_bilet)\nprint(wiek >= 18 or ma_bilet)\nprint(not ma_bilet)",
  "output": "True\nTrue\nFalse",
  "explain": [
    "Pierwszy warunek pyta o wiek oraz bilet.",
    "Drugi dopuszcza spełnienie dowolnego z dwóch warunków.",
    "not True to False."
  ],
  "task": {
    "title": "Rabat",
    "input": "17\n1",
    "output": "True",
    "hint": "Wczytaj wiek oraz 1/0 oznaczające ważną legitymację; rabat przysługuje poniżej 18 lat i z legitymacją.",
    "harder": "Napisz warunek dopuszczający osoby w wieku 18–25 lub posiadające zaproszenie.",
    "instruction": "Wczytaj wiek oraz informację o legitymacji (1 = jest ważna, 0 = brak). Wypisz True, jeśli osoba ma mniej niż 18 lat i ważną legitymację; w przeciwnym razie False.",
    "challenge": {
      "instruction": "Napisz program, który wypisuje True, jeśli osoba ma 18–25 lat włącznie LUB ma zaproszenie (1 = tak, 0 = nie). Przetestuj podane dwa przypadki.",
      "input": "wiek=27, zaproszenie=1; wiek=27, zaproszenie=0",
      "output": "True\nFalse"
    },
    "solution": "wiek = int(input())\nlegitymacja = int(input())\nprint(wiek < 18 and legitymacja == 1)",
    "starter": "# Rabat\n",
    "check": {
      "stdout": "True"
    },
    "stdin": [
      "17",
      "1"
    ]
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "and oznacza „oba warunki muszą być prawdziwe”, or — „wystarczy jeden prawdziwy”, not — „odwróć odpowiedź”. Warto rozpisać sobie obie strony warunku w głowie, zanim połączysz je operatorem logicznym."
} satisfies Lesson;
