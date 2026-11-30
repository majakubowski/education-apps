import type { Lesson } from '../../lesson';

export default {
  "id": "120",
  "cat": 6,
  "title": "Programowanie dynamiczne (DP): LCS — najdłuższy wspólny podciąg",
  "goal": "Poznasz zadanie na dopasowanie fragmentów dwóch sekwencji.",
  "story": "Algorytm LCS (Longest Common Subsequence — najdłuższy wspólny podciąg) jest przykładem programowania dynamicznego (DP, od Dynamic Programming). Masz dwa napisy i szukasz najdłuższego ciągu znaków występującego w obu w tej samej kolejności, ale niekoniecznie obok siebie. Np. dla ABCD i ACBD możesz wybrać ABD albo ACD, długość 3. Budujemy tabelę dp[i][j] dla pierwszych i znaków pierwszego i j znaków drugiego napisu.",
  "steps": [
    "Ustal dp z dodatkowym zerowym wierszem i kolumną",
    "Jeśli ostatnie znaki się zgadzają, dodaj 1 do wyniku dla wcześniejszych",
    "Jeśli się różnią, wybierz lepszy z dwóch sąsiednich wyników",
    "Wynik znajdziesz w prawym dolnym rogu"
  ],
  "code": "a = 'ABCD'\nb = 'ACBD'\ndp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\nfor i in range(1, len(a) + 1):\n    for j in range(1, len(b) + 1):\n        if a[i - 1] == b[j - 1]:\n            dp[i][j] = dp[i - 1][j - 1] + 1\n        else:\n            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\nprint(dp[-1][-1])",
  "output": "3",
  "explain": [
    "Zgodne znaki powiększają istniejący wspólny podciąg",
    "Przy różnych znakach próbujemy pominąć jeden z nich",
    "Długość najlepszego dopasowania to 3"
  ],
  "task": {
    "title": "LCS długość",
    "input": "ABC / AC",
    "output": "2",
    "hint": "Użyj tabeli dp i przejść z lekcji.",
    "harder": "Odtwórz sam podciąg, idąc po tabeli od końca.",
    "instruction": "Dla napisów „ABC” i „AC” znajdź długość najdłuższego wspólnego podciągu (nie musi być spójny). Wypisz samą długość.",
    "challenge": {
      "instruction": "Rozszerz DP o odtworzenie rzeczywistych znaków jednego najdłuższego wspólnego podciągu. Dla podanych napisów wypisz odtworzony podciąg.",
      "input": "napis A=ABC, napis B=AC",
      "output": "AC"
    },
    "solution": "a = 'ABC'\nb = 'AC'\ndp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\nfor i in range(1, len(a) + 1):\n    for j in range(1, len(b) + 1):\n        if a[i - 1] == b[j - 1]:\n            dp[i][j] = dp[i - 1][j - 1] + 1\n        else:\n            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\nprint(dp[-1][-1])",
    "starter": "# LCS długość\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": "dp",
  "complexity": "O(nm) czasu i pamięci",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
