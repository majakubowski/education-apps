import type { Lesson } from '../../lesson';

export default {
  "id": "131",
  "cat": 7,
  "title": "BFS (przeszukiwanie wszerz): najkrótsza droga przy jednakowych kosztach",
  "goal": "Znajdziesz drogę z najmniejszą liczbą krawędzi.",
  "story": "Wyobraź sobie falę rozchodzącą się w wodzie. BFS (Breadth-First Search — przeszukiwanie wszerz) bada najpierw wszystkie miejsca oddalone o 1 krok, potem o 2, potem o 3. Używa kolejki FIFO (First In, First Out — pierwszy dodany, pierwszy obsłużony), dzięki czemu pierwszy raz odwiedzony wierzchołek osiągany jest najkrótszą liczbą krawędzi w grafie nieważonym.",
  "steps": [
    "Zapisz odległości początkowo jako -1",
    "Dla startu ustaw 0 i dodaj go do kolejki",
    "Pobierz początek kolejki",
    "Dla nieodwiedzonych sąsiadów ustaw odległość +1 i dodaj do kolejki",
    "Powtarzaj aż do jej opróżnienia"
  ],
  "code": "from collections import deque\ng = [[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]]\nd = [-1] * 5\nd[0] = 0\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if d[v] == -1:\n            d[v] = d[u] + 1\n            q.append(v)\nprint(d[4])",
  "output": "3",
  "explain": [
    "Z wierzchołka 0 osiągamy 1 i 2 w jednym kroku",
    "Z 1 lub 2 osiągamy 3 w dwóch krokach",
    "Z 3 docieramy do 4 w trzech krokach"
  ],
  "task": {
    "title": "Odległość w grafie",
    "input": "0-1-2-3",
    "output": "3",
    "hint": "Dla prostego łańcucha od 0 do 3 wypisz odległość 3.",
    "harder": "Odtwórz całą ścieżkę, przechowując rodziców.",
    "instruction": "Zbuduj nieważony graf-łańcuch 0–1–2–3. Uruchom BFS od 0 i wypisz liczbę krawędzi w najkrótszej drodze do 3.",
    "challenge": {
      "instruction": "Zapisuj poprzedników w BFS. Dla łańcucha 0–1–2–3 odtwórz drogę od 0 do 3. Wypisz wierzchołki w kolejności przejścia.",
      "input": "0-1-2-3",
      "output": "0 1 2 3"
    },
    "solution": "from collections import deque\ng = [[1], [0, 2], [1, 3], [2]]\nd = [-1] * len(g)\nd[0] = 0\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if d[v] == -1:\n            d[v] = d[u] + 1\n            q.append(v)\nprint(d[3])",
    "starter": "# Odległość w grafie\n",
    "check": {
      "stdout": "3"
    }
  },
  "adv": "",
  "visual": "bfs",
  "complexity": "O(n+m) czasu, O(n) pamięci",
  "library": "collections",
  "level": "ALGORITHMY",
  "deeper": "BFS to przeszukiwanie wszerz (breadth-first search). Najpierw odwiedza wierzchołki o odległości 1, potem 2, następnie 3 itd. Dlatego znajduje najkrótszą ścieżkę pod względem liczby krawędzi, jeśli każda krawędź ma jednakowy koszt. Korzysta z kolejki FIFO."
} satisfies Lesson;
