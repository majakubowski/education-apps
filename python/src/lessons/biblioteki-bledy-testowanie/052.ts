import type { Lesson } from '../../lesson';

export default {
  "id": "052",
  "cat": 3,
  "title": "sys: szybkie wejście i wyjście",
  "goal": "Wczytasz wiele danych bez zbędnego narzutu.",
  "story": "W konkursach dane mogą zawierać setki tysięcy liczb. input() jest wygodne i zwykle wystarcza, ale sys.stdin.buffer pozwala szybko pobrać surowe bajty. Teksty możesz wczytywać przez sys.stdin.readline(); do wypisywania używać sys.stdout.write(). Wybieraj prostsze rozwiązanie, dopóki rozmiar danych nie wymaga innego.",
  "steps": [
    "Użyj sys.stdin.readline() do jednej linii",
    "Usuń znak końca wiersza strip, jeśli jest zbędny",
    "Przy ogromnych danych rozważ sys.stdin.buffer.read().split()",
    "Wynik ma być dokładnie zgodny z formatem zadania"
  ],
  "code": "import sys\n\nwiersz = sys.stdin.readline()\na, b = map(int, wiersz.split())\nprint(a + b)",
  "output": "17",
  "explain": [
    "sys.stdin.readline() odczytuje jeden wiersz ze standardowego wejścia, podobnie jak input().",
    "split() dzieli wiersz po spacjach, a map(int, ...) przekształca oba fragmenty w liczby.",
    "Wynik to 12 + 5, czyli 17. Podczas uruchamiania wpisz dane przedstawione nad kodem."
  ],
  "task": {
    "title": "Suma wielu liczb",
    "input": "3\n4 5 6",
    "output": "15",
    "hint": "Zacznij od input dla n i listy, a potem wypróbuj sys.stdin.readline.",
    "harder": "Dla 100000 wartości przetestuj odczyt buffer.read.",
    "instruction": "Wczytaj liczbę n z pierwszego wiersza, a następnie n liczb w kolejnym wierszu. Oblicz sumę i wypisz ją. Spróbuj obu wariantów odczytu: input() i sys.stdin.readline().",
    "challenge": {
      "instruction": "Wygeneruj 1000 liczb całkowitych od 1 do 10 w jednym wierszu. Wczytaj je przez sys.stdin.buffer.read() i wypisz liczbę odczytanych wartości. (Uruchom program z przekierowanym standardowym wejściem).",
      "input": "1000 liczb w pliku wejściowym, rozdzielonych spacjami",
      "output": "1000"
    },
    "solution": "import sys\n\nn = int(sys.stdin.readline())\nliczby = list(map(int, sys.stdin.readline().split()))\nassert len(liczby) == n\nprint(sum(liczby))",
    "starter": "# Suma wielu liczb\n",
    "check": {
      "stdout": "15"
    },
    "stdin": [
      "3",
      "4 5 6"
    ]
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "sys",
  "level": "PRAKTYKA",
  "sample_input": "12 5",
  "deeper": "W przykładach konkursowych sys.stdin jest źródłem wejścia, a nie plikiem o nazwie stdin. Aby przetestować ten przykład, wpisz „12 5” i naciśnij Enter. Wcześniejsza wersja ze StringIO symulowała wejście; tutaj pokazujemy prawdziwe odczytanie danych.",
  "prereq": "Lekcje 008–010a: input(), split() i map()."
} satisfies Lesson;
