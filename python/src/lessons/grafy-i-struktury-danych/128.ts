import type { Lesson } from '../../lesson';

export default {
  "id": "128",
  "cat": 7,
  "title": "Kolejka FIFO — kto pierwszy, ten pierwszy",
  "goal": "Zrozumiesz strukturę potrzebną do przeszukiwania wszerz (BFS, Breadth-First Search) i symulowania obsługi.",
  "story": "Osoby wchodzą do kolejki od końca i są obsługiwane od początku. To FIFO (First In, First Out — pierwszy włożony, pierwszy wyjęty). Do implementacji używamy deque, ponieważ usuwanie pierwszego elementu zwykłej listy wymaga przesuwania wielu elementów. Kolejka pozwoli nam przeszukiwać graf warstwami.",
  "steps": [
    "Utwórz deque",
    "Dodawaj kolejne osoby przez append",
    "Pobieraj najstarszą przez popleft",
    "Sprawdź, czy kolejka nie jest pusta"
  ],
  "code": "from collections import deque\nq=deque([1,2])\nq.append(3)\nprint(q.popleft())\nprint(q.popleft())",
  "output": "1\n2",
  "explain": [
    "Pierwszym elementem jest 1",
    "Dołączenie 3 nie zmienia kolejności osób już czekających",
    "Pierwsze dwa pobrania dają 1, następnie 2"
  ],
  "task": {
    "title": "Obsłuż dwie osoby",
    "input": "A B C",
    "output": "A B",
    "hint": "Pobierz z deque dwa elementy za pomocą popleft.",
    "harder": "Dodaj priorytetowego klienta na początek.",
    "instruction": "Utwórz kolejkę A, B, C. Zdejmij dwa pierwsze elementy za pomocą popleft() i wypisz ich nazwy oddzielone spacją.",
    "challenge": {
      "instruction": "Dodaj do początku kolejki A, B osobę VIP za pomocą appendleft(). Wypisz kolejność wszystkich osób po zmianie.",
      "input": "początkowo A B, potem VIP na początek",
      "output": "VIP A B"
    },
    "solution": "from collections import deque\n\nkolejka = deque([\"A\", \"B\", \"C\"])\nprint(kolejka.popleft(), kolejka.popleft())",
    "starter": "# Obsłuż dwie osoby\n",
    "check": {
      "stdout": "A B"
    }
  },
  "adv": "",
  "visual": "queue",
  "complexity": "append/popleft: O(1)",
  "library": "collections",
  "level": "ALGORITHMY",
  "deeper": "Kolejka FIFO (first in, first out) obsługuje elementy w kolejności ich przyjścia. W Pythonie wygodną strukturą jest collections.deque: append() dodaje z tyłu, a popleft() usuwa z przodu."
} satisfies Lesson;
