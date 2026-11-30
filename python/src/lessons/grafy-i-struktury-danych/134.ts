import type { Lesson } from '../../lesson';

export default {
  "id": "134",
  "cat": 7,
  "title": "Labirynt na planszy: BFS (przeszukiwanie wszerz) na kratkach",
  "goal": "Znajdziesz najkrótszą drogę, traktując kratki jak wierzchołki.",
  "story": "Planszę złożoną z wolnych pól i ścian można potraktować jak graf. Każda wolna kratka jest wierzchołkiem, a sąsiadami są pola na górze, na dole, z lewej i prawej. Wykorzystamy BFS (Breadth-First Search — przeszukiwanie wszerz), które znajduje najkrótszą drogę w liczbie kroków. Nie musisz budować jawnej listy sąsiedztwa — sąsiadów obliczysz na bieżąco z czterech przesunięć.",
  "steps": [
    "Znajdź współrzędne pola startowego",
    "Umieść je w kolejce z odległością 0",
    "Dla każdego pola sprawdź czterech sąsiadów",
    "Odrzuć pozycje poza planszą, ściany i odwiedzone",
    "Zatrzymaj się po osiągnięciu celu"
  ],
  "code": "from collections import deque\nplansza = ['S..', '##.', '..K']\nq = deque([(0, 0, 0)])\nodw = {(0, 0)}\nwhile q:\n    x, y, d = q.popleft()\n    if plansza[x][y] == 'K':\n        print(d)\n        break\n    for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:\n        a, b = (x + dx, y + dy)\n        if 0 <= a < 3 and 0 <= b < 3 and (plansza[a][b] != '#') and ((a, b) not in odw):\n            odw.add((a, b))\n            q.append((a, b, d + 1))",
  "output": "4",
  "explain": [
    "Ze startu możemy przejść w prawo dwa razy",
    "Następnie w dół, bo lewa strona jest ścianą",
    "Jeszcze jeden krok w dół prowadzi do K",
    "Razem cztery ruchy"
  ],
  "task": {
    "title": "Prosta plansza",
    "input": "S.K",
    "output": "2",
    "hint": "Dla jednego wiersza długości 3 odczytaj odległość od S do K.",
    "harder": "Dodaj wypisywanie samej trasy, nie tylko długości.",
    "instruction": "Dla jednorzędowego labiryntu „S.K” (S = start, K = cel, . = przejście) policz najmniejszą liczbę ruchów do celu; wolno przechodzić na pola sąsiednie bokiem.",
    "challenge": {
      "instruction": "Rozszerz BFS o odtwarzanie trasy. W jednowierszowym labiryncie S..K wypisz współrzędne kolumn kolejno odwiedzanych na najkrótszej trasie.",
      "input": "S..K, jeden wiersz, kolumny 0..3",
      "output": "0 1 2 3"
    },
    "solution": "from collections import deque\nplansza = ['S.K']\nq = deque([(0, 0, 0)])\nodw = {(0, 0)}\nwhile q:\n    x, y, d = q.popleft()\n    if plansza[x][y] == 'K':\n        print(d)\n        break\n    for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:\n        a, b = (x + dx, y + dy)\n        if 0 <= a < len(plansza) and 0 <= b < len(plansza[a]) and (plansza[a][b] != '#') and ((a, b) not in odw):\n            odw.add((a, b))\n            q.append((a, b, d + 1))",
    "starter": "# Prosta plansza\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": "matrix",
  "complexity": "O(wysokość·szerokość)",
  "library": "collections",
  "level": "ALGORITHMY"
} satisfies Lesson;
