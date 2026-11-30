import type { Lesson } from '../../lesson';

export default {
  "id": "044",
  "cat": 2,
  "title": "Wczytywanie wielu liczb z pliku",
  "goal": "Zamienisz wiersze tekstu na liczby i obliczysz statystyki.",
  "story": "Plik z danymi to nie gotowa lista liczb. Najpierw musimy wczytać tekst, rozdzielić go i przekształcić w liczby. Dopiero wtedy można policzyć ich sumę lub średnią.",
  "steps": [
    "Przygotuj zawartość pliku",
    "read().split() rozdziela wszystkie liczby po białych znakach",
    "map(int, ...) zamienia teksty na int",
    "sum i len pozwalają obliczyć statystyki"
  ],
  "code": "from pathlib import Path\np = Path(\"dane.txt\")\np.write_text(\"3 5\\n7\\n\", encoding=\"utf-8\")\nliczby = list(map(int, p.read_text(encoding=\"utf-8\").split()))\nprint(sum(liczby))\nprint(max(liczby))",
  "output": "15\n7",
  "explain": [
    "split rozdziela zarówno spacje, jak i przejścia do nowej linii",
    "map wykonuje konwersję na liczby",
    "Po wczytaniu można używać znanych funkcji dla list"
  ],
  "task": {
    "title": "Dla liczb 2 3 10 w pliku wypisz sumę",
    "input": "2 3 10",
    "output": "15",
    "hint": "sum i len pozwalają obliczyć statystyki",
    "harder": "Dla liczb ujemnych -2 5 suma to 3",
    "instruction": "Utwórz plik liczby.txt zawierający liczby 2, 3 i 10 oddzielone spacjami. Wczytaj je, zamień na int i wypisz ich sumę.",
    "challenge": {
      "instruction": "Utwórz plik z dwoma liczbami -2 i 5, odczytaj je i oblicz sumę.",
      "input": "-2 5",
      "output": "3"
    },
    "solution": "from pathlib import Path\nPath(\"liczby.txt\").write_text(\"2 3 10\", encoding=\"utf-8\")\nliczby = list(map(int, Path(\"liczby.txt\").read_text(encoding=\"utf-8\").split()))\nprint(sum(liczby))",
    "starter": "# Dla liczb 2 3 10 w pliku wypisz sumę\n",
    "check": {
      "stdout": "15"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "pathlib",
  "level": "START",
  "deeper": "read_text().split() rozdziela liczby zarówno po spacjach, jak i po końcach linii, dzięki czemu działa dla typowych danych liczbowych z matury. Jeśli plik jest bardzo duży, bezpieczniej czytać go wiersz po wierszu; na początek ta wersja jest prostsza."
} satisfies Lesson;
