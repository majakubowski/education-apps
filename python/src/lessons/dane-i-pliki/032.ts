import type { Lesson } from '../../lesson';

export default {
  "id": "032",
  "cat": 2,
  "title": "Napisy: pojedyncze znaki i fragmenty",
  "goal": "Przeanalizujesz tekst znak po znaku.",
  "story": "Napisy są podobne do list, ale ich elementy to znaki i nie można ich pojedynczo zmieniać. Zamiast przeglądać tylko liczby, możemy analizować imiona, hasła czy kody.",
  "steps": [
    "tekst[0] to pierwszy znak",
    "len(tekst) to liczba znaków",
    "tekst[a:b] pobiera fragment",
    "tekst[::-1] odwraca tekst"
  ],
  "code": "s = \"kot\"\nprint(s[0])\nprint(s[-1])\nprint(s[::-1])",
  "output": "k\nt\ntok",
  "explain": [
    "Indeks -1 oznacza ostatni znak",
    "Krok -1 powoduje odwrócenie",
    "Napisy są niemutowalne, więc s[0]=\"m\" nie zadziała"
  ],
  "task": {
    "title": "Wypisz pierwszą i ostatnią literę tekstu \"Python\"",
    "input": "Python",
    "output": "P\nn",
    "hint": "tekst[::-1] odwraca tekst",
    "harder": "Dla \"oko\" odwrócenie daje \"oko\"",
    "instruction": "Utwórz napis „Python”. Wypisz jego pierwszy i ostatni znak, każdy w nowym wierszu.",
    "challenge": {
      "instruction": "Utwórz napis „oko”. Odwróć go przy użyciu wycinka [::-1] i wypisz wynik.",
      "input": "oko",
      "output": "oko"
    },
    "solution": "s = \"Python\"\nprint(s[0])\nprint(s[-1])",
    "starter": "# Wypisz pierwszą i ostatnią literę tekstu \"Python\"\n",
    "check": {
      "stdout": "P\nn"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Napis również można odczytywać po indeksach i wycinać fragmenty, ale w przeciwieństwie do listy nie można podmienić pojedynczego znaku przez s[0] = \"A\". Zamiast tego tworzymy nowy napis."
} satisfies Lesson;
