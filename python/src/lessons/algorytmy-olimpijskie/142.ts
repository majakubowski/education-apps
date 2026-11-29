import type { Lesson } from '../../lesson';

export default {
  "id": "142",
  "cat": 8,
  "title": "Sortowanie topologiczne: kolejność zadań zależnych",
  "goal": "Ułożysz działania, w których pewne kroki muszą nastąpić wcześniej.",
  "story": "Zanim pomalujesz ściany, musisz je zagruntować; zanim uruchomisz program, zainstaluj zależności. Takie relacje tworzą graf skierowany. Jeśli nie ma cyklu, można znaleźć kolejność topologiczną, w której każda zależność występuje przed zadaniem, które jej wymaga. Algorytm Kahna kolejno wybiera zadania bez niespełnionych wymagań.",
  "steps": [
    "Policz stopień wejściowy każdego wierzchołka",
    "Włóż wszystkie wierzchołki o stopniu 0 do kolejki",
    "Pobieraj wierzchołek, dopisuj do odpowiedzi i usuwaj jego krawędzie",
    "Gdy stopień sąsiada spadnie do 0, dodaj go do kolejki",
    "Jeśli nie uda się pobrać wszystkich wierzchołków, graf ma cykl"
  ],
  "code": "from collections import deque\ng = [[1, 2], [3], [3], []]\nwej = [0, 1, 1, 2]\nq = deque((i for i, v in enumerate(wej) if v == 0))\nwynik = []\nwhile q:\n    u = q.popleft()\n    wynik.append(u)\n    for v in g[u]:\n        wej[v] -= 1\n        if wej[v] == 0:\n            q.append(v)\nprint(wynik)",
  "output": "[0, 1, 2, 3]",
  "explain": [
    "Na początku tylko 0 nie ma zależności",
    "Po wykonaniu 0 można zrobić 1 i 2",
    "Dopiero po obu można wykonać 3"
  ],
  "task": {
    "title": "Kolejność operacji",
    "input": "0→1→2",
    "output": "0 1 2",
    "hint": "Utwórz graf-łańcuch i wykonaj sortowanie topologiczne.",
    "harder": "Wykryj cykl przez liczbę przetworzonych wierzchołków.",
    "instruction": "W grafie zależności 0→1→2 wykonaj sortowanie topologiczne i wypisz jedną poprawną kolejność wykonywania zadań.",
    "challenge": {
      "instruction": "Dodaj krawędź 2→0 do grafu 0→1→2. Wykryj, że powstał cykl, porównując liczbę przetworzonych wierzchołków z ich łączną liczbą. Wypisz „CYKL” lub „BRAK CYKLU”.",
      "input": "0→1, 1→2, 2→0",
      "output": "CYKL"
    },
    "solution": "from collections import deque\ng = [[1], [2], []]\nwej = [0, 1, 1]\nq = deque((i for i, v in enumerate(wej) if v == 0))\nwynik = []\nwhile q:\n    u = q.popleft()\n    wynik.append(u)\n    for v in g[u]:\n        wej[v] -= 1\n        if wej[v] == 0:\n            q.append(v)\nprint(*wynik)",
    "starter": "# Kolejność operacji\n",
    "check": {
      "stdout": "0 1 2"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "O(n+m)",
  "library": "collections",
  "level": "OLIMPIADA",
  "deeper": "Sortowanie topologiczne ma sens tylko w grafie skierowanym bez cykli. Jeśli zadanie A musi być wykonane przed B, zapisujesz krawędź A → B. Algorytm wybiera wierzchołki, które nie mają już niewykonanych poprzedników. Jeżeli na końcu nie uporządkujemy wszystkich wierzchołków, graf zawiera cykl."
} satisfies Lesson;
