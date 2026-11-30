import type { Lesson } from '../../lesson';

export default {
  "id": "140",
  "cat": 7,
  "title": "Drzewo przedziałowe: zapytania o fragmenty",
  "goal": "Nauczysz się łączyć informacje z małych odcinków w większe.",
  "story": "Jeśli często pytasz o minimum w różnych fragmentach tablicy, zwykłe przejście po fragmencie może być wolne. Drzewo przedziałowe trzyma wynik dla całego przedziału w korzeniu, a poniżej wyniki dla jego połówek. Odpowiedź na zapytanie składa się z kilku pasujących węzłów.",
  "steps": [
    "Umieść liście tablicy na końcowym poziomie drzewa",
    "Dla rodzica połącz wyniki dwóch dzieci np. przez sumę",
    "Przy zapytaniu przesuwaj granice zakresu ku górze",
    "Wybieraj węzły całkowicie należące do zapytania"
  ],
  "code": "a = [2, 3, 5, 7]\nn = len(a)\ndr = [0] * (2 * n)\ndr[n:] = a\nfor i in range(n - 1, 0, -1):\n    dr[i] = dr[2 * i] + dr[2 * i + 1]\n\ndef suma(l, r):\n    l += n\n    r += n\n    s = 0\n    while l < r:\n        if l % 2:\n            s += dr[l]\n            l += 1\n        if r % 2:\n            r -= 1\n            s += dr[r]\n        l //= 2\n        r //= 2\n    return s\nprint(suma(1, 3))",
  "output": "8",
  "explain": [
    "Zakres [1,3) zawiera liczby 3 i 5",
    "Drzewo przechowuje sumy bloków, więc nie trzeba sumować pojedynczych elementów po każdej zmianie",
    "Odpowiedź wynosi 8"
  ],
  "task": {
    "title": "Suma przedziału",
    "input": "2 3 5 7, [0,2)",
    "output": "5",
    "hint": "Wygeneruj drzewo i zapytaj o dwie pierwsze wartości.",
    "harder": "Dodaj aktualizację pojedynczego elementu.",
    "instruction": "Zbuduj drzewo przedziałowe obliczające sumy dla [2,3,5,7]. Wypisz sumę elementów o indeksach [0,2), czyli pierwszych dwóch liczb.",
    "challenge": {
      "instruction": "Zmień wartość elementu o indeksie 1 (liczonym od zera) na 10 i ponownie wypisz sumę przedziału [0,2).",
      "input": "lista [2,3,5,7]; indeks 1 := 10",
      "output": "12"
    },
    "solution": "a = [2, 3, 5, 7]\nn = len(a)\ndr = [0] * (2 * n)\ndr[n:] = a\nfor i in range(n - 1, 0, -1):\n    dr[i] = dr[2 * i] + dr[2 * i + 1]\n\ndef suma(l, r):\n    l += n\n    r += n\n    s = 0\n    while l < r:\n        if l % 2:\n            s += dr[l]\n            l += 1\n        if r % 2:\n            r -= 1\n            s += dr[r]\n        l //= 2\n        r //= 2\n    return s\nprint(suma(0, 2))",
    "starter": "# Suma przedziału\n",
    "check": {
      "stdout": "5"
    }
  },
  "adv": "",
  "visual": "tree",
  "complexity": "O(n) budowy, O(log n) zapytania i aktualizacji",
  "library": "",
  "level": "ALGORITHMY",
  "deeper": "Drzewo przedziałowe przechowuje w węzłach podsumowania kolejnych przedziałów. W tym przykładzie podsumowaniem jest suma. Zapytanie suma(l, r) obejmuje indeksy od l do r-1 — prawa granica jest wyłączona. Ten szczegół zapobiega wielu błędom."
} satisfies Lesson;
