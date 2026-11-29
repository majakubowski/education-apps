import type { Lesson } from '../../lesson';

export default {
  "id": "143",
  "cat": 8,
  "title": "Kruskal i minimalne drzewo rozpinające",
  "goal": "Połącz wszystkie miasta możliwie tanim zestawem dróg.",
  "story": "Jeśli chcesz połączyć kilka miejsc kablami, nie potrzebujesz wszystkich możliwych połączeń. Szukasz zbioru dróg bez cykli o minimalnej sumie kosztów. Kruskal sortuje krawędzie od najtańszej i dodaje krawędź tylko wtedy, gdy łączy dotychczas rozłączne grupy. Do wykrywania grup służy DSU (Disjoint Set Union — struktura zbiorów rozłącznych).",
  "steps": [
    "Posortuj krawędzie po wadze rosnąco",
    "Na początku każdy wierzchołek jest osobną grupą",
    "Dla kolejnej krawędzi sprawdź reprezentantów końców",
    "Jeśli są różni, dodaj koszt i połącz grupy",
    "Skończ po wybraniu n−1 krawędzi"
  ],
  "code": "p = list(range(3))\n\ndef f(x):\n    while p[x] != x:\n        x = p[x]\n    return x\nkraw = [(1, 0, 1), (4, 0, 2), (2, 1, 2)]\nwynik = 0\nfor w, a, b in sorted(kraw):\n    a, b = (f(a), f(b))\n    if a != b:\n        p[a] = b\n        wynik += w\nprint(wynik)",
  "output": "3",
  "explain": [
    "Najtańsza krawędź 0–1 kosztuje 1",
    "Następnie 1–2 kosztuje 2 i łączy pozostałe miasto",
    "Droższa krawędź 0–2 nie jest potrzebna, bo utworzyłaby cykl"
  ],
  "task": {
    "title": "Najtańsza sieć",
    "input": "0-1=2, 1-2=3, 0-2=8",
    "output": "5",
    "hint": "Dodaj kolejno dwie najtańsze krawędzie niepowodujące cyklu.",
    "harder": "Zaimplementuj efektywne DSU z rozmiarem grup.",
    "instruction": "W grafie nieskierowanym o trzech wierzchołkach i krawędziach 0–1 (2), 1–2 (3), 0–2 (8) znajdź wagę minimalnego drzewa rozpinającego algorytmem Kruskala.",
    "challenge": {
      "instruction": "Zaimplementuj Kruskala z DSU, łącząc po rozmiarze grup. Znajdź wagę minimalne drzewo rozpinające (MST, Minimum Spanning Tree) dla podanego grafu.",
      "input": "0–1=4; 1–2=1; 0–2=3",
      "output": "4"
    },
    "solution": "p = list(range(3))\n\ndef f(x):\n    while p[x] != x:\n        x = p[x]\n    return x\nkraw = [(2, 0, 1), (8, 0, 2), (3, 1, 2)]\nwynik = 0\nfor w, a, b in sorted(kraw):\n    a, b = (f(a), f(b))\n    if a != b:\n        p[a] = b\n        wynik += w\nprint(wynik)",
    "starter": "# Najtańsza sieć\n",
    "check": {
      "stdout": "5"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "O(m log m) na sortowanie",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "Minimalne drzewo rozpinające (MST, ang. minimum spanning tree) łączy wszystkie wierzchołki grafu nieskierowanego możliwie tanio, nie tworząc cykli. Algorytm Kruskala przegląda krawędzie od najtańszych, a DSU pomaga sprawdzić, czy dołączenie krawędzi zamknęłoby cykl."
} satisfies Lesson;
