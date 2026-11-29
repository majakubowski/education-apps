import type { Lesson } from '../../lesson';

export default {
  "id": "138",
  "cat": 7,
  "title": "DSU (zbiory rozłączne): łączenie zbiorów i sprawdzanie połączeń",
  "goal": "Szybko sprawdzisz, czy dwa elementy należą do jednej grupy.",
  "story": "Wyobraź sobie, że sieć miast rozbudowuje się o kolejne drogi. Po każdym dodaniu chcesz wiedzieć, czy dwa miasta są już połączone. DSU (Disjoint Set Union — struktura zbiorów rozłącznych) trzyma grupy w postaci drzew rodziców. Funkcja find znajduje reprezentanta grupy, a union łączy dwie grupy, jeśli były różne.",
  "steps": [
    "Na starcie każdy element jest własnym rodzicem",
    "find idzie do korzenia grupy",
    "Kompresja ścieżki skraca przyszłe wyszukiwania",
    "union łączy dwa różne korzenie",
    "Porównaj find(a)==find(b)"
  ],
  "code": "p = list(range(4))\n\ndef find(x):\n    if p[x] != x:\n        p[x] = find(p[x])\n    return p[x]\n\ndef union(a, b):\n    p[find(a)] = find(b)\nunion(0, 1)\nunion(1, 2)\nprint(find(0) == find(2))\nprint(find(0) == find(3))",
  "output": "True\nFalse",
  "explain": [
    "Najpierw 0 i 1 należą do tej samej grupy",
    "Po połączeniu 1 i 2, także 0 i 2 są razem",
    "Wierzchołek 3 nadal jest osobno"
  ],
  "task": {
    "title": "Czy w tej samej grupie?",
    "input": "0-1, 2-3",
    "output": "NIE",
    "hint": "Połącz pary i sprawdź find(0)==find(3).",
    "harder": "Dodaj union by size lub rank.",
    "instruction": "Dla par wierzchołków 0–1 i 2–3 wykonaj operacje union w strukturze DSU. Wypisz „TAK”, jeśli 0 i 3 należą do tej samej grupy, w przeciwnym razie „NIE”.",
    "challenge": {
      "instruction": "Rozszerz DSU o łączenie zbiorów według rozmiaru. Wykonaj trzy operacje union i sprawdź, czy 0 i 3 należą do tej samej grupy.",
      "input": "union(0,1); union(2,3); union(1,2); zapytanie 0 i 3",
      "output": "TAK"
    },
    "solution": "p = list(range(4))\n\ndef find(x):\n    if p[x] != x:\n        p[x] = find(p[x])\n    return p[x]\n\ndef union(a, b):\n    p[find(a)] = find(b)\nunion(0, 1)\nunion(2, 3)\nprint(\"TAK\" if find(0) == find(3) else \"NIE\")",
    "starter": "# Czy w tej samej grupie?\n",
    "check": {
      "stdout": "NIE"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "Z kompresją ścieżek i union-by-rank niemal O(1) amortyzowane",
  "library": "",
  "level": "ALGORITHMY",
  "deeper": "DSU (disjoint set union), czyli struktura zbiorów rozłącznych, służy do szybkiego łączenia grup i sprawdzania, czy dwa elementy należą do tej samej grupy. Zwróć uwagę na dwie operacje: find ustala reprezentanta grupy, a union łączy dwie grupy."
} satisfies Lesson;
