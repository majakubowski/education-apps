import type { Lesson } from '../../lesson';

export default {
  "id": "104",
  "cat": 5,
  "title": "Przesuwane okno: najdłuższy fragment spełniający warunek",
  "goal": "Utrzymasz zakres danych bez przeliczania całej jego sumy.",
  "story": "Szukasz najdłuższego ciągłego fragmentu dni, w których łączny wydatek nie przekroczył limitu. Zamiast sumować każdy możliwy przedział, utrzymujesz okno: prawy wskaźnik dodaje elementy, a lewy usuwa je, gdy przekroczysz budżet. Ten wariant działa bezpośrednio dla nieujemnych wartości.",
  "steps": [
    "Zacznij z lewym=0 i sumą=0",
    "Przesuwaj prawy koniec, dodając nową wartość",
    "Gdy suma>K, odejmuj element spod lewego końca i przesuwaj lewy",
    "Zapisuj największą długość aktualnego okna"
  ],
  "code": "a = [2, 1, 3, 2, 1]\nk = 6\nl = 0\ns = 0\nbest = 0\nfor p, x in enumerate(a):\n    s += x\n    while s > k:\n        s -= a[l]\n        l += 1\n    best = max(best, p - l + 1)\nprint(best)",
  "output": "3",
  "explain": [
    "Fragment [2,1,3] ma sumę 6 i długość 3",
    "Po dodaniu kolejnej 2 suma przekroczy 6, więc przesuwamy lewy koniec",
    "Także [1,3,2] i [3,2,1] mają sumę 6; najdłuższe okno ma długość 3"
  ],
  "task": {
    "title": "Długość okna",
    "input": "1 2 1 1, K=4",
    "output": "3",
    "hint": "Dla [1,2,1,1] fragment [1,2,1] ma sumę 4 i długość 3.",
    "harder": "Wyjaśnij, czemu ujemne liczby psują monotoniczność tej metody.",
    "instruction": "Dla listy dodatnich liczb [1,2,1,1] znajdź długość najdłuższego spójnego fragmentu o sumie nie większej niż 4. Użyj przesuwanego okna.",
    "challenge": {
      "instruction": "Wyjaśnij, czemu standardowe przesuwane okno dla sumy <= K może nie działać dla liczb ujemnych: znajdź najdłuższy spójny fragment o sumie <= 3, sprawdzając wszystkie fragmenty.",
      "input": "lista [4,-2,1], K=3",
      "output": "3"
    },
    "solution": "a = [1, 2, 1, 1]\nk = 4\nl = 0\ns = 0\nbest = 0\nfor p, x in enumerate(a):\n    s += x\n    while s > k:\n        s -= a[l]\n        l += 1\n    best = max(best, p - l + 1)\nprint(best)",
    "starter": "# Długość okna\n",
    "check": {
      "stdout": "3"
    }
  },
  "adv": "",
  "visual": "window",
  "complexity": "O(n) dla elementów nieujemnych",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
