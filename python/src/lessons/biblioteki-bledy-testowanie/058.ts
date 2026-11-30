import type { Lesson } from '../../lesson';

export default {
  "id": "058",
  "cat": 3,
  "title": "csv: czytanie danych tabelarycznych",
  "goal": "Odczytasz kolumny CSV bez samodzielnego rozbijania poprawnie cytowanych pól.",
  "story": "Gdy dane są zapisane w pliku tabelarycznym, każdy wiersz opisuje rekord, a separator (np. średnik) rozdziela kolumny. Moduł csv potrafi poprawnie obsługiwać także pola w cudzysłowach, nawet jeśli zawierają separator. W odróżnieniu od poprzedniej lekcji użyjemy najprostszego wariantu: pliku bez nagłówka.",
  "steps": [
    "Najpierw przygotuj plik punkty.csv z dwoma wierszami: Ala;4 i Ola;6. W przykładzie Python robi to automatycznie.",
    "Otwórz plik do odczytu i utwórz csv.reader z separatorem \";\".",
    "W każdym wierszu odczytaj dwie kolumny: imię i punkty.",
    "Zamień liczbę punktów na int i dodaj do sumy.",
    "Wypisz sumę 4 + 6 = 10."
  ],
  "code": "import csv\nfrom pathlib import Path\n\nPath(\"punkty.csv\").write_text(\"Ala;4\\nOla;6\\n\", encoding=\"utf-8\")\n\nwith open(\"punkty.csv\", encoding=\"utf-8\", newline=\"\") as plik:\n    czytnik = csv.reader(plik, delimiter=\";\")\n    suma = 0\n    for imie, punkty in czytnik:\n        suma += int(punkty)\nprint(suma)",
  "output": "10",
  "explain": [
    "write_text() służy tu wyłącznie do stworzenia pliku z danymi testowymi; w prawdziwym zadaniu plik już może istnieć.",
    "csv.reader odczytuje wiersze bez nagłówka i oddaje kolumny jako napisy.",
    "int(punkty) zmienia tekst \"4\" i \"6\" na liczby, dzięki czemu możemy je dodać."
  ],
  "task": {
    "title": "Zsumuj kolumnę",
    "input": "Plik punkty.csv:\nAla;4\nOla;6",
    "output": "10",
    "hint": "Użyj csv.reader(plik, delimiter=\";\"). W pętli pobieraj imie, punkty z każdego wiersza i dodawaj int(punkty) do zmiennej suma.",
    "harder": "Sprawdź pole zawierające średnik w cudzysłowie.",
    "instruction": "Utwórz plik punkty.csv bez nagłówka, zawierający dokładnie dwa wiersze podane poniżej. Wczytaj go za pomocą csv.reader z separatorem średnikowym, dodaj wartości w drugiej kolumnie i wypisz sumę.",
    "challenge": {
      "instruction": "Zapisz i wczytaj CSV zawierający pole ujęte w cudzysłów, wewnątrz którego znajduje się średnik. Użyj csv.reader(delimiter=\";\") i wypisz odczytaną nazwę.",
      "input": "\"Ala;Nowak\";4",
      "output": "Ala;Nowak"
    },
    "solution": "import csv\nwith open(\"punkty.csv\", encoding=\"utf-8\", newline=\"\") as plik:\n    suma = 0\n    for imie, punkty in csv.reader(plik, delimiter=\";\"):\n        suma += int(punkty)\nprint(suma)",
    "starter": "# Zsumuj kolumnę\n",
    "check": {
      "stdout": "10"
    },
    "files": {
      "punkty.csv": "Ala;4\nOla;6\n"
    }
  },
  "adv": "Pamiętaj, że wartości z pliku CSV są tekstem, dopóki nie zamienisz ich na liczby.",
  "visual": null,
  "complexity": "",
  "library": "csv",
  "level": "PRAKTYKA",
  "deeper": "Jeżeli pierwszy wiersz zawiera nazwy kolumn (np. imie;punkty), można użyć csv.DictReader, aby odczytywać wartości po nazwie. W pliku bez nagłówka wygodniejszy jest csv.reader. Nie mieszaj tych formatów bez sprawdzenia danych.",
  "prereq": "Lekcje 035–038: pliki i prosty plik CSV."
} satisfies Lesson;
