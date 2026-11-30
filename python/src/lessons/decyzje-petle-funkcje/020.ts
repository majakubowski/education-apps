import type { Lesson } from '../../lesson';

export default {
  "id": "020",
  "cat": 1,
  "title": "Sumowanie i zliczanie w pętli",
  "goal": "Wykorzystasz zmienną jako licznik lub sumę narastającą.",
  "story": "Kasjer skanuje produkty kolejno i dopisuje ich ceny do sumy. Nie potrzebuje znać wszystkich cen przed rozpoczęciem. W algorytmie działa tak samo zmienna akumulator.",
  "steps": [
    "Ustaw suma = 0 przed pętlą.",
    "Użyj for x in range(1, 4), aby kolejno otrzymać wartości 1, 2 i 3.",
    "Po każdej liczbie wykonaj suma += x — to krótsza wersja suma = suma + x.",
    "Wypisz sumę po każdym obiegu, aby zobaczyć jej zmianę.",
    "Po pętli wypisz wynik końcowy."
  ],
  "code": "suma = 0\nfor x in range(1, 4):\n    suma += x\n    print(\"Po dodaniu\", x, \"suma =\", suma)\nprint(\"Wynik:\", suma)",
  "output": "Po dodaniu 1 suma = 1\nPo dodaniu 2 suma = 3\nPo dodaniu 3 suma = 6\nWynik: 6",
  "explain": [
    "Zaczynamy od suma = 0, bo jeszcze niczego nie dodaliśmy.",
    "Pętla przechodzi przez wartości 1, 2 i 3. Przy każdej dodajemy bieżącą liczbę do sumy.",
    "Po zakończeniu pętli suma wynosi 6. Za pomocą tego samego sposobu można zliczać spełnione warunki, dodając 1 zamiast x."
  ],
  "task": {
    "title": "Suma kolejnych liczb",
    "input": "4",
    "output": "10",
    "hint": "Oblicz sumę 1+2+...+n bez wzoru, za pomocą for.",
    "harder": "Zlicz, ile spośród n podanych liczb jest dodatnich.",
    "instruction": "Wczytaj n i oblicz sumę wszystkich liczb od 1 do n włącznie, korzystając z pętli for, a nie z gotowego wzoru.",
    "challenge": {
      "instruction": "Najpierw wczytaj liczbę n, następnie n liczb całkowitych. Policz, ile spośród nich jest większych od zera.",
      "input": "n=5; liczby: -2 0 3 7 -1",
      "output": "2"
    },
    "solution": "n = int(input())\nsuma = 0\nfor x in range(1, n + 1):\n    suma += x\nprint(suma)",
    "starter": "# Suma kolejnych liczb\n",
    "check": {
      "stdout": "10"
    },
    "stdin": [
      "4"
    ]
  },
  "adv": "",
  "visual": "accumulator",
  "complexity": "",
  "library": "",
  "level": "START",
  "trace": [
    [
      "Na początku",
      "suma = 0"
    ],
    [
      "Po dodaniu 1",
      "suma = 1"
    ],
    [
      "Po dodaniu 2",
      "suma = 3"
    ],
    [
      "Po dodaniu 3",
      "suma = 6"
    ]
  ],
  "deeper": "Gdy w późniejszej lekcji poznasz listy, dokładnie ten sam schemat zadziała także dla elementów listy. Na razie wystarczy range() i podstawowa pętla.",
  "prereq": "Lekcja 016: for i range()."
} satisfies Lesson;
