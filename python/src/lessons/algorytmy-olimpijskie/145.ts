import type { Lesson } from '../../lesson';

export default {
  "id": "145",
  "cat": 8,
  "title": "Bellman–Ford: ścieżki także z ujemnymi wagami",
  "goal": "Poznasz metodę relaksacji wszystkich krawędzi.",
  "story": "Wagi nie muszą oznaczać odległości; mogą reprezentować zysk lub stratę, więc mogą być ujemne. Dijkstra nie jest wtedy bezpieczny. Bellman–Ford powtarza poprawianie odległości po wszystkich krawędziach. Po maksymalnie n−1 rundach znajdziemy najkrótsze drogi, jeśli nie ma osiągalnego cyklu ujemnego.",
  "steps": [
    "Zainicjalizuj odległość startu na 0, pozostałe na nieskończoność",
    "Przejdź po wszystkich krawędziach i popraw odległość v z u, jeśli to korzystne",
    "Powtórz najwyżej n−1 razy",
    "Dodatkowa runda wykryje cykl ujemny"
  ],
  "code": "n = 3\nkraw = [(0, 1, 4), (0, 2, 5), (1, 2, -3)]\nd = [float('inf')] * n\nd[0] = 0\nfor _ in range(n - 1):\n    for u, v, w in kraw:\n        if d[u] != float('inf') and d[v] > d[u] + w:\n            d[v] = d[u] + w\nprint(d[2])",
  "output": "1",
  "explain": [
    "Bezpośrednio 0→2 kosztuje 5",
    "Droga 0→1 kosztuje 4, a 1→2 ma wagę −3",
    "Łączna droga przez 1 kosztuje 1"
  ],
  "task": {
    "title": "Wagi dodatnie i ujemne",
    "input": "0→1=2, 1→2=-1, 0→2=5",
    "output": "1",
    "hint": "Uruchom relaksacje dla grafu trzech wierzchołków.",
    "harder": "Dodaj wykrywanie osiągalnego cyklu ujemnego.",
    "instruction": "W grafie skierowanym masz krawędzie 0→1 (2), 1→2 (-1), 0→2 (5). Znajdź minimalny koszt drogi z 0 do 2 za pomocą Bellmana–Forda.",
    "challenge": {
      "instruction": "Dodaj wykrywanie ujemnego cyklu osiągalnego z wierzchołka 0. Wypisz „CYKL UJEMNY”, jeśli taki cykl istnieje.",
      "input": "0→1 (1), 1→2 (-3), 2→1 (1)",
      "output": "CYKL UJEMNY"
    },
    "solution": "n = 3\nkraw = [(0, 1, 2), (0, 2, 5), (1, 2, -1)]\nd = [float('inf')] * n\nd[0] = 0\nfor _ in range(n - 1):\n    for u, v, w in kraw:\n        if d[u] != float('inf') and d[v] > d[u] + w:\n            d[v] = d[u] + w\nprint(d[2])",
    "starter": "# Wagi dodatnie i ujemne\n",
    "check": {
      "stdout": "1"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "O(nm)",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "Bellman–Ford może obsługiwać ujemne wagi krawędzi. Wykonuje kolejne rundy „rozluźniania” odległości: jeżeli przejście przez krawędź poprawia wynik, zapisuje nową wartość. Po n−1 rundach dodatkowa poprawa może oznaczać osiągalny cykl ujemny."
} satisfies Lesson;
