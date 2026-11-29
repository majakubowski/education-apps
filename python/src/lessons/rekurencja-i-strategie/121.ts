import type { Lesson } from '../../lesson';

export default {
  "id": "121",
  "cat": 6,
  "title": "Programowanie dynamiczne (DP): LIS — najdłuższy rosnący podciąg",
  "goal": "Odnajdziesz liczby, które występują we właściwej kolejności, choć nie obok siebie.",
  "story": "LIS (Longest Increasing Subsequence — najdłuższy rosnący podciąg) to problem, który można rozwiązać programowaniem dynamicznym (DP, od Dynamic Programming). W ciągu 3,1,4,2,5 możesz wybrać rosnący podciąg 1,2,5 długości 3. W podstawowym rozwiązaniu dp[i] oznacza najdłuższy rosnący podciąg kończący się na indeksie i. Porównujemy element i z wcześniejszymi i próbujemy wydłużyć wcześniejszy podciąg.",
  "steps": [
    "Ustaw dp[i]=1 dla każdego i",
    "Dla i rozważ wszystkie j<i",
    "Jeśli a[j]<a[i], spróbuj dp[j]+1",
    "Zapisz maksymalną długość",
    "Odpowiedź to maksimum z dp"
  ],
  "code": "a=[3,1,4,2,5]\ndp=[1]*len(a)\nfor i in range(len(a)):\n    for j in range(i):\n        if a[j]<a[i]:\n            dp[i]=max(dp[i],dp[j]+1)\nprint(max(dp))",
  "output": "3",
  "explain": [
    "Dla 3 i 1 najlepsza długość to 1",
    "4 może dołączyć do 3 lub 1, więc długość 2",
    "5 może wydłużyć podciąg 1,2 do długości 3"
  ],
  "task": {
    "title": "Najdłuższy rosnący",
    "input": "5 1 2 3",
    "output": "3",
    "hint": "Zbuduj dp w O(n²) i policz maksymalną długość.",
    "harder": "Poznaj potem wersję O(n log n) z bisect.",
    "instruction": "Dla ciągu [5,1,2,3] znajdź długość najdłuższego ściśle rosnącego podciągu (elementy nie muszą sąsiadować). Użyj DP w O(n²).",
    "challenge": {
      "instruction": "Znajdź długość LIS dla podanej listy, używając algorytmu O(n log n) z bisect_left(). Wypisz samą długość.",
      "input": "[3,1,2,5,4]",
      "output": "3"
    },
    "solution": "a=[5, 1, 2, 3]\ndp=[1]*len(a)\nfor i in range(len(a)):\n    for j in range(i):\n        if a[j]<a[i]:\n            dp[i]=max(dp[i],dp[j]+1)\nprint(max(dp))",
    "starter": "# Najdłuższy rosnący\n",
    "check": {
      "stdout": "3"
    }
  },
  "adv": "",
  "visual": "dp",
  "complexity": "Podstawowe DP: O(n²) czasu, O(n) pamięci",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
