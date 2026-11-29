import type { Lesson } from '../../lesson';

export default {
  "id": "083",
  "cat": 4,
  "title": "Schemat Hornera: szybkie obliczanie wielomianu",
  "goal": "Obliczysz wielomian przez kolejne mnożenie i dodawanie.",
  "story": "Wyrażenie 2x³+3x²+4x+5 można liczyć przez osobne potęgi, ale prościej przekształcić je do postaci ((2x+3)x+4)x+5. Wtedy powtarzamy tylko dwie operacje: pomnóż dotychczasowy wynik przez x i dodaj następny współczynnik. Ta metoda nazywa się schematem Hornera.",
  "steps": [
    "Zacznij od pierwszego współczynnika",
    "Pomnóż wynik przez x",
    "Dodaj kolejny współczynnik",
    "Powtarzaj aż do wyczerpania współczynników",
    "Wypisz wartość wielomianu"
  ],
  "code": "wsp = [2, 3, 4, 5]\nx = 2\nwynik = 0\nfor a in wsp:\n    wynik = wynik*x + a\nprint(wynik)",
  "output": "41",
  "explain": [
    "Po pierwszym kroku mamy 2",
    "Potem 2*2+3=7",
    "Dalej 7*2+4=18",
    "Na końcu 18*2+5=41"
  ],
  "task": {
    "title": "Wartość x²+2x+3",
    "input": "x=3",
    "output": "18",
    "hint": "Użyj współczynników [1,2,3] oraz x=3.",
    "harder": "Zastosuj Hornera do odczytywania liczby w podstawie k.",
    "instruction": "Oblicz wartość wielomianu x²+2x+3 dla x=3 za pomocą schematu Hornera. Wypisz wynik.",
    "challenge": {
      "instruction": "Zastosuj ten sam schemat do przeliczenia liczby w systemie o podstawie 5 na wartość dziesiętną.",
      "input": "304 w systemie o podstawie 5",
      "output": "79"
    },
    "solution": "wsp = [1, 2, 3]\nx = 3\nwynik = 0\nfor a in wsp:\n    wynik = wynik*x + a\nprint(wynik)",
    "starter": "# Wartość x²+2x+3\n",
    "check": {
      "stdout": "18"
    }
  },
  "adv": "",
  "visual": "horner",
  "complexity": "O(stopia wielomianu)",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
