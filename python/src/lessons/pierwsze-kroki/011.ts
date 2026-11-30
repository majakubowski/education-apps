import type { Lesson } from '../../lesson';

export default {
  "id": "011",
  "cat": 0,
  "title": "Wiele danych w jednym wierszu: split(), map()",
  "goal": "Wczytasz kilka liczb rozdzielonych spacjami — dokładnie tak jak w konkursach.",
  "story": "W zadaniu mogą być podane trzy długości boków w jednym wierszu: „3 4 5”. input() da jeden napis, więc trzeba go rozdzielić na kawałki, a każdy kawałek zamienić w liczbę.",
  "steps": [
    "Przeczytaj jeden wiersz tekstu, na przykład \"3 4 5\".",
    "Metoda split() rozdziela ten napis na trzy fragmenty: \"3\", \"4\" i \"5\".",
    "map(int, ...) pozwala zamienić wszystkie fragmenty na liczby całkowite.",
    "Zapis a, b, c = ... przypisuje kolejno trzy liczby do trzech zmiennych. W takim zapisie muszą być dokładnie trzy liczby."
  ],
  "code": "dane = \"3 4 5\"\nfragmenty = dane.split()\nliczby = list(map(int, fragmenty))\na, b, c = liczby\nprint(a + b + c)",
  "output": "12",
  "explain": [
    "dane jest jednym napisem, a split() tworzy z niego trzy części.",
    "list(map(int, fragmenty)) zamienia je na liczby i umieszcza w liście. Listy omówimy szczegółowo w lekcji 023.",
    "a, b, c = liczby przypisuje wartości 3, 4 i 5 do osobnych zmiennych."
  ],
  "task": {
    "title": "Suma trzech wartości",
    "input": "7 8 9",
    "output": "24",
    "hint": "Wczytaj trzy liczby w jednym wierszu i zsumuj je.",
    "harder": "Wczytaj dowolną liczbę elementów i oblicz ich sumę przez sum(map(int, input().split())).",
    "instruction": "Wczytaj trzy liczby całkowite oddzielone spacjami w jednym wierszu. Oblicz i wypisz ich sumę.",
    "challenge": {
      "instruction": "Wczytaj jeden wiersz zawierający dowolną liczbę liczb całkowitych oddzielonych spacjami. Oblicz sumę wszystkich wartości.",
      "input": "5 -2 10 1",
      "output": "14"
    },
    "solution": "a, b, c = map(int, input().split())\nprint(a + b + c)",
    "starter": "# Suma trzech wartości\n",
    "check": {
      "stdout": "24"
    },
    "stdin": [
      "7 8 9"
    ]
  },
  "adv": "",
  "visual": "pipeline",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Jeżeli dane w zadaniu są wpisywane przez użytkownika, zamiast dane = \"3 4 5\" użyj dane = input(). Reszta programu może pozostać taka sama.",
  "prereq": "Lekcje 008 i 009: input() i zamiana tekstu na liczbę."
} satisfies Lesson;
