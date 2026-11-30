import type { Lesson } from '../../lesson';

export default {
  "id": "132",
  "cat": 7,
  "title": "DFS — przeszukiwanie w głąb z cofaniem",
  "goal": "Przejdziesz po wszystkich osiągalnych wierzchołkach.",
  "story": "W labiryncie możesz wybierać pierwszą dostępną drogę, iść nią jak najdalej, a potem cofać się do rozgałęzienia. To DFS (Depth-First Search — przeszukiwanie w głąb). Możesz zrobić go rekurencyjnie lub za pomocą stosu. DFS przydaje się do spójności grafu, analizy drzew, zależności i wyszukiwania cykli.",
  "steps": [
    "Oznacz start jako odwiedzony",
    "Dla każdego sąsiada sprawdź, czy już był odwiedzony",
    "Jeżeli nie, wejdź rekurencyjnie do tego sąsiada",
    "Po odwiedzeniu wszystkich sąsiadów wróć do poprzedniego wierzchołka",
    "Pamiętaj o limicie rekurencji dla bardzo dużych grafów"
  ],
  "code": "g=[[1,2],[0,3],[0],[1]]\nodw=set()\ndef dfs(u):\n    odw.add(u)\n    for v in g[u]:\n        if v not in odw: dfs(v)\ndfs(0)\nprint(len(odw))",
  "output": "4",
  "explain": [
    "Z 0 wchodzimy do 1, następnie do 3",
    "Wracamy do 0 i przechodzimy do 2",
    "Wszystkie cztery wierzchołki zostały odwiedzone"
  ],
  "task": {
    "title": "Zasięg DFS",
    "input": "0-1; 2-3",
    "output": "2",
    "hint": "Uruchom DFS od 0 w grafie z dwiema oddzielnymi krawędziami.",
    "harder": "Policz liczbę spójnych składowych.",
    "instruction": "W grafie nieskierowanym z krawędziami 0–1 oraz 2–3 uruchom DFS od 0. Policz, ile różnych wierzchołków odwiedzi i wypisz ich liczbę.",
    "challenge": {
      "instruction": "W tym samym grafie uruchamiaj DFS z każdego jeszcze nieodwiedzonego wierzchołka i wypisz liczbę spójnych składowych.",
      "input": "wierzchołki 0,1,2,3; krawędzie 0-1 i 2-3",
      "output": "2"
    },
    "solution": "g=[[1], [0], [3], [2]]\nodw=set()\ndef dfs(u):\n    odw.add(u)\n    for v in g[u]:\n        if v not in odw: dfs(v)\ndfs(0)\nprint(len(odw))",
    "starter": "# Zasięg DFS\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": "dfs",
  "complexity": "O(n+m) czasu",
  "library": "",
  "level": "ALGORITHMY",
  "deeper": "DFS to przeszukiwanie w głąb (depth-first search). Próbujemy iść jedną drogą jak najdalej, a gdy zabraknie nowych sąsiadów, cofamy się do wcześniejszego rozgałęzienia. DFS można zapisać rekurencyjnie albo przy użyciu własnego stosu."
} satisfies Lesson;
