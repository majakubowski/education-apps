import type { Lesson } from '../../lesson';

export default {
  "id": "049",
  "cat": 3,
  "title": "collections.Counter: liczenie wystąpień",
  "goal": "Poznasz gotowy licznik wartości zamiast ręcznie aktualizować słownik.",
  "story": "Gdy zbierasz głosy, interesuje cię, ile razy pojawiło się każde nazwisko. Counter automatycznie zlicza napisy, liczby i inne haszowalne wartości. Potrafi odpowiedzieć, ile wystąpień ma element, oraz wskazać najczęstsze wartości. Jest rozszerzeniem słownika — brakujący element ma licznik równy zero.",
  "steps": [
    "Przekaż listę lub napis do Counter",
    "Odczytaj licznik po kluczu",
    "Zobacz most_common(1) dla lidera",
    "Pamiętaj, że Counter liczy znaki indywidualnie, jeśli przekażesz napis"
  ],
  "code": "from collections import Counter\nc = Counter([\"Ala\", \"Ola\", \"Ala\", \"Jan\", \"Ala\"])\nprint(c[\"Ala\"])\nprint(c.most_common(1))",
  "output": "3\n[('Ala', 3)]",
  "explain": [
    "Lista zawiera trzy głosy na Alę",
    "c[\"Ala\"] daje liczbę 3",
    "most_common(1) zwraca listę z jedną parą (element, liczba)"
  ],
  "task": {
    "title": "Zlicz głosy",
    "input": "kot pies kot kot",
    "output": "3",
    "hint": "Użyj Counter(input().split()) i wypisz wynik dla klucza \"kot\".",
    "harder": "Wypisz dwa najczęściej spotykane słowa.",
    "instruction": "Wczytaj słowa oddzielone spacjami. Korzystając z Counter, wypisz liczbę wystąpień wyrazu „kot”.",
    "challenge": {
      "instruction": "Wczytaj listę słów i wypisz dwie najczęściej występujące wartości, każdą razem z liczbą wystąpień. Załóż brak remisu.",
      "input": "kot pies kot kot pies dom",
      "output": "kot 3\npies 2"
    },
    "solution": "from collections import Counter\n\nliczniki = Counter(input().split())\nprint(liczniki[\"kot\"])",
    "starter": "# Zlicz głosy\n",
    "check": {
      "stdout": "3"
    },
    "stdin": [
      "kot pies kot kot"
    ]
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "collections",
  "level": "PRAKTYKA",
  "deeper": "Counter zachowuje się podobnie do słownika: pod słowem przechowuje informację, ile razy ono wystąpiło. Liczba wystąpień to nie indeks ani miejsce słowa na liście — to wynik zliczenia wszystkich elementów."
} satisfies Lesson;
