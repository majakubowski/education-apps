import type { Lesson } from '../../lesson';

export default {
  "id": "081",
  "title": "Systemy ósemkowy i szesnastkowy",
  "goal": "Przeliczysz liczby także do podstaw 8 i 16.",
  "story": "System dziesiętny ma cyfry 0–9, ósemkowy 0–7, a szesnastkowy 0–9 i litery A–F. Zasada jest taka sama: każda pozycja ma wagę będącą kolejną potęgą podstawy. Na maturze możesz spotkać np. zapis 2F₁₆, czyli 2·16 + 15 = 47.",
  "steps": [
    "Ustal podstawę b",
    "Od prawej przypisz kolejne wagi 1, b, b²…",
    "Zamień litery A–F na liczby 10–15",
    "Pomnóż cyfry przez wagi i dodaj je"
  ],
  "code": "print(int(\"2F\", 16))\nprint(int(\"57\", 8))\nprint(format(47, \"X\"))",
  "output": "47\n47\n2F",
  "explain": [
    "F oznacza 15",
    "Ósemkowe 57 to 5·8+7=47",
    "format z X zapisuje liczbę w systemie szesnastkowym wielkimi literami"
  ],
  "visual": "",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Liczba z podstawy 16",
    "instruction": "Przelicz zapis A3 w systemie szesnastkowym na liczbę dziesiętną.",
    "input": "A3 (hex)",
    "output": "163",
    "hint": "Do zamiany na system szesnastkowy możesz użyć format(liczba, \"x\") lub policzyć kolejne reszty z dzielenia przez 16.",
    "harder": "Przelicz liczbę 64 z dziesiętnego na ósemkowy. Wypisz same cyfry zapisu.",
    "challenge": {
      "instruction": "Przelicz liczbę 64 z dziesiętnego na ósemkowy. Wypisz same cyfry zapisu.",
      "input": "64 (dec)",
      "output": "100"
    },
    "solution": "print(int(\"A3\", 16))",
    "starter": "# Liczba z podstawy 16\n",
    "check": {
      "stdout": "163"
    }
  },
  "cat": 4,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
