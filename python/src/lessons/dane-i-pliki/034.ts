import type { Lesson } from '../../lesson';

export default {
  "id": "034",
  "cat": 2,
  "title": "Znaki i kody: ord(), chr(), ASCII (standard kodowania znaków) i Unicode",
  "goal": "Zamienisz znaki na liczby i odwrotnie.",
  "story": "Komputer przechowuje znaki jako liczby. Dzięki temu możemy np. przesunąć literę w alfabecie i zbudować prosty szyfr. ASCII (American Standard Code for Information Interchange — amerykański standard kodowania znaków) obejmuje podstawowe litery, cyfry i symbole. Unicode pozwala reprezentować znaki z wielu alfabetów świata.",
  "steps": [
    "ord(\"A\") zwraca kod znaku A",
    "chr(66) daje znak B",
    "Sprawdź różnicę między A i a",
    "Pamiętaj, że polskie znaki także mają kody Unicode"
  ],
  "code": "print(ord(\"A\"))\nprint(chr(66))\nprint(ord(\"a\") - ord(\"A\"))",
  "output": "65\nB\n32",
  "explain": [
    "Kod litery A to 65",
    "B ma kolejny kod: 66",
    "Małe i wielkie litery łacińskie różnią się o 32 w ASCII"
  ],
  "task": {
    "title": "Wypisz kod litery \"C\" i znak o kodzie 68",
    "input": "C 68",
    "output": "67\nD",
    "hint": "Pamiętaj, że polskie znaki także mają kody Unicode",
    "harder": "ord(\"ą\") daje 261 — to już Unicode",
    "instruction": "Wypisz kod Unicode litery C za pomocą ord() oraz znak odpowiadający kodowi 68 za pomocą chr(), każdy wynik w nowym wierszu.",
    "challenge": {
      "instruction": "Wyświetl kod Unicode małej litery „ą”, korzystając z ord().",
      "input": "ą",
      "output": "261"
    },
    "solution": "print(ord(\"C\"))\nprint(chr(68))",
    "starter": "# Wypisz kod litery \"C\" i znak o kodzie 68\n",
    "check": {
      "stdout": "67\nD"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
