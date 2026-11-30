import type { Lesson } from '../../lesson';

export default {
  "id": "072",
  "title": "Złożoność pamięciowa — nie tylko czas ma znaczenie",
  "goal": "Porównasz algorytmy pod względem dodatkowej ilości pamięci.",
  "story": "Dwa programy mogą działać podobnie szybko, ale jeden tworzy wielką listę pomocniczą, a drugi pamięta tylko kilka liczb. Pierwszy zwykle potrzebuje O(n) dodatkowej pamięci, drugi O(1). W konkursach limit pamięci jest równie ważny jak limit czasu.",
  "steps": [
    "Oddziel dane wejściowe od pamięci dodatkowej",
    "Policz, czy liczba przechowywanych wartości rośnie wraz z n",
    "Zmienna suma to stała ilość pamięci",
    "Lista kopiująca wszystkie n elementów zużywa pamięć liniową"
  ],
  "code": "a = [2, 3, 4, 5]\nsuma = 0\nfor x in a:\n    suma += x\nprint(suma)",
  "output": "14",
  "explain": [
    "Zmienna suma to tylko jedna liczba niezależnie od długości listy",
    "Pętla nie tworzy drugiej listy",
    "To przykład stałej dodatkowej pamięci O(1)"
  ],
  "visual": "",
  "library": "",
  "complexity": "Pętla O(n) czasu, O(1) dodatkowej pamięci",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Pamięć dodatkowa",
    "instruction": "Dla listy 1000 liczb oblicz sumę w pętli, bez tworzenia dodatkowej listy. Wypisz wynik dla przykładu [1,2,3,4].",
    "input": "[1,2,3,4]",
    "output": "10",
    "hint": "Oddziel dane wejściowe od pamięci dodatkowej. Następnie zastosuj tę samą zasadę do liczb lub napisów podanych w ćwiczeniu.",
    "harder": "Określ dodatkową złożoność pamięciową programu tworzącego kopię listy n elementów. Wypisz odpowiedź.",
    "challenge": {
      "instruction": "Określ dodatkową złożoność pamięciową programu tworzącego kopię listy n elementów. Wypisz odpowiedź.",
      "input": "kopiowanie n elementów",
      "output": "O(n)"
    },
    "solution": "a = [1, 2, 3, 4]\nsuma = 0\nfor x in a:\n    suma += x\nprint(suma)",
    "starter": "# Pamięć dodatkowa\n",
    "check": {
      "stdout": "10"
    }
  },
  "cat": 4,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
