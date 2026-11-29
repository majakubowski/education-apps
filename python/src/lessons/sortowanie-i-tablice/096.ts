import type { Lesson } from '../../lesson';

export default {
  "id": "096",
  "cat": 5,
  "title": "Wyszukiwanie binarne: przepoławianie zakresu",
  "goal": "Zobaczysz, jak znaleźć wartość w uporządkowanych danych bez przeglądania całości.",
  "story": "Jeśli zgadujesz liczbę od 1 do 100, najlepszą strategią nie jest pytanie po kolei o każdą. Pytasz o 50 i eliminujesz połowę możliwości. Potem pytasz o środek pozostałego zakresu. Tak działa wyszukiwanie binarne. WARUNEK: dane muszą być posortowane lub sprawdzany warunek musi być monotoniczny.",
  "steps": [
    "Ustaw lewy i prawy indeks zakresu",
    "Oblicz środek mid",
    "Jeżeli wartość w środku jest szukaną, zakończ",
    "Jeśli jest za mała, odrzuć lewą połowę",
    "W przeciwnym razie odrzuć prawą i powtarzaj"
  ],
  "code": "a = [1, 3, 5, 7, 9, 11]\nx = 7\nl, p = (0, len(a) - 1)\nwhile l <= p:\n    m = (l + p) // 2\n    if a[m] == x:\n        print(m)\n        break\n    if a[m] < x:\n        l = m + 1\n    else:\n        p = m - 1",
  "output": "3",
  "explain": [
    "Środek listy to indeks 2, wartość 5",
    "7 jest większe, więc odrzucamy indeksy 0..2",
    "Nowy środek wskazuje wartość 9, odrzucamy prawą część",
    "Pozostaje indeks 3 z wartością 7"
  ],
  "task": {
    "title": "Indeks wartości 9",
    "input": "1 3 5 7 9 11",
    "output": "4",
    "hint": "Zaimplementuj wyszukiwanie binarne i wypisz indeks znalezionej dziewiątki.",
    "harder": "Dla braku wyniku zwracaj -1.",
    "instruction": "Zaimplementuj wyszukiwanie binarne w posortowanej liście. Znajdź wartość 9 i wypisz jej indeks liczony od zera.",
    "challenge": {
      "instruction": "Zmodyfikuj wyszukiwanie binarne tak, aby przy braku wartości zwracało -1. Sprawdź poszukiwanie liczby 4 w podanej liście.",
      "input": "posortowana lista [1,3,5,7,9,11]; szukana=4",
      "output": "-1"
    },
    "solution": "a = [1, 3, 5, 7, 9, 11]\nx = 9\nlewy, prawy = 0, len(a) - 1\nwhile lewy <= prawy:\n    srodek = (lewy + prawy) // 2\n    if a[srodek] == x:\n        print(srodek)\n        break\n    if a[srodek] < x:\n        lewy = srodek + 1\n    else:\n        prawy = srodek - 1",
    "starter": "# Indeks wartości 9\n",
    "check": {
      "stdout": "4"
    }
  },
  "adv": "",
  "visual": "binary",
  "complexity": "O(log n) czasu; O(1) pamięci",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "Wyszukiwanie binarne wymaga uporządkowanej listy. W każdej iteracji porównujemy szukaną wartość ze środkiem pozostałego fragmentu i odrzucamy połowę, w której wynik nie może się znajdować. Gdy wartości nie ma na liście, dobrym wynikiem może być np. -1 — w zależności od treści zadania.",
  "prereq": "Lekcja 023: indeksy listy; lekcje 014 i 018: warunek i pętla."
} satisfies Lesson;
