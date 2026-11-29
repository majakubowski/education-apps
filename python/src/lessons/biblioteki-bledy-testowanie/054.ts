import type { Lesson } from '../../lesson';

export default {
  "id": "054",
  "cat": 3,
  "title": "heapq: kolejka priorytetowa",
  "goal": "Pobierzesz najmniejszy element bez sortowania listy od początku.",
  "story": "W szpitalu pacjentów nie zawsze obsługuje się według kolejności przyjścia; ważniejszy może być priorytet. Kopiec pozwala sprawnie wstawiać nowe wartości i pobierać najmniejszą. W Pythonie moduł heapq oferuje min-kopiec; w najprostszej wersji elementem o najwyższym priorytecie jest najmniejsza liczba.",
  "steps": [
    "Zamień istniejącą listę na kopiec przez heapify",
    "heappush dodaje wartość",
    "heappop wyjmuje najmniejszą",
    "Nie zakładaj, że wszystkie elementy listy kopca są całkowicie posortowane"
  ],
  "code": "import heapq\na = [7, 3, 5]\nheapq.heapify(a)\nheapq.heappush(a, 1)\nprint(heapq.heappop(a))\nprint(heapq.heappop(a))",
  "output": "1\n3",
  "explain": [
    "Po dodaniu 1 to ona jest najmniejsza",
    "Pierwsze heappop usuwa 1",
    "Kolejne daje 3"
  ],
  "task": {
    "title": "Dwa najmniejsze czasy",
    "input": "9 4 7 2",
    "output": "2\n4",
    "hint": "Wypełnij kopiec i użyj heappop dwa razy.",
    "harder": "Przechowuj pary (priorytet, nazwa zadania).",
    "instruction": "Utwórz min-kopiec z liczb 9, 4, 7, 2. Dwukrotnie wywołaj heappop() i wypisz otrzymane liczby, każdą w nowym wierszu.",
    "challenge": {
      "instruction": "Utwórz kopiec par (priorytet, nazwa). Niższa liczba oznacza pilniejsze zadanie. Dodaj trzy podane zadania i wypisz nazwy w kolejności ich obsługi.",
      "input": "(2, \"mail\"), (1, \"telefon\"), (3, \"raport\")",
      "output": "telefon\nmail\nraport"
    },
    "solution": "import heapq\na = [9, 4, 7, 2]\nheapq.heapify(a)\nprint(heapq.heappop(a))\nprint(heapq.heappop(a))",
    "starter": "# Dwa najmniejsze czasy\n",
    "check": {
      "stdout": "2\n4"
    }
  },
  "adv": "",
  "visual": "heap",
  "complexity": "",
  "library": "heapq",
  "level": "PRAKTYKA",
  "deeper": "Kopiec nie musi być posortowaną listą. Gwarantuje tylko szybki dostęp do najmniejszego elementu, który można usunąć przez heappop(). W przykładzie drukujemy kolejno dwie najmniejsze liczby. Później zobaczysz tę strukturę w algorytmie Dijkstry."
} satisfies Lesson;
