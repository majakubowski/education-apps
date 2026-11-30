import type { Lesson } from '../../lesson';

export default {
  "id": "067",
  "cat": 4,
  "title": "Wyszukiwanie liniowe: czy element istnieje?",
  "goal": "Sprawdzisz kolejne wartości, aż znajdziesz szukaną.",
  "story": "Gdy masz nieposortowane pudełka, aby znaleźć klucz, musisz sprawdzać je jedno po drugim. Wyszukiwanie liniowe jest proste i działa bez sortowania. Kończysz natychmiast po znalezieniu pasującego elementu. Jeśli go nie ma, trzeba obejrzeć wszystkie pudełka.",
  "steps": [
    "Zacznij od pierwszej wartości",
    "Porównaj ją z szukaną",
    "Jeśli równa, zwróć True",
    "Jeśli nie, przejdź do następnej",
    "Po przejrzeniu całości zwróć False"
  ],
  "code": "def znajdz(a, szukana):\n    for x in a:\n        if x == szukana:\n            return True\n    return False\nprint(znajdz([4, 7, 2], 7))\nprint(znajdz([4, 7, 2], 8))",
  "output": "True\nFalse",
  "explain": [
    "Dla 7 pierwsza wartość 4 nie pasuje",
    "Druga wartość 7 pasuje, funkcja kończy się z True",
    "Dla 8 nie ma pasującej wartości i po pętli zwracamy False"
  ],
  "task": {
    "title": "Czy występuje 9?",
    "input": "1 4 9 2",
    "output": "TAK",
    "hint": "Wczytaj listę i wypisz TAK, jeśli zawiera 9; inaczej NIE.",
    "harder": "Zwróć indeks pierwszego wystąpienia lub -1.",
    "instruction": "Wczytaj listę liczb z jednego wiersza. Przeszukaj ją od lewej do prawej i wypisz „TAK”, gdy znajduje się w niej 9, w przeciwnym razie „NIE”.",
    "challenge": {
      "instruction": "Zamiast odpowiedzi TAK/NIE wypisz indeks pierwszego wystąpienia 9 w liście, a gdy dziewiątki nie ma — -1. Indeksy liczymy od zera.",
      "input": "1 9 9 2",
      "output": "1"
    },
    "solution": "def znajdz(a, szukana):\n    for x in a:\n        if x == szukana:\n            return True\n    return False\nliczby = list(map(int, input().split()))\nprint(\"TAK\" if znajdz(liczby, 9) else \"NIE\")",
    "starter": "# Czy występuje 9?\n",
    "check": {
      "stdout": "TAK"
    },
    "stdin": [
      "1 4 9 2"
    ]
  },
  "adv": "",
  "visual": "search",
  "complexity": "O(n) czasu, O(1) pamięci",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
