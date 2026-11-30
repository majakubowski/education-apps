import type { Lesson } from '../../lesson';

export default {
  "id": "102",
  "cat": 5,
  "title": "Tablica różnicowa: wiele aktualizacji przedziałów",
  "goal": "Zmienisz wszystkie elementy wielu zakresów bez aktualizowania ich pojedynczo.",
  "story": "Jeśli trzeba dodać 5 do każdej pozycji od 2 do 100000, bezpośrednia pętla może być droga. W tablicy różnicowej zamiast zmieniać każdy element zaznaczamy start i koniec wpływu: +5 przy początku i −5 tuż za końcem. Na końcu jedna suma prefiksowa odtwarza wszystkie wartości.",
  "steps": [
    "Utwórz diff o długości n+1",
    "Dla zakresu [l,r] dodaj v do diff[l]",
    "Odejmij v od diff[r+1]",
    "Przejdź raz po diff, sumując narastająco",
    "Otrzymasz liczbę aktualizacji lub zmienione wartości"
  ],
  "code": "n = 5\ndiff = [0] * (n + 1)\nl, r, v = (1, 3, 4)\ndiff[l] += v\ndiff[r + 1] -= v\ns = 0\nwynik = []\nfor i in range(n):\n    s += diff[i]\n    wynik.append(s)\nprint(wynik)",
  "output": "[0, 4, 4, 4, 0]",
  "explain": [
    "Dodajemy 4 na początku przedziału, czyli indeksie 1",
    "Odejmujemy 4 na indeksie 4, tuż za zakresem",
    "Suma narastająca sprawia, że pozycje 1,2,3 dostają po 4"
  ],
  "task": {
    "title": "Zakres z przyrostem",
    "input": "n=4; [0,2]+=2",
    "output": "2 2 2 0",
    "hint": "Zaznacz początek i koniec w diff, odtwórz wynik.",
    "harder": "Obsłuż trzy nakładające się aktualizacje.",
    "instruction": "Utwórz tablicę czterech zer. Zwiększ o 2 wartości na indeksach 0, 1, 2 za pomocą tablicy różnicowej i wypisz finalną listę.",
    "challenge": {
      "instruction": "Na początku masz pięć zer. Wykonaj trzy operacje zwiększania przedziałów z granicami domkniętymi, używając tablicy różnicowej. Wypisz końcową tablicę.",
      "input": "n=5; [0,2]+=1; [1,3]+=2; [2,4]+=3",
      "output": "1 3 6 5 3"
    },
    "solution": "n = 4\ndiff = [0] * (n + 1)\nl, r, v = (0, 2, 2)\ndiff[l] += v\ndiff[r + 1] -= v\ns = 0\nwynik = []\nfor i in range(n):\n    s += diff[i]\n    wynik.append(s)\nprint(*wynik)",
    "starter": "# Zakres z przyrostem\n",
    "check": {
      "stdout": "2 2 2 0"
    }
  },
  "adv": "",
  "visual": "prefix",
  "complexity": "O(n+q) dla q aktualizacji",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
