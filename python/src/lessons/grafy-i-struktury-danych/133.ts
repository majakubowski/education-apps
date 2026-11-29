import type { Lesson } from '../../lesson';

export default {
  "id": "133",
  "cat": 7,
  "title": "Spójne składowe grafu",
  "goal": "Policzysz odrębne grupy, między którymi nie istnieją ścieżki.",
  "story": "W sieci znajomych mogą istnieć osobne grupy, które nie mają żadnego wspólnego połączenia. To spójne składowe. Wystarczy przejść po wszystkich wierzchołkach: jeśli jeszcze nie został odwiedzony, rozpocznij nowe przeszukiwanie w głąb (DFS, Depth-First Search) i zwiększ licznik składowych.",
  "steps": [
    "Utwórz pusty zbiór odwiedzonych",
    "Przejdź po wszystkich wierzchołkach",
    "Gdy trafisz na nieodwiedzony, zwiększ licznik",
    "Odwiedź całą jego składową przez DFS lub BFS",
    "Wypisz liczbę uruchomień przeszukiwania"
  ],
  "code": "g = [[1], [0], [3], [2], []]\nodw = set()\nliczba = 0\n\ndef dfs(u):\n    odw.add(u)\n    for v in g[u]:\n        if v not in odw:\n            dfs(v)\nfor u in range(len(g)):\n    if u not in odw:\n        liczba += 1\n        dfs(u)\nprint(liczba)",
  "output": "3",
  "explain": [
    "Wierzchołki 0,1 stanowią pierwszą składową",
    "Wierzchołki 2,3 drugą",
    "Izolowany wierzchołek 4 stanowi trzecią składową"
  ],
  "task": {
    "title": "Liczba grup",
    "input": "0-1; 1-2; 3-4",
    "output": "2",
    "hint": "Zlicz przeszukiwania dla pięciu wierzchołków.",
    "harder": "Policz liczbę wysp na mapie znakowej.",
    "instruction": "Dla grafu o wierzchołkach 0,1,2,3,4 i krawędziach 0–1, 1–2, 3–4 policz liczbę spójnych składowych.",
    "challenge": {
      "instruction": "Masz mapę trzech wierszy. Znak # oznacza ląd, a . wodę. Policz wyspy jako spójne grupy pól # połączonych bokami (bez przekątnych).",
      "input": "#.# / ### / ..#",
      "output": "1"
    },
    "solution": "g = [[1], [0, 2], [1], [4], [3]]\nodw = set()\nliczba = 0\n\ndef dfs(u):\n    odw.add(u)\n    for v in g[u]:\n        if v not in odw:\n            dfs(v)\nfor u in range(len(g)):\n    if u not in odw:\n        liczba += 1\n        dfs(u)\nprint(liczba)",
    "starter": "# Liczba grup\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "O(n+m)",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
