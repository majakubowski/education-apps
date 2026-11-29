import type { Lesson } from '../../lesson';

export default {
  "id": "152",
  "cat": 8,
  "title": "Maski bitowe: zapis podzbioru w jednej liczbie",
  "goal": "Nauczysz się reprezentować decyzję TAK/NIE dla wielu elementów.",
  "story": "Masz trzy zadania do wybrania. Każde może być włączone albo wyłączone, więc jest 2³=8 możliwych zestawów. W zapisie binarnym liczby każdy bit oznacza decyzję o jednym elemencie. Operacje bitowe & i << pozwalają bardzo szybko sprawdzić, które elementy wchodzą do zbioru.",
  "steps": [
    "Zapisz podzbiór jako liczbę od 0 do 2^n−1",
    "Dla elementu i sprawdź mask & (1<<i)",
    "Jeśli wynik jest niezerowy, element jest wybrany",
    "Iteruj po wszystkich maskach, gdy n jest małe"
  ],
  "code": "a=[2,3,5]\nfor mask in range(1<<3):\n    suma=0\n    for i in range(3):\n        if mask&(1<<i):suma+=a[i]\n    if suma==8:print(mask)",
  "output": "6",
  "explain": [
    "Maska 6 to binarnie 110",
    "Wybrane są elementy o indeksach 1 i 2: 3+5",
    "Pozostałe podzbiory nie mają sumy 8"
  ],
  "task": {
    "title": "Maska podzbioru",
    "input": "1 2 4, suma=6",
    "output": "6",
    "hint": "Wypisz maskę zestawu wybierającego 2 i 4.",
    "harder": "Połącz maski z DP po podzbiorach.",
    "instruction": "Masz listę wartości [1,2,4]. Wybierz elementy 2 i 4 (indeksy 1 i 2), zakoduj wybór w masce bitowej i wypisz maskę jako liczbę dziesiętną, nie sumę wybranych wartości.",
    "challenge": {
      "instruction": "Wykorzystaj maski bitowe, aby znaleźć podzbiór listy [2,3,5] o sumie 8. Wypisz maskę (w zapisie dziesiętnym) wybierającą elementy 3 i 5.",
      "input": "lista=[2,3,5]; wybór indeksów 1 i 2",
      "output": "6"
    },
    "solution": "wybrane_indeksy = [1, 2]\nmaska = 0\nfor indeks in wybrane_indeksy:\n    maska |= 1 << indeks\nprint(maska)",
    "starter": "# Maska podzbioru\n",
    "check": {
      "stdout": "6"
    }
  },
  "adv": "",
  "visual": "bits",
  "complexity": "Enumeracja podzbiorów O(n·2^n)",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "Maska bitowa to liczba, której kolejne bity mówią, czy dany element wybrano. Dla trzech elementów maska 110 (binarnie) wybiera elementy o indeksach 1 i 2. Zapis 1 << i oznacza liczbę, w której ustawiono tylko bit o indeksie i."
} satisfies Lesson;
