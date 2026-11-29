import type { Lesson } from '../../lesson';

export default {
  "id": "045",
  "cat": 2,
  "title": "Zapis do pliku: write() i tryby w / a",
  "goal": "Utworzysz plik z odpowiedziami dla zadania maturalnego.",
  "story": "Matura może wymagać zapisania wyników obliczeń do wskazanego pliku. Tryb w zachowuje się jak nowa kartka — poprzednia treść zostaje zastąpiona. Tryb a dopisuje na końcu.",
  "steps": [
    "with open(..., \"w\") otwiera do zapisu",
    "write zapisuje tekst, nie dodaje automatycznie końca wiersza",
    "Aby zapisać liczbę, zamień ją na str",
    "W razie potrzeby użyj trybu a, aby dopisać kolejne informacje"
  ],
  "code": "from pathlib import Path\np = Path(\"wynik.txt\")\nwith p.open(\"w\", encoding=\"utf-8\") as f:\n    f.write(\"Suma: 7\\n\")\nprint(p.read_text(encoding=\"utf-8\").strip())",
  "output": "Suma: 7",
  "explain": [
    "Tryb w tworzy lub nadpisuje plik",
    "Znak \\n kończy wiersz",
    "read_text w przykładzie służy tylko do pokazania, co zostało zapisane"
  ],
  "task": {
    "title": "Zapisz do wyniki.txt napis \"OK\" i wypisz zawartość",
    "input": "Brak",
    "output": "OK",
    "hint": "W razie potrzeby użyj trybu a, aby dopisać kolejne informacje",
    "harder": "Dopisz drugi wiersz: GOTOWE",
    "instruction": "Otwórz plik wyniki.txt w trybie zapisu. Zapisz do niego napis „OK” (bez końcowego znaku nowej linii), następnie odczytaj plik i wypisz jego zawartość.",
    "challenge": {
      "instruction": "Utwórz plik historia.txt od nowa. Najpierw zapisz w nim wiersz „Ala”, a następnie otwórz ten sam plik w trybie dopisywania i dodaj w nowym wierszu „Ola”. Odczytaj plik i wyświetl jego zawartość.",
      "input": "Nowy pusty plik historia.txt",
      "output": "Ala\nOla"
    },
    "solution": "with open(\"wyniki.txt\", \"w\", encoding=\"utf-8\") as plik:\n    plik.write(\"OK\")\nwith open(\"wyniki.txt\", encoding=\"utf-8\") as plik:\n    print(plik.read())",
    "starter": "# Zapisz do wyniki.txt napis \"OK\" i wypisz zawartość\n",
    "check": {
      "stdout": "OK",
      "files": {
        "wyniki.txt": "OK"
      }
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "pathlib",
  "level": "START",
  "deeper": "Tryb \"w\" nadpisuje zawartość pliku — używaj go świadomie. Tryb \"a\" dopisuje na końcu istniejącego pliku. Po zakończeniu bloku with plik zamyka się automatycznie. W zadaniu dodatkowym możesz rozpocząć od nowego, pustego pliku."
} satisfies Lesson;
