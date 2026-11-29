import type { Lesson } from '../../lesson';

export default {
  "id": "115",
  "cat": 6,
  "title": "Programowanie dynamiczne (DP): co to znaczy zapamiętywać podproblemy?",
  "goal": "Zrozumiesz programowanie dynamiczne na prostym przykładzie.",
  "story": "Załóżmy, że liczba sposobów wejścia na schodek n zależy od dwóch poprzednich: możesz wejść o jeden lub dwa schodki. Obliczając rekurencyjnie wynik, wiele razy pytasz o te same mniejsze schodki. Programowanie dynamiczne (DP, od angielskiego Dynamic Programming) zapisuje raz uzyskany wynik i wykorzystuje go ponownie. W praktyce jest to tabela odpowiedzi na małe pytania.",
  "steps": [
    "Wybierz stan: dp[i] to liczba sposobów dojścia na i-ty schodek",
    "Ustal najprostsze przypadki dp[0]=1 i dp[1]=1",
    "Dla i>=2 użyj dp[i]=dp[i-1]+dp[i-2]",
    "Obliczaj od mniejszych do większych",
    "Odczytaj dp[n]"
  ],
  "code": "n=5\ndp=[0]*(n+1)\ndp[0]=1\nfor i in range(1,n+1):\n    dp[i]=dp[i-1]+(dp[i-2] if i>=2 else 0)\nprint(dp[n])",
  "output": "8",
  "explain": [
    "Do pierwszego schodka jest jeden sposób",
    "Do drugiego dwa: 1+1 albo 2",
    "Do trzeciego trzy i dalej korzystamy z dwóch poprzednich",
    "Do piątego mamy osiem sposobów"
  ],
  "task": {
    "title": "Wejście na schody",
    "input": "n=4",
    "output": "5",
    "hint": "Zapisz tablicę dp długości n+1.",
    "harder": "Policz sposoby, gdy wolno skakać o 1,2 lub 3 schodki.",
    "instruction": "Możesz wejść na schodek wykonując krok o 1 lub 2 stopnie. Policz liczbę różnych sekwencji kroków prowadzących dokładnie na schodek n=4. Użyj tablicy dp.",
    "challenge": {
      "instruction": "Do n-tego schodka można dochodzić skokami o 1, 2 lub 3 schodki. Policz liczbę różnych sekwencji skoków dla n=4.",
      "input": "n=4, dozwolone skoki 1,2,3",
      "output": "7"
    },
    "solution": "n=4\ndp=[0]*(n+1)\ndp[0]=1\nfor i in range(1,n+1):\n    dp[i]=dp[i-1]+(dp[i-2] if i>=2 else 0)\nprint(dp[n])",
    "starter": "# Wejście na schody\n",
    "check": {
      "stdout": "5"
    }
  },
  "adv": "",
  "visual": "dp",
  "complexity": "O(n) czasu i pamięci",
  "library": "",
  "level": "ALGORITHMY",
  "deeper": "Programowanie dynamiczne (DP, ang. dynamic programming) sprawdza się, gdy ten sam mniejszy problem powraca wiele razy. Zamiast rozwiązywać go ponownie, zapamiętujemy wynik w tabeli lub pamięci podręcznej. Zanim napiszesz kod, opisz słowami, co oznacza jeden stan dp[i]."
} satisfies Lesson;
