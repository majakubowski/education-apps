import type { Lesson } from '../../lesson';

export default {
  "id": "147",
  "cat": 8,
  "title": "LCA — najniższy wspólny przodek w drzewie",
  "goal": "Odnajdziesz najbliższą wspólną osobę w hierarchii.",
  "story": "W drzewie genealogicznym dwie osoby mają różnych rodziców, ale wspólnego dziadka. Najniższy wspólny przodek (LCA, Lowest Common Ancestor) to najgłębszy węzeł, który jest przodkiem obu. Dla małych danych można zebrać przodków jednego wierzchołka i przejść od drugiego w górę. Przy wielkich danych używa się binary lifting.",
  "steps": [
    "Zapisz rodzica każdego wierzchołka",
    "Przejdź od u ku korzeniowi i zapisz wszystkich przodków",
    "Przejdź od v ku korzeniowi",
    "Pierwszy wierzchołek, który jest w zbiorze przodków u, to LCA",
    "Sprawdź przypadek, gdy jeden węzeł jest przodkiem drugiego"
  ],
  "code": "rodzic = [-1, 0, 0, 1, 1, 2]\n\ndef lca(a, b):\n    prz = set()\n    while a != -1:\n        prz.add(a)\n        a = rodzic[a]\n    while b not in prz:\n        b = rodzic[b]\n    return b\nprint(lca(3, 4))\nprint(lca(3, 5))",
  "output": "1\n0",
  "explain": [
    "Rodzicem 3 i 4 jest 1, więc LCA(3,4)=1",
    "Wierzchołek 5 leży pod 2, a 3 pod 1",
    "Ich pierwszym wspólnym przodkiem jest korzeń 0"
  ],
  "task": {
    "title": "Wspólny przodek",
    "input": "rodzic [-1,0,0,1,1] — 3 i 4",
    "output": "1",
    "hint": "Utwórz tablicę rodziców i wyznacz LCA dla 3 i 4.",
    "harder": "Poznaj binary lifting dla wielu zapytań.",
    "instruction": "Masz drzewo opisane listą rodziców [-1,0,0,1,1]. Znajdź najniższego wspólnego przodka wierzchołków 3 i 4. Wypisz jego numer.",
    "challenge": {
      "instruction": "Rozszerz rozwiązanie o wiele zapytań LCA. Dla trzech par wierzchołków wypisz numer ich najniższego wspólnego przodka, po jednym wyniku w wierszu.",
      "input": "rodzice [-1,0,0,1,1]; zapytania (3,4), (2,4), (1,4)",
      "output": "1\n0\n1"
    },
    "solution": "rodzic = [-1, 0, 0, 1, 1]\n\ndef lca(a, b):\n    prz = set()\n    while a != -1:\n        prz.add(a)\n        a = rodzic[a]\n    while b not in prz:\n        b = rodzic[b]\n    return b\nprint(lca(3, 4))",
    "starter": "# Wspólny przodek\n",
    "check": {
      "stdout": "1"
    }
  },
  "adv": "",
  "visual": "tree",
  "complexity": "Prosta metoda O(wysokości drzewa)",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "LCA (lowest common ancestor) to najniższy wspólny przodek dwóch wierzchołków w ukorzenionym drzewie. Wersja podstawowa zapisuje przodków pierwszego wierzchołka i wspina się od drugiego, aż znajdzie wspólną osobę w „rodzinie” drzewa. Dla bardzo wielu zapytań stosuje się szybsze przygotowanie danych."
} satisfies Lesson;
