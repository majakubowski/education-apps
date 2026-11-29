import type { Lesson } from '../../lesson';

export default {
  "id": "098",
  "cat": 5,
  "title": "Suma prefiksowa: szybkie sumy przedziałów",
  "goal": "Obliczysz sumy wielu fragmentów listy bez powtarzania dodawania.",
  "story": "Wyobraź sobie tabelę codziennych przychodów. Chcesz znać sumę od dnia 3 do 7. Zamiast dodawać te dni za każdym razem, przygotuj narastające sumy: pref[i] zawiera sumę pierwszych i elementów. Wtedy suma przedziału [l,r) to pref[r] − pref[l]. Uwaga: pref zaczynamy od zera, by wzór działał także dla początku listy.",
  "steps": [
    "Zbuduj pref od [0]",
    "Dołączaj pref[-1]+kolejna_liczba",
    "Przy zapytaniu o zakres [l,r) odejmij pref[r]-pref[l]",
    "Przećwicz pojedynczy element i cały zakres"
  ],
  "code": "a = [2, 4, 1, 3]\npref = [0]\nfor x in a: pref.append(pref[-1]+x)\nprint(pref)\nprint(pref[4]-pref[1])",
  "output": "[0, 2, 6, 7, 10]\n8",
  "explain": [
    "Sumy narastająco to 0,2,6,7,10",
    "Fragment indeksów 1..3 ma elementy 4,1,3",
    "Wynik 10−2=8"
  ],
  "task": {
    "title": "Suma środka",
    "input": "3 1 4 1 5",
    "output": "6",
    "hint": "Dla indeksów [1,4) policz 1+4+1.",
    "harder": "Obsłuż sto tysięcy zapytań o sumy przedziałów.",
    "instruction": "Dla listy [3,1,4,1,5] zbuduj sumy prefiksowe. Następnie policz sumę elementów o indeksach 1, 2 i 3, czyli w przedziale [1,4).",
    "challenge": {
      "instruction": "Używając sum prefiksowych, obsłuż trzy zapytania o sumy przedziałów [l,r), bez ponownego sumowania elementów w pętli.",
      "input": "lista [2,4,1,3]; przedziały [0,2), [1,4), [2,3)",
      "output": "6\n8\n1"
    },
    "solution": "a = [3, 1, 4, 1, 5]\npref = [0]\nfor x in a: pref.append(pref[-1]+x)\nprint(pref[4]-pref[1])",
    "starter": "# Suma środka\n",
    "check": {
      "stdout": "6"
    }
  },
  "adv": "",
  "visual": "prefix",
  "complexity": "O(n) przygotowania i O(1) na zapytanie",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
