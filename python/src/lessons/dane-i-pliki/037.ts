import type { Lesson } from '../../lesson';

export default {
  "id": "037",
  "title": "Szyfr Cezara — przesuwanie liter w alfabecie",
  "goal": "Zaszyfrujesz wiadomość, zastępując każdą literę literą przesuniętą o k miejsc.",
  "story": "Wyobraź sobie alfabet na obracającym się kole. Każdą literę przesuwasz o tę samą liczbę pozycji, np. A→D, B→E. Po dojściu do Z wracasz do A. Szyfr Cezara jest łatwy do złamania i nie nadaje się do ochrony danych, ale świetnie ćwiczy działanie na napisach i resztę z dzielenia.",
  "steps": [
    "Zamień literę na pozycję 0–25 za pomocą ord",
    "Dodaj przesunięcie k",
    "Zastosuj %26, aby zawinąć alfabet na początku",
    "Przekształć pozycję z powrotem na literę przez chr"
  ],
  "code": "def cezar(tekst, k):\n    wynik = \"\"\n    for znak in tekst:\n        poz = ord(znak) - ord(\"A\")\n        wynik += chr(ord(\"A\") + (poz + k) % 26)\n    return wynik\nprint(cezar(\"XYZ\", 3))",
  "output": "ABC",
  "explain": [
    "X ma pozycję 23, więc 23+3=26; 26%26=0 i otrzymujemy A",
    "Y przechodzi w B, Z w C",
    "Ta prosta wersja obsługuje tylko wielkie litery A–Z bez spacji"
  ],
  "visual": "",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Zaszyfruj wyraz",
    "instruction": "Zaszyfruj słowo ABC przesunięciem o 2, korzystając z alfabetu A–Z.",
    "input": "ABC, k=2",
    "output": "CDE",
    "hint": "Dla każdej małej litery najpierw oblicz jej numer względem litery a, dodaj przesunięcie i zastosuj resztę z dzielenia przez 26.",
    "harder": "Zaszyfruj słowo ZZA przesunięciem o 1.",
    "challenge": {
      "instruction": "Zaszyfruj słowo ZZA przesunięciem o 1.",
      "input": "ZZA, k=1",
      "output": "AAB"
    },
    "solution": "def cezar(tekst, k):\n    wynik = \"\"\n    for znak in tekst:\n        poz = ord(znak) - ord(\"A\")\n        wynik += chr(ord(\"A\") + (poz + k) % 26)\n    return wynik\nprint(cezar(\"ABC\", 2))",
    "starter": "# Zaszyfruj wyraz\n",
    "check": {
      "stdout": "CDE"
    }
  },
  "cat": 2,
  "level": "START",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
