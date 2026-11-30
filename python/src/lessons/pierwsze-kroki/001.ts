import type { Lesson } from '../../lesson';

export default {
  "id": "001",
  "cat": 0,
  "title": "Czym jest program i jak uruchomić Pythona",
  "goal": "Dowiesz się, co dokładnie robisz, gdy uruchamiasz plik .py.",
  "story": "Program to zestaw poleceń, które komputer wykonuje po kolei — trochę jak przepis kulinarny. W tym kursie zapisujesz polecenia w języku Python. Żeby komputer je wykonał, potrzebujesz interpretera Pythona, czyli programu, który odczyta Twój kod. Będziemy zapisywać instrukcje w plikach kończących się na .py.",
  "steps": [
    "Jeśli nie masz Pythona, zainstaluj aktualnego Pythona 3 z python.org. Na początku najłatwiej pisać w dołączonym programie IDLE.",
    "W IDLE wybierz File → New File. W nowym oknie wpisz kod pokazany poniżej.",
    "Zapisz plik jako hello.py (File → Save), a następnie wybierz Run → Run Module lub naciśnij F5.",
    "W oknie Shell pojawi się wynik programu. Zmień tekst w cudzysłowie, zapisz plik i uruchom go ponownie.",
    "Możesz też używać terminala: w katalogu z plikiem wpisz python hello.py, a jeśli to polecenie nie działa — python3 hello.py (na Windows również py hello.py)."
  ],
  "code": "print(\"Witaj w kursie!\")",
  "output": "Witaj w kursie!",
  "explain": [
    "print() to gotowa funkcja Pythona, która wyświetla podaną wartość.",
    "Tekst umieszczony pomiędzy cudzysłowami Python traktuje jako wiadomość do pokazania.",
    "Po wykonaniu print() program się kończy. Nie musisz jeszcze tworzyć funkcji ani deklarować żadnych specjalnych ustawień."
  ],
  "task": {
    "title": "Dwie wiadomości",
    "input": "Brak danych wejściowych",
    "output": "Witaj!\nZaczynam kurs Pythona.",
    "hint": "Użyj print() w dwóch oddzielnych wierszach.",
    "harder": "Wypisz trzy linie, z których środkowa ma być pusta.",
    "instruction": "Napisz program, który wyświetla dokładnie dwa podane komunikaty, każdy w osobnym wierszu. Nie wczytuj żadnych danych.",
    "challenge": {
      "instruction": "Rozszerz program tak, aby pomiędzy powitaniem a informacją o kursie pojawił się pusty wiersz. Wyświetl dokładnie trzy linie, z czego druga ma być pusta.",
      "input": "Witaj! / Zaczynam kurs Pythona.",
      "output": "Witaj!\n\nZaczynam kurs Pythona."
    },
    "solution": "print(\"Witaj!\")\nprint(\"Zaczynam kurs Pythona.\")",
    "starter": "# Dwie wiadomości\n",
    "check": {
      "stdout": "Witaj!\nZaczynam kurs Pythona."
    }
  },
  "adv": "",
  "visual": "pipeline",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Ważne: sam plik HTML kursu nie uruchamia programów Pythona. Kod skopiuj do IDLE, VS Code albo innego środowiska, w którym działa Python 3. Gdy napotkasz błąd, porównaj swój zapis ze wzorem znak po znaku — cudzysłowy i nawiasy mają znaczenie.",
  "prereq": "Nie trzeba niczego znać. Wystarczy umieć otworzyć edytor tekstu i zapisać plik."
} satisfies Lesson;
