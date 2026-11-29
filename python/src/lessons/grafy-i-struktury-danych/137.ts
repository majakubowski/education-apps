import type { Lesson } from '../../lesson';

export default {
  "id": "137",
  "cat": 7,
  "title": "Dijkstra: najtańsza trasa w ważonym grafie",
  "goal": "Znajdziesz najkrótszą ścieżkę, gdy krawędzie mają różne koszty.",
  "story": "BFS (Breadth-First Search — przeszukiwanie wszerz) działa, gdy każdy ruch kosztuje tyle samo. Co jeśli jedna droga ma 1 km, a druga 20 km? Potrzebujemy Dijkstry: zawsze wybieramy jeszcze nieprzetworzony wierzchołek o najmniejszym znanym koszcie dojścia. Kolejka priorytetowa pozwala sprawnie odnajdywać taki wierzchołek. Ważne: wagi muszą być nieujemne.",
  "steps": [
    "Zapisz odległości jako nieskończoność, a start jako 0",
    "Dodaj (0,start) do kopca",
    "Pobierz najmniejszą parę (koszt,wierzchołek)",
    "Przejrzyj krawędzie i aktualizuj koszt sąsiada, jeśli znalazłeś lepszą trasę",
    "Pomijaj nieaktualne wpisy w kopcu"
  ],
  "code": "import heapq\ng = [[(1, 2), (2, 6)], [(2, 1)], []]\nd = [float('inf')] * 3\nd[0] = 0\nh = [(0, 0)]\nwhile h:\n    du, u = heapq.heappop(h)\n    if du != d[u]:\n        continue\n    for v, w in g[u]:\n        if d[v] > du + w:\n            d[v] = du + w\n            heapq.heappush(h, (d[v], v))\nprint(d[2])",
  "output": "3",
  "explain": [
    "Bezpośrednia droga 0→2 kosztuje 6",
    "Droga 0→1 kosztuje 2, a 1→2 dodatkowo 1",
    "Algorytm poprawia koszt dojścia do 2 z 6 na 3"
  ],
  "task": {
    "title": "Najkrótsza trasa",
    "input": "0→1 (4), 0→2 (10), 1→2 (3)",
    "output": "7",
    "hint": "Zapisz graf jako listy par (cel,waga) i uruchom Dijkstrę.",
    "harder": "Dodaj odtwarzanie poprzedników.",
    "instruction": "W grafie skierowanym masz krawędzie 0→1 o koszcie 4, 0→2 o koszcie 10 i 1→2 o koszcie 3. Użyj algorytmu Dijkstry i wypisz najtańszy koszt drogi z 0 do 2.",
    "challenge": {
      "instruction": "Przechowuj rodziców podczas działania Dijkstry i odtwórz najtańszą ścieżkę z 0 do 2 w podanym grafie.",
      "input": "0→1=4; 0→2=10; 1→2=3",
      "output": "0 1 2"
    },
    "solution": "import heapq\ng = [[(1, 4), (2, 10)], [(2, 3)], []]\nd = [float('inf')] * 3\nd[0] = 0\nh = [(0, 0)]\nwhile h:\n    du, u = heapq.heappop(h)\n    if du != d[u]:\n        continue\n    for v, w in g[u]:\n        if d[v] > du + w:\n            d[v] = du + w\n            heapq.heappush(h, (d[v], v))\nprint(d[2])",
    "starter": "# Najkrótsza trasa\n",
    "check": {
      "stdout": "7"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "O((n+m) log n) z kopcem",
  "library": "heapq",
  "level": "ALGORITHMY",
  "deeper": "Algorytm Dijkstry znajduje najkrótsze ścieżki w grafie o nieujemnych wagach. Nie stosuj go bezmyślnie, gdy krawędzie mogą mieć wagi ujemne — do takich zadań poznasz później algorytm Bellmana–Forda. Kopiec pomaga zawsze wybierać wierzchołek o najmniejszej aktualnie znanej odległości."
} satisfies Lesson;
