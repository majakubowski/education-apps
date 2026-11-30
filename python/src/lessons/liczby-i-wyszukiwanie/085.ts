import type { Lesson } from '../../lesson';

export default {
  "id": "085",
  "title": "Metoda połowienia przedziału — znajdowanie miejsca zerowego",
  "goal": "Znajdziesz przybliżone rozwiązanie równania, zawężając przedział.",
  "story": "Szukamy liczby x, dla której f(x)=0. Jeśli ciągła funkcja ma różne znaki na końcach przedziału, gdzieś pomiędzy musi przeciąć oś. Sprawdzamy środek: w zależności od znaku zostawiamy lewą lub prawą połowę. Powtarzamy, aż przedział będzie dostatecznie wąski.",
  "steps": [
    "Wybierz przedział [a,b], gdzie f(a) i f(b) mają przeciwne znaki",
    "Policz środek c=(a+b)/2",
    "Zostaw połowę, w której nadal następuje zmiana znaku",
    "Zatrzymaj się po osiągnięciu wymaganej dokładności"
  ],
  "code": "def f(x):\n    return x*x - 2\na, b = 1.0, 2.0\nfor _ in range(30):\n    c = (a+b)/2\n    if f(a)*f(c) <= 0:\n        b = c\n    else:\n        a = c\nprint(round((a+b)/2, 3))",
  "output": "1.414",
  "explain": [
    "f(1)=-1, f(2)=2 — zmiana znaku gwarantuje pierwiastek w środku",
    "W każdym kroku skracamy przedział o połowę",
    "Wynik to przybliżenie √2, a nie dokładna wartość"
  ],
  "visual": "",
  "library": "",
  "complexity": "O(k) kroków dla k połowień, błąd przedziału maleje jak 2⁻ᵏ",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Pierwiastek z 3",
    "instruction": "Zmodyfikuj funkcję na f(x)=x*x-3, zastosuj połowienie w [1,2] i wypisz wynik zaokrąglony do 3 miejsc.",
    "input": "f(x)=x²−3, [1,2]",
    "output": "1.732",
    "hint": "Na każdym kroku policz środek przedziału i sprawdź znak funkcji po obu stronach. Zostaw tę połowę, która nadal zawiera rozwiązanie.",
    "harder": "Znajdź przybliżone miejsce zerowe f(x)=x−5 w [0,10] i wypisz je do jednego miejsca po przecinku.",
    "challenge": {
      "instruction": "Znajdź przybliżone miejsce zerowe f(x)=x−5 w [0,10] i wypisz je do jednego miejsca po przecinku.",
      "input": "f(x)=x−5, [0,10]",
      "output": "5.0"
    },
    "solution": "def f(x):\n    return x*x - 3\na, b = 1.0, 2.0\nfor _ in range(30):\n    c = (a+b)/2\n    if f(a)*f(c) <= 0:\n        b = c\n    else:\n        a = c\nprint(round((a+b)/2, 3))",
    "starter": "# Pierwiastek z 3\n",
    "check": {
      "stdout": "1.732"
    }
  },
  "cat": 4,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
