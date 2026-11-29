import type { Lesson } from '../../lesson';

export default {
  "id": "114",
  "cat": 6,
  "title": "Zachłanny wybór przedziałów: najwcześniejszy koniec",
  "goal": "Wybierzesz maksymalnie dużo niekolidujących wydarzeń.",
  "story": "Chcesz wziąć udział w jak największej liczbie spotkań, ale nie możesz być w dwóch miejscach jednocześnie. Wybieranie najkrótszego spotkania lub najwcześniejszego początku może być błędne. Działa natomiast wybieranie spotkań według najwcześniejszego czasu końca: pozostawiasz wtedy jak najwięcej miejsca na następne.",
  "steps": [
    "Posortuj przedziały według końca",
    "Przyjmij początkowo bardzo wczesny koniec poprzedniego",
    "Wybierz kolejny przedział, jeżeli zaczyna się nie wcześniej niż poprzedni koniec",
    "Zaktualizuj zapamiętany koniec",
    "Policz wybrane przedziały"
  ],
  "code": "przedzialy = [(1, 3), (2, 5), (3, 4), (4, 7)]\nprzedzialy.sort(key=lambda p: p[1])\nkoniec = -1\nwynik = 0\nfor s, e in przedzialy:\n    if s >= koniec:\n        wynik += 1\n        koniec = e\nprint(wynik)",
  "output": "3",
  "explain": [
    "Pierwszy wybór to (1,3), który kończy się o 3",
    "Przedział (2,5) koliduje, więc go odrzucamy",
    "Wybieramy (3,4), następnie (4,7)",
    "Wynik to trzy spotkania"
  ],
  "task": {
    "title": "Maksimum spotkań",
    "input": "(1,2) (2,3) (1,4)",
    "output": "2",
    "hint": "Posortuj po prawym końcu i wybieraj niekolidujące przedziały.",
    "harder": "Uzasadnij, dlaczego wcześniejszy koniec pozostawia więcej możliwości.",
    "instruction": "Dane są trzy spotkania o przedziałach [1,2), [2,3), [1,4). Wybierz największą liczbę niekolidujących spotkań, sortując je po końcu. Wypisz liczbę wybranych.",
    "challenge": {
      "instruction": "Dla podanych przedziałów wybierz zachłannie maksymalną liczbę spotkań. Wypisz wybrane przedziały w kolejności zakończenia.",
      "input": "[1,3), [2,4), [3,5), [5,6)",
      "output": "1-3\n3-5\n5-6"
    },
    "solution": "przedzialy = [(1, 2), (2, 3), (1, 4)]\nprzedzialy.sort(key=lambda p: p[1])\nkoniec = -1\nwynik = 0\nfor s, e in przedzialy:\n    if s >= koniec:\n        wynik += 1\n        koniec = e\nprint(wynik)",
    "starter": "# Maksimum spotkań\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "O(n log n) za sortowanie",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
