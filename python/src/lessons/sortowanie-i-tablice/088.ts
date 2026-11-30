import type { Lesson } from '../../lesson';

export default {
  "id": "088",
  "cat": 5,
  "title": "Sortowanie bąbelkowe: sąsiedzi zamieniają się miejscami",
  "goal": "Zobaczysz, jak powstaje uporządkowana lista przez lokalne porównania.",
  "story": "Wyobraź sobie dzieci stojące w szeregu według wzrostu. Porównujemy dwoje sąsiadów: jeżeli wyższe stoi przed niższym, zamieniamy ich miejscami. Potem przechodzimy do kolejnej pary. Po jednym przejściu największa wartość znajdzie się na końcu. Powtarzamy przejścia, aż wszystkie liczby będą w kolejności rosnącej.",
  "steps": [
    "Porównaj elementy na indeksach 0 i 1",
    "Gdy lewy jest większy, zamień je",
    "Przesuwaj się po kolejnych parach",
    "Po pierwszej rundzie największa wartość jest na końcu",
    "Powtarzaj dla coraz krótszego prefiksu"
  ],
  "code": "a = [5, 2, 4, 1]\nfor koniec in range(len(a)-1, 0, -1):\n    for j in range(koniec):\n        if a[j] > a[j+1]:\n            a[j], a[j+1] = a[j+1], a[j]\nprint(a)",
  "output": "[1, 2, 4, 5]",
  "explain": [
    "Na początku 5 i 2 zamieniają się; potem 5 i 4",
    "Po pierwszym przejściu lista wygląda [2,4,1,5]",
    "W kolejnych rundach liczba 1 wędruje na początek"
  ],
  "task": {
    "title": "Posortuj cztery liczby",
    "input": "4 1 3 2",
    "output": "1 2 3 4",
    "hint": "Zaimplementuj dwie pętle i porównuj sąsiadów.",
    "harder": "Dodaj flagę, która kończy algorytm, gdy w rundzie nie było żadnej zamiany.",
    "instruction": "Posortuj rosnąco listę [4,1,3,2] za pomocą sortowania bąbelkowego: porównuj sąsiednie wartości i zamieniaj je, gdy są w złej kolejności. Wypisz posortowane liczby oddzielone spacjami.",
    "challenge": {
      "instruction": "Dodaj do sortowania bąbelkowego flagę informującą, czy w danym przebiegu nastąpiła zamiana. Policz przebiegi pełnej pętli zewnętrznej, gdy zakończysz po pierwszym przebiegu bez zamian.",
      "input": "lista początkowo posortowana: [1,2,3,4]",
      "output": "1"
    },
    "solution": "a = [4, 1, 3, 2]\nfor koniec in range(len(a)-1, 0, -1):\n    for j in range(koniec):\n        if a[j] > a[j+1]:\n            a[j], a[j+1] = a[j+1], a[j]\nprint(*a)",
    "starter": "# Posortuj cztery liczby\n",
    "check": {
      "stdout": "1 2 3 4"
    }
  },
  "adv": "",
  "visual": "bubble",
  "complexity": "O(n²) czasu, O(1) pamięci",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "Sortowanie bąbelkowe porównuje sąsiadujące wartości. Po każdym pełnym przebiegu największy z jeszcze nieuporządkowanych elementów trafia na swoje miejsce. Algorytm jest łatwy do zrozumienia, ale dla długich list zazwyczaj wolniejszy niż wbudowane sorted()."
} satisfies Lesson;
