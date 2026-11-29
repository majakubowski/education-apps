import type { Lesson } from '../../lesson';

export default {
  "id": "046",
  "cat": 2,
  "title": "Pliki CSV (dane tabelaryczne): kolumny, wiersze i podsumowanie punktów",
  "goal": "Odczytasz plik CSV z nagłówkiem, rozpoznasz kolumny i wykonasz obliczenia na ich wartościach.",
  "story": "Plik CSV (Comma-Separated Values — dosłownie „wartości oddzielone przecinkami”) jest tabelą zapisaną jako tekst. Każdy wiersz zawiera jeden rekord, a wartości kolumn rozdziela separator. Mimo nazwy formatu często używa się także średnika. Pierwszy wiersz często zawiera nazwy kolumn. Przykładowy plik zawiera imię osoby i zdobyte punkty. Aby obliczyć sumę punktów wszystkich osób, trzeba przeczytać każdy wiersz danych, zamienić liczbę punktów z tekstu na int i dodać ją do sumy. Moduł csv.DictReader pozwala odczytać pola po nazwach kolumn. Łączenie informacji z dwóch różnych plików według identyfikatorów poznasz dalej w kursie.",
  "steps": [
    "Sprawdź separator pliku, np. średnik, i obecność nagłówka „imie;punkty”.",
    "Wczytaj nagłówek jako nazwy kolumn, np. używając csv.DictReader.",
    "Dla każdego kolejnego wiersza odczytaj kolumnę imie i punkty.",
    "Jeśli wykonujesz obliczenia, zamień tekst z kolumny punkty na liczbę przez int().",
    "Dodaj punkty wszystkich wierszy do jednej sumy i wypisz wynik."
  ],
  "code": "import csv\nfrom io import StringIO\ns = StringIO(\"imie;punkty\\nAla;7\\nOla;9\\n\")\nr = csv.DictReader(s, delimiter=\";\")\nfor w in r:\n    print(w[\"imie\"], w[\"punkty\"])",
  "output": "Ala 7\nOla 9",
  "explain": [
    "StringIO symuluje plik, więc przykład uruchomisz bez danych zewnętrznych",
    "DictReader nadaje kolumnom nazwy z nagłówka",
    "Wartości odczytane z CSV nadal są tekstami"
  ],
  "task": {
    "title": "Dla wierszy Jan;4 i Ewa;6 wypisz imiona",
    "input": "Plik osoby.csv:\nimie;punkty\nJan;4\nEwa;6",
    "output": "Jan\nEwa",
    "hint": "Zapisz dane do pliku osoby.csv albo odczytaj je przez StringIO. Użyj csv.DictReader(..., delimiter=\";\"). W każdym wierszu wypisz wartość pola \"imie\".",
    "harder": "Suma punktów 4+6 to 10",
    "instruction": "Masz plik CSV z separatorem „;” i dwoma kolumnami: imię i punkty. Wczytaj jego dwa wiersze, pomiń nagłówek i wypisz same imiona w podanej kolejności, każde w osobnym wierszu.",
    "challenge": {
      "instruction": "Napisz program, który wczyta z pliku CSV listę wszystkich osób i przypisane im punkty. Oblicz łączną sumę punktów wszystkich osób z listy (nie tylko jednej osoby) i wypisz samą liczbę. Pierwszy wiersz jest nagłówkiem.",
      "input": "imie;punkty\nJan;4\nEwa;6",
      "output": "10"
    },
    "solution": "import csv\nwith open(\"osoby.csv\", encoding=\"utf-8\", newline=\"\") as plik:\n    for wiersz in csv.DictReader(plik, delimiter=\";\"):\n        print(wiersz[\"imie\"])",
    "starter": "# Dla wierszy Jan;4 i Ewa;6 wypisz imiona\n",
    "check": {
      "stdout": "Jan\nEwa"
    },
    "files": {
      "osoby.csv": "imie;punkty\nJan;4\nEwa;6\n"
    }
  },
  "adv": "Pamiętaj, że wartości z pliku CSV są tekstem, dopóki nie zamienisz ich na liczby.",
  "visual": null,
  "complexity": "",
  "library": "csv",
  "level": "START",
  "deeper": "Plik CSV to zwykły tekst podzielony na wiersze i kolumny. Separator nie zawsze musi być przecinkiem — w polskich plikach często spotyka się średnik. Nagłówek imie;punkty oznacza nazwy dwóch kolumn. W tym przykładzie StringIO udaje plik, ale w prawdziwym zadaniu otworzysz istniejący plik na dysku."
} satisfies Lesson;
