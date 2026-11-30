import type { Lesson } from '../../lesson';

export default {
  "id": "157",
  "cat": 9,
  "title": "Napisy z pliku: typ zadania maturalnego",
  "goal": "Połączysz przetwarzanie wielu wierszy i prosty algorytm tekstowy.",
  "story": "W zadaniach o hasłach, słowach i szyfrach bardzo ważna jest dokładna interpretacja warunku. Czy liczymy wystąpienia liter niezależnie od wielkości? Czy dozwolone są polskie znaki? Czy puste wiersze trzeba pomijać? Program powinien odpowiadać dokładnie na pytanie z treści.",
  "steps": [
    "Przeczytaj wiersze i usuń koniec linii",
    "Sprowadź litery do jednej wielkości, jeśli zadanie tak wymaga",
    "Zastosuj test do każdego napisu",
    "Zlicz spełniające warunek",
    "Przetestuj przypadki krótkie, długie i puste"
  ],
  "code": "from pathlib import Path\n\n# Przygotowujemy plik testowy — w zadaniu maturalnym\n# taki plik jest zwykle dostarczony osobno.\nPath(\"slowa.txt\").write_text(\n    \"kajak\\npies\\noko\\nkot\\n\", encoding=\"utf-8\"\n)\n\nile = 0\nwith open(\"slowa.txt\", encoding=\"utf-8\") as plik:\n    for wiersz in plik:\n        slowo = wiersz.strip()\n        if slowo == slowo[::-1]:\n            ile += 1\nprint(ile)",
  "output": "2",
  "explain": [
    "write_text() tworzy tylko przykładowy plik slowa.txt, aby przykład działał samodzielnie.",
    "for wiersz in plik przechodzi po kolejnych wierszach tekstu.",
    "strip() usuwa znak końca wiersza, dzięki czemu porównujemy samo słowo.",
    "słowo[::-1] to napis odwrócony. Dwa spośród czterech słów są palindromami."
  ],
  "task": {
    "title": "Palindromy",
    "input": "Plik slowa.txt:\nala\nkot\nkajak",
    "output": "2",
    "hint": "Otwórz plik w with open(..., encoding=\"utf-8\"). Dla każdego wiersza oblicz słowo = wiersz.strip(), a potem porównaj je ze słowo[::-1].",
    "harder": "Sprawdź palindromy po usunięciu spacji i zmianie liter na małe.",
    "instruction": "Utwórz plik slowa.txt z trzema wierszami: ala, kot i kajak. Wczytaj go w pętli, usuń znaki końca linii i policz, ile wierszy jest palindromami. Wypisz liczbę.",
    "challenge": {
      "instruction": "Utwórz plik frazy.txt zawierający jeden wiersz „A K A”. Po odczycie usuń wszystkie spacje i zamień litery na małe, a następnie wypisz TAK, jeśli tekst jest palindromem.",
      "input": "Plik frazy.txt:\nA K A",
      "output": "TAK"
    },
    "solution": "from pathlib import Path\nPath(\"slowa.txt\").write_text(\"ala\\nkot\\nkajak\\n\", encoding=\"utf-8\")\nlicznik = 0\nfor slowo in Path(\"slowa.txt\").read_text(encoding=\"utf-8\").splitlines():\n    if slowo == slowo[::-1]:\n        licznik += 1\nprint(licznik)",
    "starter": "# Palindromy\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "W prawdziwym zadaniu usuń linię tworzącą plik, jeśli plik z danymi już istnieje. Przed rozwiązaniem ustal, czy wielkość liter, spacje i puste wiersze mają znaczenie. Tu zakładamy małe litery i jedno niepuste słowo w każdym wierszu.",
  "prereq": "Lekcja 035: odczyt pliku; lekcja 028: wycinki napisów."
} satisfies Lesson;
