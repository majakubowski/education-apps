import type { Lesson } from '../../lesson';

export default {
  "id": "130",
  "cat": 7,
  "title": "Graf: wierzchołki i krawędzie",
  "goal": "Zamienisz rzeczywistą sieć połączeń w strukturę danych.",
  "story": "Wyobraź sobie miasta połączone drogami. Każde miasto jest wierzchołkiem, a droga krawędzią. Graf skierowany pozwala na drogę jednokierunkową; nieskierowany oznacza połączenie w obie strony. W Pythonie najwygodniej zapisać sąsiadów każdego wierzchołka jako listę sąsiedztwa.",
  "steps": [
    "Ponumeruj wierzchołki 0..n−1",
    "Dla każdego utwórz pustą listę sąsiadów",
    "Dodaj v do listy sąsiadów u",
    "Dla grafu nieskierowanego dodaj też u do listy v",
    "Sprawdź, czy krawędź oznacza kierunek"
  ],
  "code": "n=4\ng=[[] for _ in range(n)]\nfor u,v in [(0,1),(0,2),(2,3)]:\n    g[u].append(v)\n    g[v].append(u)\nprint(g[0])\nprint(g[3])",
  "output": "[1, 2]\n[2]",
  "explain": [
    "Z miasta 0 można pojechać do 1 lub 2",
    "Miasto 3 ma jednego sąsiada, 2",
    "Do listy dodajemy obie strony, bo graf jest nieskierowany"
  ],
  "task": {
    "title": "Sąsiedzi 1",
    "input": "0-1; 1-2",
    "output": "[0, 2]",
    "hint": "Utwórz graf nieskierowany z dwóch krawędzi i wypisz g[1].",
    "harder": "Przepisz go jako graf skierowany.",
    "instruction": "Zbuduj listę sąsiedztwa dla grafu nieskierowanego z krawędziami 0–1 i 1–2. Wypisz listę sąsiadów wierzchołka 1 w kolejności dodawania krawędzi.",
    "challenge": {
      "instruction": "Zbuduj graf skierowany z krawędziami 0→1 i 1→2. Wypisz wychodzących sąsiadów wszystkich trzech wierzchołków, każdy w osobnym wierszu.",
      "input": "0→1; 1→2",
      "output": "0: [1]\n1: [2]\n2: []"
    },
    "solution": "n=3\ng=[[] for _ in range(n)]\nfor u,v in [(0, 1), (1, 2)]:\n    g[u].append(v)\n    g[v].append(u)\nprint(g[1])",
    "starter": "# Sąsiedzi 1\n",
    "check": {
      "stdout": "[0, 2]"
    }
  },
  "adv": "",
  "visual": "graph",
  "complexity": "Lista sąsiedztwa: O(n+m) pamięci",
  "library": "",
  "level": "ALGORITHMY",
  "deeper": "Graf składa się z wierzchołków (obiektów, miejsc lub stanów) oraz krawędzi (połączeń). W grafie skierowanym przejście A → B nie musi oznaczać, że wolno przejść z B do A. Lista sąsiedztwa opisuje osobno, dokąd prowadzą krawędzie z każdego wierzchołka."
} satisfies Lesson;
