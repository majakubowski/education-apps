import type { Lesson } from '../../lesson';

export default {
  "id": "103",
  "cat": 5,
  "title": "Dwa wskaźniki: szukanie par o danej sumie",
  "goal": "Przeszukasz posortowaną listę z dwóch stron.",
  "story": "Potrzebujesz znaleźć dwie liczby o sumie 10. Zamiast sprawdzać wszystkie pary, ustaw jeden palec na najmniejszej liczbie, drugi na największej. Jeśli ich suma jest za mała, zwiększ mniejszą. Jeśli za duża, zmniejsz większą. Posortowanie daje pewność, że nie przegapisz poprawnej pary.",
  "steps": [
    "Ustaw lewy=0 i prawy=n−1",
    "Oblicz sumę wskazanych elementów",
    "Jeśli równa celowi, znaleziono parę",
    "Jeśli za mała, zwiększ lewy",
    "Jeśli za duża, zmniejsz prawy"
  ],
  "code": "a = [1, 2, 4, 6, 9]\nk = 10\nl, p = (0, len(a) - 1)\nwhile l < p:\n    s = a[l] + a[p]\n    if s == k:\n        print(a[l], a[p])\n        break\n    if s < k:\n        l += 1\n    else:\n        p -= 1",
  "output": "1 9",
  "explain": [
    "Wskazujemy 1 i 9, czyli od razu 10",
    "Gdyby było zbyt mało, przesunęlibyśmy lewy wskaźnik w prawo",
    "Metoda opiera się na uporządkowaniu listy"
  ],
  "task": {
    "title": "Para o sumie 8",
    "input": "1 2 3 5 9",
    "output": "3 5",
    "hint": "Znajdź parę w posortowanej liście.",
    "harder": "Policz liczbę różnych par o zadanej sumie z duplikatami.",
    "instruction": "W posortowanej liście [1,2,3,5,9] znajdź dwie wartości o sumie 8 za pomocą wskaźnika z lewej i prawej strony. Wypisz wartości w kolejności rosnącej.",
    "challenge": {
      "instruction": "Policz różne pary indeksów (i,j), gdzie i<j, których wartości sumują się do 6. Dwie identyczne wartości na różnych indeksach mogą tworzyć kilka par.",
      "input": "lista [1,2,2,4,4,5]; suma=6",
      "output": "5"
    },
    "solution": "a = [1, 2, 3, 5, 9]\nk = 8\nl, p = (0, len(a) - 1)\nwhile l < p:\n    s = a[l] + a[p]\n    if s == k:\n        print(a[l], a[p])\n        break\n    if s < k:\n        l += 1\n    else:\n        p -= 1",
    "starter": "# Para o sumie 8\n",
    "check": {
      "stdout": "3 5"
    }
  },
  "adv": "",
  "visual": "twopointers",
  "complexity": "O(n) po posortowaniu",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
