import type { Lesson } from '../../lesson';

export default {
  "id": "055",
  "cat": 3,
  "title": "itertools: combinations i permutations",
  "goal": "Wygenerujesz wszystkie pary lub wszystkie możliwe ustawienia.",
  "story": "Kombinacja wybiera osoby do zespołu, nie interesując się kolejnością. Permutacja ustawia osoby w kolejności, więc AB i BA są różne. itertools udostępnia gotowe iteratory; nie tworzy całej wynikowej listy z góry, ale liczba kombinacji/permutacji i tak może być ogromna.",
  "steps": [
    "combinations(a,2) tworzy nieuporządkowane pary",
    "permutations(a,2) tworzy uporządkowane pary",
    "Przekształć iterator na listę tylko przy małych danych",
    "Sprawdź, jak szybko rośnie liczba kombinacji i permutacji"
  ],
  "code": "from itertools import combinations, permutations\na = [\"A\", \"B\", \"C\"]\nprint(list(combinations(a, 2)))\nprint(len(list(permutations(a, 2))))",
  "output": "[('A', 'B'), ('A', 'C'), ('B', 'C')]\n6",
  "explain": [
    "Dla trzech liter są trzy nieuporządkowane pary",
    "Dwuelementowych ustawień jest 3·2=6",
    "Użycie list tutaj jest bezpieczne, bo dane są małe"
  ],
  "task": {
    "title": "Ile par?",
    "input": "4 różne osoby",
    "output": "6",
    "hint": "Zastosuj combinations(range(4),2) i policz elementy.",
    "harder": "Wypisz wszystkie trójelementowe ustawienia trzech liter.",
    "instruction": "Dla czterech różnych osób policz liczbę możliwych dwuosobowych zespołów bez uwzględniania kolejności. Użyj itertools.combinations().",
    "challenge": {
      "instruction": "Z liter A, B, C wygeneruj wszystkie trzyznakowe ustawienia bez powtarzania liter. Wypisz po jednym napisie w wierszu, w kolejności zwracanej przez permutations().",
      "input": "A B C",
      "output": "ABC\nACB\nBAC\nBCA\nCAB\nCBA"
    },
    "solution": "from itertools import combinations\n\nprint(len(list(combinations(\"ABCD\", 2))))",
    "starter": "# Ile par?\n",
    "check": {
      "stdout": "6"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "itertools",
  "level": "PRAKTYKA",
  "deeper": "Kombinacja to wybór, w którym kolejność nie ma znaczenia, np. zespół Ala–Ola to ten sam zespół co Ola–Ala. Permutacja to uporządkowanie: tutaj Ala–Ola i Ola–Ala są różne. Ta różnica decyduje o liczbie wyników."
} satisfies Lesson;
