import type { Lesson } from '../../lesson';

export default {
  "id": "033",
  "cat": 2,
  "title": "Metody napisów: split, join, strip, replace",
  "goal": "Podzielisz tekst na części, oczyścisz go i złożysz ponownie.",
  "story": "Dane z plików często mają zbędne spacje, separatory lub różne wielkości liter. Zanim porównamy teksty, trzeba je przygotować.",
  "steps": [
    "strip() usuwa skrajne białe znaki",
    "split() dzieli tekst na wyrazy",
    "join() skleja listę napisów",
    "replace() zastępuje fragmenty",
    "lower() zamienia litery na małe"
  ],
  "code": "s = \"  Ala ma kota  \"\nslowa = s.strip().lower().split()\nprint(slowa)\nprint(\"-\".join(slowa))",
  "output": "['ala', 'ma', 'kota']\nala-ma-kota",
  "explain": [
    "strip usuwa spacje na końcach, nie ze środka",
    "lower upraszcza porównywanie",
    "split zamienia napis na listę wyrazów, a join wykonuje odwrotną operację"
  ],
  "task": {
    "title": "Z tekstu \"  RAZ DWA  \" wypisz \"raz|dwa\"",
    "input": "  RAZ DWA  ",
    "output": "raz|dwa",
    "hint": "lower() zamienia litery na małe",
    "harder": "\"a,b,c\".replace(\",\", \";\") daje a;b;c",
    "instruction": "Usuń spacje na początku i końcu podanego napisu, zamień litery na małe, a następnie połącz słowa znakiem |. Wypisz wynik.",
    "challenge": {
      "instruction": "Dla napisu „a,b,c” zamień wszystkie przecinki na średniki metodą replace() i wyświetl wynik.",
      "input": "a,b,c",
      "output": "a;b;c"
    },
    "solution": "s = \"  RAZ DWA  \"\nslowa = s.strip().lower().split()\nprint(\"|\".join(slowa))",
    "starter": "# Z tekstu \"  RAZ DWA  \" wypisz \"raz|dwa\"\n",
    "check": {
      "stdout": "raz|dwa"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
