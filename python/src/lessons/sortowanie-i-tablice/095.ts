import type { Lesson } from '../../lesson';

export default {
  "id": "095",
  "cat": 5,
  "title": "sorted(), sort() i sortowanie z kluczem",
  "goal": "Użyjesz wbudowanego sortowania we właściwy sposób.",
  "story": "Nie zawsze trzeba pisać algorytm od początku. Python ma wydajne, stabilne sortowanie. sorted(a) zwraca nową listę, a a.sort() zmienia istniejącą. Parametr key pozwala sortować po innej właściwości, np. długości słowa lub drugim polu rekordu. Stabilność oznacza, że równe klucze zachowują wcześniejszą kolejność.",
  "steps": [
    "Wybierz sorted, jeśli nie chcesz zmieniać oryginału",
    "Wybierz sort, gdy modyfikacja listy jest pożądana",
    "key określa wartość porównywaną",
    "reverse=True odwraca kierunek"
  ],
  "code": "slowa = [\"kot\", \"abcde\", \"pies\"]\nprint(sorted(slowa, key=len))\nprint(slowa)",
  "output": "['kot', 'pies', 'abcde']\n['kot', 'abcde', 'pies']",
  "explain": [
    "Najpierw krótkie słowo o długości 3",
    "Potem słowo o długości 4 i 5",
    "Oryginalna lista się nie zmieniła, bo użyliśmy sorted"
  ],
  "task": {
    "title": "Sortuj po długości",
    "input": "pies kot ma",
    "output": "ma kot pies",
    "hint": "Wczytaj trzy słowa i wypisz rosnąco według długości.",
    "harder": "Sortuj osoby według punktów malejąco i nazwiska rosnąco.",
    "instruction": "Wczytaj trzy słowa i posortuj je rosnąco według długości za pomocą sorted(..., key=len). Przy równej długości zachowaj ich pierwotną kolejność. Wypisz słowa w jednym wierszu.",
    "challenge": {
      "instruction": "Posortuj listę osób malejąco według punktów, a przy remisie alfabetycznie według imienia. Wypisz każdą osobę i punkty w nowym wierszu.",
      "input": "Ala:7, Ola:10, Jan:7",
      "output": "Ola 10\nAla 7\nJan 7"
    },
    "solution": "slowa = input().split()\nprint(*sorted(slowa, key=len))",
    "starter": "# Sortuj po długości\n",
    "check": {
      "stdout": "ma kot pies"
    },
    "stdin": [
      "pies kot ma"
    ]
  },
  "adv": "",
  "visual": null,
  "complexity": "O(n log n) dla sortowania",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
