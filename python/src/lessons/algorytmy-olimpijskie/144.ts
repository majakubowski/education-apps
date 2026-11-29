import type { Lesson } from '../../lesson';

export default {
  "id": "144",
  "title": "Algorytm Prima — budowanie taniej sieci",
  "goal": "Zbudujesz minimalne drzewo rozpinające, dodając kolejne najtańsze połączenia.",
  "story": "Wyobraź sobie kilka domów, które trzeba połączyć kablami. Chcesz, aby wszystkie domy były połączone, ale koszt kabli był jak najmniejszy. Algorytm Prima startuje od jednego domu i za każdym razem dokłada najtańsze połączenie prowadzące z już połączonej grupy do nowego domu.",
  "steps": [
    "Wybierz dowolny wierzchołek startowy",
    "Zbierz krawędzie wychodzące z już połączonych wierzchołków",
    "Wybierz najtańszą, której drugi koniec nie jest jeszcze dołączony",
    "Powtarzaj, aż wszystkie wierzchołki trafią do drzewa",
    "Zsumuj koszty wybranych krawędzi"
  ],
  "code": "import heapq\ngraf = [[(1,1),(3,2)],[(1,0),(2,2)],[(3,0),(2,1)]]\nodw = {0}\npq = [(waga,v) for waga,v in graf[0]]\nheapq.heapify(pq)\nkoszt = 0\nwhile pq:\n    w,v = heapq.heappop(pq)\n    if v in odw:\n        continue\n    odw.add(v)\n    koszt += w\n    for w2,u in graf[v]:\n        if u not in odw:\n            heapq.heappush(pq,(w2,u))\nprint(koszt)",
  "output": "3",
  "explain": [
    "Łączymy 0 z 1 za 1",
    "Dalsze najtańsze połączenie 1 z 2 kosztuje 2",
    "Łączny koszt to 3; bez cyklu i wszystkie wierzchołki połączone"
  ],
  "visual": "graph",
  "library": "heapq",
  "complexity": "O((n+m) log m) w wersji z kopcem",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Trójkąt kabli",
    "instruction": "Dla trzech wierzchołków A,B,C i krawędzi AB=2, AC=4, BC=1 policz minimalny koszt połączenia wszystkich wierzchołków.",
    "input": "AB=2, AC=4, BC=1",
    "output": "3",
    "hint": "Zacznij od jednego wierzchołka. W każdym kroku dobieraj najtańszą krawędź łączącą odwiedzone z nieodwiedzonym wierzchołkiem.",
    "harder": "Dla łańcucha A-B-C-D o kosztach 1,2,3 wypisz sumę minimalnego drzewa.",
    "challenge": {
      "instruction": "Dla łańcucha A-B-C-D o kosztach 1,2,3 wypisz sumę minimalnego drzewa.",
      "input": "AB=1, BC=2, CD=3",
      "output": "6"
    },
    "solution": "import heapq\ngraf = [[(2, 1), (4, 2)], [(2, 0), (1, 2)], [(4, 0), (1, 1)]]\nodw = {0}\npq = [(waga,v) for waga,v in graf[0]]\nheapq.heapify(pq)\nkoszt = 0\nwhile pq:\n    w,v = heapq.heappop(pq)\n    if v in odw:\n        continue\n    odw.add(v)\n    koszt += w\n    for w2,u in graf[v]:\n        if u not in odw:\n            heapq.heappush(pq,(w2,u))\nprint(koszt)",
    "starter": "# Trójkąt kabli\n",
    "check": {
      "stdout": "3"
    }
  },
  "cat": 8,
  "level": "OLIMPIADA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
