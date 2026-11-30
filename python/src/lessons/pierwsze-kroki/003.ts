import type { Lesson } from '../../lesson';

export default {
  "id": "003",
  "cat": 0,
  "title": "Składnia i komentarze — pierwsze zasady",
  "goal": "Poznasz znaczenie nawiasów, cudzysłowów i komentarzy. Wcięcia wrócą w lekcji o warunkach.",
  "story": "Python potrzebuje dokładnego zapisu poleceń. Nawias musi mieć swoją parę, a tekst musi być otoczony cudzysłowami. Możesz również dopisać komentarz dla osoby czytającej program: interpreter go pominie. Na razie wystarczą instrukcje wykonywane po kolei — wcięcia poznamy dopiero wtedy, gdy pojawią się warunki i pętle.",
  "steps": [
    "Jedno polecenie zapisz w jednym wierszu.",
    "Tekst wpisz w cudzysłowie i umieść w nawiasach funkcji print().",
    "Dodaj komentarz zaczynający się od #. Python nie wyświetli go ani nie wykona.",
    "Sprawdź, co się wydarzy, jeśli przypadkiem zabraknie zamykającego cudzysłowu lub nawiasu."
  ],
  "code": "# Ta linia jest komentarzem — nie pojawi się na ekranie.\nprint(\"Początek\")\nprint(\"Koniec\")  # Komentarz po poleceniu",
  "output": "Początek\nKoniec",
  "explain": [
    "Pierwszy wiersz zaczyna się od #, więc Python go pomija.",
    "Dwa wywołania print() wykonują się kolejno, każde w nowym wierszu.",
    "Tekst po # na końcu linii też jest komentarzem i nie zmienia wyniku programu."
  ],
  "task": {
    "title": "Dodaj komentarze",
    "input": "Bez danych wejściowych",
    "output": "OK\nKoniec",
    "hint": "W jednym wierszu napisz komentarz, a pod nim dwie osobne instrukcje print().",
    "harder": "Usuń wcięcie z drugiej linii i zaobserwuj komunikat IndentationError.",
    "instruction": "Napisz program wypisujący w dwóch wierszach „OK” i „Koniec”. Przed pierwszym print() dodaj własny komentarz zaczynający się od #. Komentarz nie może pojawić się w wyniku.",
    "challenge": {
      "instruction": "Usuń zamykający cudzysłów w pierwszym wywołaniu print() i spróbuj uruchomić program. Podaj nazwę błędu, którą zgłasza Python. Następnie przywróć cudzysłów.",
      "input": "print(\"OK)",
      "output": "SyntaxError"
    },
    "solution": "# Wypisujemy dwa komunikaty\nprint(\"OK\")\nprint(\"Koniec\")",
    "starter": "# Dodaj komentarze\n",
    "check": {
      "stdout": "OK\nKoniec"
    }
  },
  "adv": "Gdy później zobaczysz if, for, while lub def, wcięcia pokażą, które polecenia należą do danego bloku. Przećwiczymy to na działającym przykładzie w lekcji 014.",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
