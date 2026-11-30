import type { Lesson } from '../../lesson';

export default {
  "id": "013",
  "cat": 0,
  "title": "Wyświetlanie wyników, formatowanie i f-string",
  "goal": "Pokażesz wyniki dokładnie w wymaganym formacie.",
  "story": "Na maturze i w konkursie program może poprawnie policzyć liczbę, ale wypisać zły tekst. Dlatego format odpowiedzi ma znaczenie: często wymagany jest sam wynik, bez dodatkowych komunikatów.",
  "steps": [
    "Używaj print(a, b) do wypisywania wartości ze spacjami.",
    "Używaj f\"...{x}...\" do umieszczania wartości w tekście.",
    "Parametr sep zmienia separator, a end zmienia zakończenie linii.",
    "Przy zadaniach sprawdzanych automatycznie wypisuj dokładnie to, o co proszono."
  ],
  "code": "a = 5\nb = 8\nprint(f\"Suma: {a+b}\")\nprint(a, b, sep=\";\")",
  "output": "Suma: 13\n5;8",
  "explain": [
    "W f-stringu wyrażenie {a+b} zostaje obliczone.",
    "sep=\";\" wstawia średnik zamiast domyślnej spacji.",
    "print zwykle kończy linię znakiem nowego wiersza."
  ],
  "task": {
    "title": "Format wyniku",
    "input": "4 6",
    "output": "4 + 6 = 10",
    "hint": "Wczytaj dwie liczby i wypisz dokładnie wskazany format.",
    "harder": "Wypisz wynik dzielenia zaokrąglony do 2 miejsc po przecinku używając :.2f.",
    "instruction": "Wczytaj dwie liczby całkowite z jednego wiersza. Wypisz działanie dodawania i wynik dokładnie we wskazanym formacie.",
    "challenge": {
      "instruction": "Wczytaj dwie liczby, podziel pierwszą przez drugą i wyświetl wynik z dokładnością do dwóch miejsc po przecinku za pomocą f-stringa.",
      "input": "7 2",
      "output": "3.50"
    },
    "solution": "a, b = map(int, input().split())\nprint(f\"{a} + {b} = {a + b}\")",
    "starter": "# Format wyniku\n",
    "check": {
      "stdout": "4 + 6 = 10"
    },
    "stdin": [
      "4 6"
    ]
  },
  "adv": "Nie dodawaj w zadaniach konkursowych napisów „Podaj liczbę:”, jeśli nie wymaga tego polecenie.",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "f-string pozwala umieszczać wynik obliczenia wewnątrz tekstu. W zapisie f\"Wynik: {x}\" Python zastępuje {x} aktualną wartością zmiennej. Jeśli chcesz zawsze widzieć dwa miejsca po kropce, możesz napisać f\"{x:.2f}\" (na przykład 3.5 stanie się tekstem 3.50)."
} satisfies Lesson;
