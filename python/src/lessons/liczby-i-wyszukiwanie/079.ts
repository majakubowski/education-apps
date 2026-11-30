import type { Lesson } from '../../lesson';

export default {
  "id": "079",
  "cat": 4,
  "title": "System binarny: z dwójkowego na dziesiętny",
  "goal": "Przekształcisz zapis w systemie dwójkowym w liczbę.",
  "story": "W systemie dziesiętnym kolejne pozycje mają wartości 1,10,100. W binarnym: 1,2,4,8,16. Zapis 1011₂ oznacza 8+0+2+1=11. W programie możemy czytać cyfry od lewej i za każdym razem podwajać dotychczasowy wynik oraz dodawać nową cyfrę.",
  "steps": [
    "Zacznij od wyniku 0",
    "Czytaj kolejne znaki napisu",
    "Pomnóż wynik przez 2",
    "Dodaj wartość cyfry 0 lub 1",
    "Po ostatniej cyfrze wynik jest dziesiętny"
  ],
  "code": "s = \"1011\"\nwynik = 0\nfor cyfra in s:\n    wynik = wynik * 2 + int(cyfra)\nprint(wynik)",
  "output": "11",
  "explain": [
    "Po 1 mamy 1",
    "Po 0 mamy 2",
    "Po kolejnej 1 mamy 5",
    "Po ostatniej 1 mamy 11"
  ],
  "task": {
    "title": "Binarnie na dziesiętnie",
    "input": "1101",
    "output": "13",
    "hint": "Przejdź po znakach i oblicz nową wartość przez wynik*2+cyfra.",
    "harder": "Uogólnij na dowolną podstawę 2..10.",
    "instruction": "Napisz program, który wczyta napis z cyframi dwójkowymi i przeliczy jego wartość na liczbę dziesiętną, używając kolejno operacji wynik = wynik*2 + cyfra.",
    "challenge": {
      "instruction": "Rozszerz algorytm na system o dowolnej podstawie od 2 do 10 (cyfry 0–9). Przelicz wskazany zapis w systemie trójkowym na dziesiętny.",
      "input": "102 w systemie o podstawie 3",
      "output": "11"
    },
    "solution": "s = input()\nwynik = 0\nfor cyfra in s:\n    wynik = wynik * 2 + int(cyfra)\nprint(wynik)",
    "starter": "# Binarnie na dziesiętnie\n",
    "check": {
      "stdout": "13"
    },
    "stdin": [
      "1101"
    ]
  },
  "adv": "",
  "visual": "bits",
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
