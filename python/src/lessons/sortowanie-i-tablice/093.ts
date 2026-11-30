import type { Lesson } from '../../lesson';

export default {
  "id": "093",
  "cat": 5,
  "title": "Merge Sort: dzielenie i scalanie całej listy",
  "goal": "Ułożysz duży zbiór za pomocą rekurencyjnego dzielenia na połówki.",
  "story": "Posortowanie tysiąca kartek naraz jest trudne, ale posortowanie pojedynczej kartki jest trywialne. Merge Sort dzieli listę na dwie połowy, sortuje każdą osobno i scala już uporządkowane połówki. Głębokość dzielenia rośnie logarytmicznie, a na każdym poziomie scalamy łącznie n elementów.",
  "steps": [
    "Jeśli lista ma zero lub jeden element, zwróć ją bez zmian",
    "Podziel listę na lewą i prawą część",
    "Rekurencyjnie posortuj obie części",
    "Scal je metodą z poprzedniej lekcji",
    "Zwróć nową posortowaną listę"
  ],
  "code": "def sortuj(a):\n    if len(a) < 2:\n        return a\n    m = len(a) // 2\n    l, p = (sortuj(a[:m]), sortuj(a[m:]))\n    i = j = 0\n    wynik = []\n    while i < len(l) and j < len(p):\n        if l[i] <= p[j]:\n            wynik.append(l[i])\n            i += 1\n        else:\n            wynik.append(p[j])\n            j += 1\n    return wynik + l[i:] + p[j:]\nprint(sortuj([5, 1, 4, 2, 3]))",
  "output": "[1, 2, 3, 4, 5]",
  "explain": [
    "Dzielimy pięć liczb na dwie i trzy",
    "Dalej dzielimy, aż zostaną pojedyncze elementy",
    "Scalając uporządkowane fragmenty, odtwarzamy posortowaną całość"
  ],
  "task": {
    "title": "Merge Sort",
    "input": "8 3 5 1",
    "output": "1 3 5 8",
    "hint": "Wykorzystaj pomocniczą funkcję scalającą z poprzedniej lekcji.",
    "harder": "Porównaj liczbę porównań z bubble sort.",
    "instruction": "Posortuj rosnąco listę [8,3,5,1] algorytmem Merge Sort: podziel listę na połowy, rekurencyjnie posortuj części i połącz je procedurą z poprzedniej lekcji.",
    "challenge": {
      "instruction": "Posortuj listę [4,3,2,1] za pomocą bubble sort i Merge Sort. Wypisz wynik obu metod w osobnych wierszach. Następnie wypisz teoretyczne złożoności czasu obu algorytmów dla ogólnej liczby n elementów.",
      "input": "[4,3,2,1]",
      "output": "1 2 3 4\n1 2 3 4\nBubble: O(n²)\nMerge: O(n log n)"
    },
    "solution": "def sortuj(a):\n    if len(a) < 2:\n        return a\n    m = len(a) // 2\n    l, p = (sortuj(a[:m]), sortuj(a[m:]))\n    i = j = 0\n    wynik = []\n    while i < len(l) and j < len(p):\n        if l[i] <= p[j]:\n            wynik.append(l[i])\n            i += 1\n        else:\n            wynik.append(p[j])\n            j += 1\n    return wynik + l[i:] + p[j:]\nprint(*sortuj([8, 3, 5, 1]))",
    "starter": "# Merge Sort\n",
    "check": {
      "stdout": "1 3 5 8"
    }
  },
  "adv": "",
  "visual": "merge",
  "complexity": "O(n log n) czasu, O(n) pamięci",
  "library": "",
  "level": "PRAKTYKA",
  "prereq": "Lekcja 022a: rekurencja; lekcja 076: scalanie posortowanych list.",
  "deeper": "Merge Sort zawsze dzieli listę mniej więcej na połowy. Gdy fragment ma jeden element, jest już posortowany, więc zaczynamy łączyć fragmenty w większe. Liczba poziomów podziału rośnie jak logarytm n, a na każdym poziomie scalenie wymaga łącznie pracy proporcjonalnej do n. Stąd O(n log n)."
} satisfies Lesson;
