import type { Lesson } from '../../lesson';

export default {
  "id": "135",
  "cat": 7,
  "title": "Drzewo: rodzice, dzieci i głębokość",
  "goal": "Zrozumiesz strukturę hierarchiczną bez cykli.",
  "story": "W firmie pracownik może mieć przełożonego i podwładnych. Takie relacje tworzą drzewo, jeśli istnieje jeden korzeń i nie ma cykli. Odległość od korzenia nazywamy głębokością. Drzewo jest szczególnym grafem, więc można przejść po nim wszerz (BFS, Breadth-First Search) lub w głąb (DFS, Depth-First Search).",
  "steps": [
    "Znajdź korzeń",
    "Zapisz dzieci każdego wierzchołka",
    "Ustaw głębokość korzenia na 0",
    "Przejdź po kolejnych poziomach BFS",
    "Dla dziecka ustaw głębokość rodzica+1"
  ],
  "code": "from collections import deque\ndzieci = [[1, 2], [3], [], []]\ngleb = [-1] * 4\ngleb[0] = 0\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in dzieci[u]:\n        gleb[v] = gleb[u] + 1\n        q.append(v)\nprint(gleb)",
  "output": "[0, 1, 1, 2]",
  "explain": [
    "Korzeń 0 ma głębokość 0",
    "Dzieci 1 i 2 mają głębokość 1",
    "Wnuk 3 ma głębokość 2"
  ],
  "task": {
    "title": "Głębokość wnuka",
    "input": "0→1→2",
    "output": "2",
    "hint": "Utwórz trzy wierzchołki w łańcuchu i wypisz głębokość 2.",
    "harder": "Wyznacz liczbę potomków każdego pracownika.",
    "instruction": "Masz drzewo 0→1→2, którego korzeń ma głębokość 0. Oblicz i wypisz głębokość wierzchołka 2.",
    "challenge": {
      "instruction": "Dla drzewa podanego w postaci listy rodziców wypisz liczbę wszystkich potomków (bez siebie samego) każdego wierzchołka, w kolejności 0,1,2,3,4.",
      "input": "rodzice [-1,0,0,1,1]",
      "output": "4 2 0 0 0"
    },
    "solution": "from collections import deque\ndzieci = [[1], [2], []]\ngleb = [-1] * len(dzieci)\ngleb[0] = 0\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in dzieci[u]:\n        gleb[v] = gleb[u] + 1\n        q.append(v)\nprint(gleb[2])",
    "starter": "# Głębokość wnuka\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": "tree",
  "complexity": "O(n)",
  "library": "collections",
  "level": "ALGORITHMY"
} satisfies Lesson;
