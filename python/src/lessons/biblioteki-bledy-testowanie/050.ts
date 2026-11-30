import type { Lesson } from '../../lesson';

export default {
  "id": "050",
  "cat": 3,
  "title": "collections.deque: kolejka i operacje na końcach",
  "goal": "Zobaczysz, dlaczego do kolejki lepiej używać deque niż listy.",
  "story": "W kolejce w sklepie nowa osoba staje na końcu, a obsługiwana wychodzi z przodu. Lista Pythona potrafi usuwać element z przodu, ale wymaga wtedy przesunięcia reszty. deque jest do tego zaprojektowana: append i popleft działają efektywnie. Przyda się później w BFS (Breadth-First Search — przeszukiwaniu wszerz), czyli algorytmie badającym kolejno coraz dalsze miejsca w grafie.",
  "steps": [
    "Utwórz deque z listy",
    "append dodaje na koniec",
    "popleft pobiera i usuwa z początku",
    "appendleft i pop obsługują przeciwne końce",
    "Nie używaj deque, jeśli potrzebujesz częstego dostępu do środkowych indeksów"
  ],
  "code": "from collections import deque\nq = deque([\"Ala\", \"Ola\"])\nq.append(\"Jan\")\nprint(q.popleft())\nprint(list(q))",
  "output": "Ala\n['Ola', 'Jan']",
  "explain": [
    "Najpierw w kolejce są Ala i Ola",
    "Jan dochodzi na koniec",
    "popleft usuwa najstarszą osobę, więc zostają Ola i Jan"
  ],
  "task": {
    "title": "Kolejka biletowa",
    "input": "A B C",
    "output": "A\n['B', 'C']",
    "hint": "Utwórz deque z trzech liter, wypisz popleft oraz listę pozostałych.",
    "harder": "Sprawdź appendleft, aby dodać klienta priorytetowego.",
    "instruction": "Utwórz deque z trzech osób A, B, C w tej kolejności. Obsłuż pierwszą osobę przez popleft(), wypisz ją, a następnie wypisz pozostałą kolejkę jako listę.",
    "challenge": {
      "instruction": "Utwórz deque z klientami A i B, następnie dodaj osobę VIP na początek przez appendleft(). Wypisz, kto będzie obsłużony jako pierwszy.",
      "input": "A, B; nowy klient VIP",
      "output": "VIP"
    },
    "solution": "from collections import deque\nq = deque([\"A\", \"B\", \"C\"])\nprint(q.popleft())\nprint(list(q))",
    "starter": "# Kolejka biletowa\n",
    "check": {
      "stdout": "A\n['B', 'C']"
    }
  },
  "adv": "",
  "visual": "queue",
  "complexity": "",
  "library": "collections",
  "level": "PRAKTYKA",
  "deeper": "deque jest wygodne, kiedy często dodajesz lub usuwasz elementy z początku kolejki. Zwykła lista też pozwala usunąć pierwszy element, ale dla dużej liczby elementów takie usuwanie jest kosztowniejsze. Do wyszukiwania wszerz (BFS) użyjemy właśnie deque."
} satisfies Lesson;
