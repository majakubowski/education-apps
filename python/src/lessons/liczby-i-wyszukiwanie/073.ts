import type { Lesson } from '../../lesson';

export default {
  "id": "073",
  "cat": 4,
  "title": "Cyfry liczby: reszta i dzielenie całkowite",
  "goal": "Zamienisz liczbę w ciąg cyfr bez traktowania jej jako tekst.",
  "story": "Masz liczbę 347 i chcesz policzyć sumę cyfr. Ostatnią cyfrę otrzymujesz przez resztę z dzielenia przez 10, czyli 7. Po odrzuceniu ostatniej cyfry zostaje 34; następne reszty to 4 i 3. To fundament wielu zadań maturalnych.",
  "steps": [
    "Pobierz ostatnią cyfrę przez n % 10",
    "Dodaj ją do sumy",
    "Usuń ostatnią cyfrę przez n //= 10",
    "Powtarzaj do wyzerowania liczby",
    "Osobno przemyśl n=0 i liczby ujemne"
  ],
  "code": "n = 347\nsuma = 0\nwhile n > 0:\n    suma += n % 10\n    n //= 10\nprint(suma)",
  "output": "14",
  "explain": [
    "Pierwsza cyfra pobrana to 7, suma=7",
    "Potem 4, suma=11",
    "Na końcu 3, suma=14"
  ],
  "task": {
    "title": "Suma cyfr 2026",
    "input": "2026",
    "output": "10",
    "hint": "Powtarzaj % 10 i // 10; 2+0+2+6=10.",
    "harder": "Zbuduj odwróconą liczbę, np. 1203 → 3021.",
    "instruction": "Dla liczby całkowitej 2026 oblicz sumę jej cyfr przy użyciu dzielenia całkowitego i reszty z dzielenia. Wypisz otrzymaną sumę.",
    "challenge": {
      "instruction": "Odwróć kolejność cyfr liczby całkowitej 1203 za pomocą operacji % i //. Wypisz wynik jako liczbę całkowitą (bez zer wiodących).",
      "input": "1203",
      "output": "3021"
    },
    "solution": "n = 2026\nsuma = 0\nwhile n > 0:\n    suma += n % 10\n    n //= 10\nprint(suma)",
    "starter": "# Suma cyfr 2026\n",
    "check": {
      "stdout": "10"
    }
  },
  "adv": "",
  "visual": "digits",
  "complexity": "O(liczby cyfr)",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
