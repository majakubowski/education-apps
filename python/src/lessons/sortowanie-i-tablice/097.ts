import type { Lesson } from '../../lesson';

export default {
  "id": "097",
  "cat": 5,
  "title": "Wyszukiwanie granicy: pierwszy element spełniający warunek",
  "goal": "Znajdziesz miejsce przejścia od False do True.",
  "story": "W posortowanej liście ocen chcemy znaleźć pierwszy wynik co najmniej 70. Zamiast badać każdą ocenę, korzystamy z tego, że po znalezieniu progu wszystkie wartości na prawo też go spełniają. Szukamy granicy, nie konkretnej liczby. To uniwersalny wariant wyszukiwania binarnego.",
  "steps": [
    "Przyjmij zakres [lewy,prawy) ze sztucznym końcem len(a)",
    "Oblicz środek",
    "Jeśli a[mid] spełnia warunek, zapamiętaj prawy=mid",
    "W przeciwnym razie odsuń lewy=mid+1",
    "Po spotkaniu granic lewy jest odpowiedzią"
  ],
  "code": "a = [10,30,50,70,80]\nx = 60\nl, p = 0, len(a)\nwhile l<p:\n    m=(l+p)//2\n    if a[m]>=x: p=m\n    else: l=m+1\nprint(l)",
  "output": "3",
  "explain": [
    "50 nie spełnia >=60, więc szukamy na prawo",
    "70 już spełnia warunek i może być pierwszym kandydatem",
    "Ostatecznie granica leży na indeksie 3"
  ],
  "task": {
    "title": "Próg 5",
    "input": "1 2 5 5 7",
    "output": "2",
    "hint": "Znajdź pierwszy indeks liczby >=5.",
    "harder": "Zlicz wartości w przedziale [a,b] za pomocą dwóch granic.",
    "instruction": "Dla posortowanej listy [1,2,5,5,7] znajdź pierwszy indeks o wartości co najmniej 5. Wypisz indeks liczony od zera.",
    "challenge": {
      "instruction": "Za pomocą dwóch wyszukiwań granicy policz liczbę elementów należących do przedziału [a,b] (z obiema granicami włącznie).",
      "input": "lista [1,2,2,4,5,7]; a=2, b=5",
      "output": "4"
    },
    "solution": "a = [1, 2, 5, 5, 7]\nx = 5\nl, p = 0, len(a)\nwhile l<p:\n    m=(l+p)//2\n    if a[m]>=x: p=m\n    else: l=m+1\nprint(l)",
    "starter": "# Próg 5\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": "binary",
  "complexity": "O(log n)",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
