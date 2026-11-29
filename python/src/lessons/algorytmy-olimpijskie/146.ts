import type { Lesson } from '../../lesson';

export default {
  "id": "146",
  "cat": 8,
  "title": "SCC — silnie spójne składowe w grafie skierowanym",
  "goal": "Zidentyfikujesz grupy w grafie skierowanym, w których wszyscy mogą dotrzeć do wszystkich.",
  "story": "W grafie jednokierunkowym zwykła spójność nie wystarcza. Szukamy SCC (Strongly Connected Components — silnie spójnych składowych), czyli grup wierzchołków, między którymi da się przejść w obie strony. Jeżeli A może dotrzeć do B, ale B nie może wrócić do A, nie są w tej samej silnie spójnej składowej. Algorytm Kosaraju wykonuje dwa przeszukiwania: najpierw ustala kolejność kończenia, a potem przeszukuje graf z odwróconymi krawędziami.",
  "steps": [
    "Wykonaj DFS i zapisz kolejność zakończenia wierzchołków",
    "Odwróć kierunek wszystkich krawędzi",
    "Przeglądaj wierzchołki w odwrotnej kolejności kończenia",
    "Każdy nowy DFS w grafie odwróconym daje jedną SCC"
  ],
  "code": "g = [[1], [2], [0, 3], []]\nn = len(g)\nrev = [[] for _ in range(n)]\nfor u in range(n):\n    for v in g[u]:\n        rev[v].append(u)\nseen = set()\norder = []\n\ndef dfs(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen:\n            dfs(v)\n    order.append(u)\nfor i in range(n):\n    if i not in seen:\n        dfs(i)\nseen.clear()\nile = 0\n\ndef dfs2(u):\n    seen.add(u)\n    for v in rev[u]:\n        if v not in seen:\n            dfs2(v)\nfor u in reversed(order):\n    if u not in seen:\n        ile += 1\n        dfs2(u)\nprint(ile)",
  "output": "2",
  "explain": [
    "Wierzchołki 0,1,2 tworzą cykl, więc każdy jest osiągalny z każdego",
    "Z 2 można dotrzeć do 3, ale z 3 nie można wrócić",
    "Otrzymujemy dwie SCC"
  ],
  "task": {
    "title": "Ile SCC?",
    "input": "0→1, 1→0, 1→2",
    "output": "2",
    "hint": "W algorytmie Kosaraju potrzebne są dwie fazy DFS: najpierw zapisz kolejność kończenia, a potem przeszukaj odwrócone krawędzie.",
    "harder": "Spróbuj wersji iteracyjnej bez ryzyka limitu rekurencji.",
    "instruction": "W grafie skierowanym z krawędziami 0→1, 1→0, 1→2 znajdź liczbę silnie spójnych składowych (SCC).",
    "challenge": {
      "instruction": "Dla grafu z cyklem 0→1→2→0 i krawędzią 2→3 wyznacz liczbę SCC. Wypisz samą liczbę.",
      "input": "0→1, 1→2, 2→0, 2→3",
      "output": "2"
    },
    "solution": "g = [[1], [0, 2], []]\nn = len(g)\nrev = [[] for _ in range(n)]\nfor u in range(n):\n    for v in g[u]:\n        rev[v].append(u)\nseen = set()\norder = []\n\ndef dfs(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen:\n            dfs(v)\n    order.append(u)\nfor i in range(n):\n    if i not in seen:\n        dfs(i)\nseen.clear()\nile = 0\n\ndef dfs2(u):\n    seen.add(u)\n    for v in rev[u]:\n        if v not in seen:\n            dfs2(v)\nfor u in reversed(order):\n    if u not in seen:\n        ile += 1\n        dfs2(u)\nprint(ile)",
    "starter": "# Ile SCC?\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "O(n+m)",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "SCC (strongly connected component) to silnie spójna składowa grafu skierowanego: zbiór wierzchołków, między którymi można dotrzeć w obie strony. Algorytm Kosaraju wykonuje dwa przeszukiwania DFS — drugie w grafie z odwróconymi kierunkami krawędzi."
} satisfies Lesson;
