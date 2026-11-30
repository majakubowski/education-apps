import type { Lesson } from '../../lesson';

export default {
  "id": "156",
  "cat": 9,
  "title": "Zadanie z plikiem: od danych do wyniku w Pythonie",
  "goal": "Przećwiczysz pełny cykl zadania od danych do pliku wynikowego.",
  "story": "Na maturze możesz otrzymać plik z wieloma wierszami i kilka podpunktów. Nie zaczynaj od pisania długiego programu. Najpierw sprawdź format wejścia, wymagany wynik i przykładowe dane. Osobno odpowiedz na każdy podpunkt, a przed zapisem pliku wynikowego zweryfikuj, czy nie dodałeś niechcianych komunikatów.",
  "steps": [
    "Zidentyfikuj nazwy plików i format danych",
    "Zapisz oczekiwany wynik dla małego przykładu",
    "Zaimplementuj przetwarzanie strumieniowe lub listę",
    "Sprawdź wynik ręcznie",
    "Zapisz odpowiedź w żądanym pliku"
  ],
  "code": "from pathlib import Path\ndane=Path(\"cwiczenie_liczby.txt\")\ndane.write_text(\"3\\n5\\n7\\n\",encoding=\"utf-8\")\nliczby=[int(x) for x in dane.read_text(encoding=\"utf-8\").split()]\nprint(sum(liczby))",
  "output": "15",
  "explain": [
    "Przykład tworzy plik na potrzeby samodzielnego uruchomienia",
    "Dane zamieniamy z tekstu na liczby całkowite",
    "Właściwa suma to 3+5+7=15"
  ],
  "task": {
    "title": "Analiza liczb z pliku",
    "input": "4 7 2 9",
    "output": "22",
    "hint": "Wczytaj liczby z pliku i wypisz sumę.",
    "harder": "Zapisz sumę, maksimum i liczbę parzystych w wyniki.txt.",
    "instruction": "Utwórz plik dane.txt z liczbami 4, 7, 2, 9. Wczytaj je (niezależnie od tego, czy są oddzielone spacjami, czy nowymi wierszami), zsumuj i wypisz sumę.",
    "challenge": {
      "instruction": "Zapisz do pliku wyniki.txt trzy informacje o liczbach z pliku dane.txt: ich sumę, maksimum i liczbę wartości parzystych. Każdą informację umieść w osobnym wierszu.",
      "input": "dane.txt: 4 7 2 9",
      "output": "Suma: 22\nMaksimum: 9\nParzyste: 2"
    },
    "solution": "from pathlib import Path\ndane=Path(\"dane.txt\")\ndane.write_text(\"4\\n7\\n2\\n9\\n\",encoding=\"utf-8\")\nliczby=[int(x) for x in dane.read_text(encoding=\"utf-8\").split()]\nprint(sum(liczby))",
    "starter": "# Analiza liczb z pliku\n",
    "check": {
      "stdout": "22"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "pathlib",
  "level": "OLIMPIADA"
} satisfies Lesson;
