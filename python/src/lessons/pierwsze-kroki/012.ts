import type { Lesson } from '../../lesson';

export default {
  "id": "012",
  "cat": 0,
  "title": "Dane wejściowe: jeden wiersz czy kilka?",
  "goal": "Nauczysz się rozpoznawać format danych w zadaniu i poprawnie używać input().",
  "story": "W zadaniach programistycznych dane są często pokazane pod nagłówkiem „Wejście”. To nie jest tekst, który masz przepisać do print(). To przykładowe informacje, które Twój program musi odczytać. Ważne jest, czy znajdują się w jednym wierszu, czy w kilku. Od tego zależy liczba wywołań input().",
  "steps": [
    "Jedno input() pobiera dokładnie jeden wiersz tekstu.",
    "Jeżeli wiersz zawiera kilka liczb, rozdziel go za pomocą split().",
    "Jeżeli liczby są w osobnych wierszach, możesz wywołać input() kilka razy.",
    "Wypisz tylko wynik wymagany w zadaniu — bez dodatkowych pytań o dane."
  ],
  "code": "# Wejście: pierwszy wiersz to imię, drugi to wiek.\nimie = input()\nwiek = int(input())\nprint(imie, \"ma\", wiek, \"lat\")",
  "output": "Ala ma 15 lat",
  "explain": [
    "Pierwsze input() pobiera napis Ala.",
    "Drugie input() pobiera napis \"15\", a int() zmienia go na liczbę 15.",
    "print() wyświetla wartości oddzielone spacjami. To program otrzymuje dane, nie przechowuje ich na stałe."
  ],
  "task": {
    "title": "Trzy liczby w dwóch wierszach",
    "instruction": "Wczytaj liczbę a z pierwszego wiersza, a w drugim wierszu dwie liczby b i c oddzielone spacją. Wypisz sumę a+b+c.",
    "input": "5\n2 4",
    "output": "11",
    "hint": "Zastosuj int(input()) dla pierwszej liczby oraz map(int, input().split()) dla dwóch kolejnych.",
    "challenge": {
      "instruction": "Wczytaj imię z pierwszego wiersza i dwa całkowite wyniki sprawdzianów z drugiego. Wypisz imię i ich sumę, oddzielone jedną spacją.",
      "input": "Ola\n7 9",
      "output": "Ola 16"
    },
    "solution": "a = int(input())\nb, c = map(int, input().split())\nprint(a + b + c)",
    "starter": "# Trzy liczby w dwóch wierszach\n",
    "check": {
      "stdout": "11"
    },
    "stdin": [
      "5",
      "2 4"
    ]
  },
  "adv": "W oknie uruchamiania programu wpisz dane dokładnie w podanej kolejności. W konkursach testowanie pliku z przykładowym wejściem jest zwykle wygodniejsze niż ręczne wpisywanie wielu wierszy.",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "prereq": "Lekcje 008–010.",
  "sample_input": "Ala\n15"
} satisfies Lesson;
