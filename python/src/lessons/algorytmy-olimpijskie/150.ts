import type { Lesson } from '../../lesson';

export default {
  "id": "150",
  "cat": 8,
  "title": "Z-function: zgodność fragmentu z początkiem napisu",
  "goal": "Policzysz długości dopasowania kolejnych sufiksów do prefiksu.",
  "story": "Dla każdego miejsca w napisie pytamy: ile kolejnych znaków od tego miejsca zgadza się z początkiem całego napisu? Tablica Z pozwala rozpoznawać powtórzenia i wystąpienia wzorca. Wydajny algorytm utrzymuje fragment [l,r], w którym tekst już znamy, i wykorzystuje poprzednie obliczenia.",
  "steps": [
    "Ustaw Z[0]=0 zgodnie z przyjętą konwencją",
    "Przechowuj aktualne dopasowanie [l,r]",
    "Jeżeli i leży wewnątrz, użyj wcześniej obliczonego wyniku jako startu",
    "Rozszerzaj dopasowanie, porównując znaki",
    "Zaktualizuj prawą granicę"
  ],
  "code": "s = 'aabcaab'\nz = [0] * len(s)\nl = r = 0\nfor i in range(1, len(s)):\n    if i <= r:\n        z[i] = min(r - i + 1, z[i - l])\n    while i + z[i] < len(s) and s[z[i]] == s[i + z[i]]:\n        z[i] += 1\n    if i + z[i] - 1 > r:\n        l, r = (i, i + z[i] - 1)\nprint(z)",
  "output": "[0, 1, 0, 0, 3, 1, 0]",
  "explain": [
    "Na indeksie 1 drugi znak a zgadza się z pierwszym, więc Z[1]=1",
    "Od indeksu 4 początek aab pasuje na długości 3",
    "Pozostałe pozycje nie mają dłuższego dopasowania"
  ],
  "task": {
    "title": "Tablica Z",
    "input": "aaaa",
    "output": "[0, 3, 2, 1]",
    "hint": "Oblicz wartości dla napisu złożonego z czterech liter a.",
    "harder": "Znajdź wzorzec przez połączenie wzorzec + # + tekst.",
    "instruction": "Napisz funkcję Z dla napisu „aaaa”. Ustal Z[0]=0 i wypisz całą tablicę Z.",
    "challenge": {
      "instruction": "Zastosuj funkcję Z do znalezienia wszystkich wystąpień wzorca w tekście. Połącz wzorzec, znak # i tekst, a następnie wypisz indeksy początków dopasowań.",
      "input": "tekst=\"ababa\", wzorzec=\"aba\"",
      "output": "0 2"
    },
    "solution": "s = 'aaaa'\nz = [0] * len(s)\nl = r = 0\nfor i in range(1, len(s)):\n    if i <= r:\n        z[i] = min(r - i + 1, z[i - l])\n    while i + z[i] < len(s) and s[z[i]] == s[i + z[i]]:\n        z[i] += 1\n    if i + z[i] - 1 > r:\n        l, r = (i, i + z[i] - 1)\nprint(z)",
    "starter": "# Tablica Z\n",
    "check": {
      "stdout": "[0, 3, 2, 1]"
    }
  },
  "adv": "",
  "visual": "string",
  "complexity": "O(n)",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "Z-function (funkcja Z) dla pozycji i podaje długość najdłuższego fragmentu zaczynającego się w i i zgodnego z początkiem całego napisu. W implementacji utrzymujemy przedział [l, r] już znalezionej zgodności, aby nie sprawdzać wielokrotnie tych samych znaków."
} satisfies Lesson;
