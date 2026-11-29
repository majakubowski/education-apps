import type { Lesson } from '../../lesson';

export default {
  "id": "042",
  "cat": 2,
  "title": "Pliki: open(), with i czytanie tekstu",
  "goal": "Odczytasz dane z pliku bez ryzyka zapomnienia o jego zamknięciu.",
  "story": "Na maturze dane mogą znajdować się w pliku tekstowym. Otwierasz go podobnie jak książkę: odczytujesz wiersze po kolei. with automatycznie zamyka plik po zakończeniu pracy.",
  "steps": [
    "Otwórz plik w trybie r",
    "Ustaw poprawne kodowanie utf-8",
    "Użyj read albo pętli for linia in plik",
    "Usuń znak końca wiersza metodą strip"
  ],
  "code": "from pathlib import Path\np = Path(\"liczby.txt\")\np.write_text(\"12\\n8\\n\", encoding=\"utf-8\")\nwith p.open(encoding=\"utf-8\") as f:\n    print(f.readline().strip())",
  "output": "12",
  "explain": [
    "write_text tworzy przykładowy plik (w realnym zadaniu otrzymasz go od organizatora)",
    "open bez trybu otwiera do odczytu",
    "readline pobiera pierwszy wiersz, strip usuwa koniec linii"
  ],
  "task": {
    "title": "Utwórz plik z liniami Ala i Ola, wypisz pierwszą",
    "input": "Ala\nOla",
    "output": "Ala",
    "hint": "Usuń znak końca wiersza metodą strip",
    "harder": "Gdy plik jest pusty, readline() zwróci pusty napis",
    "instruction": "Utwórz plik osoby.txt zawierający dwa wiersze: Ala i Ola. Otwórz go za pomocą with i wypisz tylko pierwszy wiersz bez znaku końca linii.",
    "challenge": {
      "instruction": "Utwórz pusty plik pusty.txt i odczytaj z niego jeden wiersz przy użyciu readline(). Wypisz długość odczytanego tekstu.",
      "input": "pusty plik pusty.txt",
      "output": "0"
    },
    "solution": "with open(\"osoby.txt\", \"w\", encoding=\"utf-8\") as plik:\n    plik.write(\"Ala\\nOla\\n\")\nwith open(\"osoby.txt\", encoding=\"utf-8\") as plik:\n    print(plik.readline().strip())",
    "starter": "# Utwórz plik z liniami Ala i Ola, wypisz pierwszą\n",
    "check": {
      "stdout": "Ala",
      "files": {
        "osoby.txt": "Ala\nOla\n"
      }
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "pathlib",
  "level": "START",
  "deeper": "W zadaniu, w którym plik już istnieje, nie zapisuj go ponownie przez write_text() — ta linia służy tutaj jedynie do przygotowania danych testowych. Umieść plik w tym samym katalogu co uruchamiany program, albo podaj pełną ścieżkę. Przy próbie odczytu nieistniejącego pliku pojawi się FileNotFoundError."
} satisfies Lesson;
