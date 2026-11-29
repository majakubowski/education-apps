import type { Lesson } from '../../lesson';

export default {
  "id": "158",
  "cat": 9,
  "title": "Łączenie rekordów z dwóch plików w Pythonie",
  "goal": "Nauczysz się zestawiać rekordy po identyfikatorze.",
  "story": "Często dane osób są w jednym pliku, a wyniki w drugim. Nie zawsze można połączyć je według kolejności wierszy — lepiej wykorzystać jednoznaczny identyfikator. Słownik mapuje ID (identifier — identyfikator rekordu) na dane. Potem łatwo połączyć informację z obu źródeł i policzyć wynik.",
  "steps": [
    "Zidentyfikuj kolumnę wspólnego identyfikatora",
    "Zbuduj słownik id→nazwa z pierwszego zbioru",
    "Przetwórz wyniki z drugiego zbioru",
    "Połącz po id i oblicz żądany wynik",
    "Zwróć uwagę na brakujące ID"
  ],
  "code": "from pathlib import Path\n\nPath(\"osoby.txt\").write_text(\"1 Ala\\n2 Ola\\n\", encoding=\"utf-8\")\nPath(\"punkty.txt\").write_text(\"2 90\\n1 80\\n\", encoding=\"utf-8\")\n\nosoby = {}\nfor wiersz in Path(\"osoby.txt\").read_text(encoding=\"utf-8\").splitlines():\n    ident, imie = wiersz.split()\n    osoby[int(ident)] = imie\n\nfor wiersz in Path(\"punkty.txt\").read_text(encoding=\"utf-8\").splitlines():\n    ident, punkty = map(int, wiersz.split())\n    print(osoby[ident], punkty)",
  "output": "Ola 90\nAla 80",
  "explain": [
    "Pierwszy plik zawiera identyfikatory i imiona, a drugi — identyfikatory i punkty. Kolejność rekordów jest różna.",
    "Słownik osoby pozwala odnaleźć imię po identyfikatorze niezależnie od kolejności wierszy.",
    "Drugi plik przeglądamy wiersz po wierszu, wczytujemy dwie liczby i wypisujemy dane połączone po ID.",
    "W prawdziwym zadaniu pliki już będą istnieć, więc dwie pierwsze instrukcje tworzące próbne dane można pominąć."
  ],
  "task": {
    "title": "Łączenie ID",
    "input": "osoby.txt:\n1 Ala\n2 Ola\n\npunkty.txt:\n2 90\n1 80",
    "output": "Ola 90\nAla 80",
    "hint": "Zbuduj słownik osób i przetwórz wyniki w podanej kolejności.",
    "harder": "Zlicz punkty dla osób pojawiających się więcej niż raz.",
    "instruction": "Masz dwa pliki tekstowe: osoby.txt z wierszami „1 Ala” i „2 Ola” oraz punkty.txt z wierszami „2 90” i „1 80”. Napisz program, który odczyta oba pliki i wypisze imię oraz punkty każdej osoby w kolejności zapisanej w punkty.txt.",
    "challenge": {
      "instruction": "Dodaj do danych osobę o identyfikatorze 3 (Jan) i wyniku 75 punktów. Wypisz tylko imię i punkty tej nowej osoby.",
      "input": "osoby.txt: 3 Jan\npunkty.txt: 3 75",
      "output": "Jan 75"
    },
    "solution": "from pathlib import Path\n\nosoby = {}\nfor wiersz in Path(\"osoby.txt\").read_text(encoding=\"utf-8\").splitlines():\n    ident, imie = wiersz.split()\n    osoby[int(ident)] = imie\n\nfor wiersz in Path(\"punkty.txt\").read_text(encoding=\"utf-8\").splitlines():\n    ident, punkty = map(int, wiersz.split())\n    print(osoby[ident], punkty)",
    "starter": "# Łączenie ID\n",
    "check": {
      "stdout": "Ola 90\nAla 80"
    },
    "files": {
      "osoby.txt": "1 Ala\n2 Ola\n",
      "punkty.txt": "2 90\n1 80\n"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "W przypadku łączenia dwóch plików ważny jest klucz wspólny, np. identyfikator osoby. Nie można zakładać, że rekordy w obu plikach mają identyczną kolejność. Najpierw budujemy słownik identyfikator → imię, a później odczytujemy drugi plik i dopasowujemy rekordy po identyfikatorze."
} satisfies Lesson;
