import type { Lesson } from '../../lesson';

export default {
  "id": "119",
  "cat": 6,
  "title": "Programowanie dynamiczne (DP): plecak 0/1 — co wybrać do ograniczonego plecaka?",
  "goal": "Znajdziesz najlepszy zestaw przedmiotów przy ograniczonej wadze.",
  "story": "Masz plecak o pojemności 5 i trzy przedmioty o różnych wagach i wartościach. Nie możesz wziąć połowy przedmiotu ani wziąć tego samego drugi raz. Do rozwiązania wykorzystujemy programowanie dynamiczne (DP, od Dynamic Programming): w tablicy dp[w] trzymamy największą osiągalną wartość przy pojemności w. Dla każdego nowego przedmiotu aktualizujemy wagi od końca, aby nie użyć go wielokrotnie.",
  "steps": [
    "Przygotuj dp dla pojemności 0..W",
    "Dla każdego przedmiotu poznaj wagę i wartość",
    "Przeglądaj pojemności od W w dół",
    "Zdecyduj, czy bardziej opłaca się wziąć przedmiot",
    "Wypisz dp[W]"
  ],
  "code": "W=5\nrzeczy=[(2,3),(3,4),(4,5)]\ndp=[0]*(W+1)\nfor w,v in rzeczy:\n    for pojemnosc in range(W,w-1,-1):\n        dp[pojemnosc]=max(dp[pojemnosc],dp[pojemnosc-w]+v)\nprint(dp[W])",
  "output": "7",
  "explain": [
    "Przedmiot o wadze 2 wart jest 3",
    "Przedmiot o wadze 3 wart jest 4",
    "Oba mieszczą się w pojemności 5 i dają 7, więcej niż pojedyncza rzecz o wartości 5"
  ],
  "task": {
    "title": "Prosty plecak",
    "input": "W=3; rzeczy (1,2),(2,5)",
    "output": "7",
    "hint": "Wypełnij dp od największej pojemności.",
    "harder": "Wyjaśnij, dlaczego pętla idąca w górę pozwoliłaby brać przedmiot kilka razy.",
    "instruction": "Dysponujesz plecakiem o pojemności 3. Możesz wybrać każdy z dwóch przedmiotów najwyżej raz: (waga 1, wartość 2) i (waga 2, wartość 5). Znajdź maksymalną łączną wartość.",
    "challenge": {
      "instruction": "Rozważ jeden przedmiot o wadze 2 i wartości 5 oraz pojemność 4. Porównaj wynik algorytmu 0/1 (przedmiot najwyżej raz) i wariantu pozwalającego używać go dowolnie wiele razy. Wypisz obie wartości.",
      "input": "pojemność=4, jeden typ przedmiotu (waga=2, wartość=5)",
      "output": "0/1: 5\nBez ograniczenia: 10"
    },
    "solution": "W=3\nrzeczy=[(1, 2), (2, 5)]\ndp=[0]*(W+1)\nfor w,v in rzeczy:\n    for pojemnosc in range(W,w-1,-1):\n        dp[pojemnosc]=max(dp[pojemnosc],dp[pojemnosc-w]+v)\nprint(dp[W])",
    "starter": "# Prosty plecak\n",
    "check": {
      "stdout": "7"
    }
  },
  "adv": "",
  "visual": "dp",
  "complexity": "O(nW) czasu, O(W) pamięci",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
