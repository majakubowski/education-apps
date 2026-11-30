import type { Lesson } from '../../lesson';

export default {
  "id": "059",
  "cat": 3,
  "title": "pathlib.Path: wygodna praca ze ścieżkami",
  "goal": "Bezpieczniej zbudujesz nazwę pliku i sprawdzisz, czy istnieje.",
  "story": "Ścieżka do pliku to adres na dysku. pathlib pozwala składać ją z segmentów za pomocą operatora /, sprawdzać is_file() i czytać tekst read_text(). Przy zadaniach maturalnych możesz nadal używać klasycznego open(); pathlib jest alternatywą, nie obowiązkiem.",
  "steps": [
    "Utwórz obiekt Path z nazwy pliku",
    "Użyj operatora / do dodania podfolderu",
    "is_file sprawdza obecność pliku",
    "read_text i write_text czytają i zapisują cały tekst",
    "Dla wielkich plików wybierz odczyt strumieniowy"
  ],
  "code": "from pathlib import Path\np = Path(\"proba_pykwarc.txt\")\np.write_text(\"ABC\", encoding=\"utf-8\")\nprint(p.read_text(encoding=\"utf-8\"))\nprint(p.suffix)",
  "output": "ABC\n.txt",
  "explain": [
    "write_text tworzy plik z trzema znakami",
    "read_text odczytuje zapisane znaki",
    "suffix zwraca końcówkę nazwy pliku"
  ],
  "task": {
    "title": "Rozszerzenie pliku",
    "input": "zadanie.txt",
    "output": ".txt",
    "hint": "Utwórz Path(\"zadanie.txt\") i wypisz suffix.",
    "harder": "Sprawdź, co zwraca p.exists dla nieistniejącego pliku.",
    "instruction": "Utwórz Path(\"zadanie.txt\") i wyświetl samo rozszerzenie pliku, z kropką na początku, korzystając z .suffix.",
    "challenge": {
      "instruction": "Utwórz obiekt Path(\"brak_pliku_do_testu_123.txt\") i sprawdź metodą exists(), czy plik istnieje; przed uruchomieniem upewnij się, że takiego pliku nie ma.",
      "input": "plik o nazwie brak_pliku_do_testu_123.txt nie istnieje",
      "output": "False"
    },
    "solution": "from pathlib import Path\n\nprint(Path(\"zadanie.txt\").suffix)",
    "starter": "# Rozszerzenie pliku\n",
    "check": {
      "stdout": ".txt"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "pathlib",
  "level": "PRAKTYKA",
  "deeper": "Path(\"folder/plik.txt\") opisuje lokalizację pliku, a nie samą zawartość. Ścieżka względna jest liczona od aktualnego katalogu roboczego programu. Path.exists() sprawdza, czy plik lub katalog istnieje; Path.suffix() zwraca rozszerzenie, np. .txt."
} satisfies Lesson;
