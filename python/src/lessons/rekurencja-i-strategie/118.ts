import type { Lesson } from '../../lesson';

export default {
  "id": "118",
  "title": "Programowanie dynamiczne (DP): minimalna liczba monet",
  "goal": "Znajdziesz najmniejszą liczbę monet potrzebnych do złożenia dokładnej kwoty.",
  "story": "Gdy masz nominały 1, 3 i 4, zachłanne wybranie największej monety dla kwoty 6 daje 4+1+1, czyli trzy monety. Tymczasem lepiej wybrać 3+3 — tylko dwie. Programowanie dynamiczne (DP, od Dynamic Programming) bada najlepszą odpowiedź dla każdej mniejszej kwoty i korzysta z tych wyników.",
  "steps": [
    "Ustaw dp[0]=0, bo do kwoty zero nie potrzeba monet",
    "Dla kolejnych kwot sprawdź każdy dostępny nominał",
    "Jeśli nominał mieści się w kwocie, rozważ 1 + dp[kwota−nominał]",
    "Zapisz najmniejszą liczbę monet spośród możliwości"
  ],
  "code": "monety = [1, 3, 4]\nn = 6\ndp = [0] + [10**9]*n\nfor kwota in range(1, n+1):\n    for moneta in monety:\n        if moneta <= kwota:\n            dp[kwota] = min(dp[kwota], dp[kwota-moneta]+1)\nprint(dp[n])",
  "output": "2",
  "explain": [
    "Dla kwoty 3 wystarczy jedna moneta 3",
    "Dla 6 można wziąć 3 i najlepsze rozwiązanie dla pozostałych 3",
    "Wynik jest lepszy niż wybór zachłanny 4,1,1"
  ],
  "visual": "dp",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Minimalna liczba monet",
    "instruction": "Dla nominałów [1,3,4] policz minimalną liczbę monet potrzebnych do uzyskania kwoty 8.",
    "input": "monety 1 3 4; kwota 8",
    "output": "2",
    "hint": "Zbuduj dp dla kwot od 0 do szukanej. dp[0]=0, a dla kolejnej kwoty wybierz najlepszy wynik po użyciu jednej z monet.",
    "harder": "Dla tych samych monet oblicz minimalną liczbę monet dla kwoty 5.",
    "challenge": {
      "instruction": "Dla tych samych monet oblicz minimalną liczbę monet dla kwoty 5.",
      "input": "monety 1 3 4; kwota 5",
      "output": "2"
    },
    "solution": "monety = [1, 3, 4]\nn = 8\ndp = [0] + [10**9]*n\nfor kwota in range(1, n+1):\n    for moneta in monety:\n        if moneta <= kwota:\n            dp[kwota] = min(dp[kwota], dp[kwota-moneta]+1)\nprint(dp[n])",
    "starter": "# Minimalna liczba monet\n",
    "check": {
      "stdout": "2"
    }
  },
  "cat": 6,
  "level": "ALGORITHMY",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
