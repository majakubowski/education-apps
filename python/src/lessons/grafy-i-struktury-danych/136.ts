import type { Lesson } from '../../lesson';

export default {
  "id": "136",
  "cat": 7,
  "title": "Kopiec: dlaczego najmniejsze pobieramy szybko?",
  "goal": "Wykorzystasz strukturę, która organizuje priorytety.",
  "story": "Na zwykłej liście, by znaleźć minimum, często musisz sprawdzić wszystkie elementy. Kopiec jest częściowo uporządkowany: rodzic nie jest większy od dzieci, więc najmniejszy element zawsze leży na wierzchu. Po jego usunięciu kopiec sam przywraca tę własność.",
  "steps": [
    "Załaduj elementy do kopca przez heapify",
    "Pobierz minimum przez heappop",
    "Dodaj nowe przez heappush",
    "Nie myl kopca z całkowicie posortowaną tablicą",
    "Stosuj przy wyszukiwaniu kolejnego najmniejszego kosztu"
  ],
  "code": "import heapq\nh=[8,4,6,1]\nheapq.heapify(h)\nprint(heapq.heappop(h))\nheapq.heappush(h,2)\nprint(heapq.heappop(h))",
  "output": "1\n2",
  "explain": [
    "Początkowo najmniejszą wartością jest 1",
    "Po jej usunięciu wstawiamy 2",
    "Nowym minimum jest 2"
  ],
  "task": {
    "title": "Kolejność minimum",
    "input": "6 1 4",
    "output": "1 4 6",
    "hint": "Pobierz wszystkie trzy elementy kopca po kolei.",
    "harder": "Przechowuj pary (koszt, numer wierzchołka).",
    "instruction": "Utwórz min-kopiec zawierający liczby 6, 1, 4. Pobieraj wartości aż do opróżnienia, a następnie wypisz je w kolejności pobierania.",
    "challenge": {
      "instruction": "Utwórz kopiec krotek (koszt, numer_wierzchołka) i pobieraj wierzchołki od najmniejszego kosztu. Wypisz numery wierzchołków.",
      "input": "(7,2), (3,4), (5,1)",
      "output": "4 1 2"
    },
    "solution": "import heapq\n\nh = [6, 1, 4]\nheapq.heapify(h)\nwynik = []\nwhile h:\n    wynik.append(heapq.heappop(h))\nprint(*wynik)",
    "starter": "# Kolejność minimum\n",
    "check": {
      "stdout": "1 4 6"
    }
  },
  "adv": "",
  "visual": "heap",
  "complexity": "Wstawianie/usuwanie O(log n); odczyt minimum O(1)",
  "library": "heapq",
  "level": "ALGORITHMY"
} satisfies Lesson;
