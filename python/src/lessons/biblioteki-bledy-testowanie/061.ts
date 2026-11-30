import type { Lesson } from '../../lesson';

export default {
  "id": "061",
  "cat": 3,
  "title": "Błędy składni i wyjątki: jak czytać traceback",
  "goal": "Rozróżnisz błędy zapisu programu od problemów podczas jego działania.",
  "story": "Komunikat o błędzie nie jest oceną programisty, tylko wskazówką diagnostyczną. SyntaxError informuje, że Python nie może odczytać instrukcji. ValueError pojawia się np. przy int(\"kot\"), ZeroDivisionError przy dzieleniu przez zero, a IndexError przy odczycie spoza listy. Traceback wskazuje, gdzie błąd wystąpił i jakie funkcje do tego doprowadziły.",
  "steps": [
    "Najpierw przeczytaj ostatni wiersz komunikatu",
    "Rozpoznaj typ wyjątku",
    "Sprawdź wskazany numer linii i wartości danych",
    "Odtwórz błąd na najmniejszym przykładzie",
    "Popraw przyczynę, nie ukrywaj wyjątku bez potrzeby"
  ],
  "code": "dane = [10, 20]\ntry:\n    print(dane[5])\nexcept IndexError:\n    print(\"Nie ma takiego indeksu\")",
  "output": "Nie ma takiego indeksu",
  "explain": [
    "Lista ma tylko dwa indeksy: 0 i 1",
    "Odczyt indeksu 5 zgłasza IndexError",
    "except przechwytuje dokładnie ten typ wyjątku"
  ],
  "task": {
    "title": "Rozpoznaj błąd",
    "input": "int(\"kot\")",
    "output": "ValueError",
    "hint": "Podaj nazwę wyjątku, który zgłosi ten kod.",
    "harder": "Wyjaśnij, kiedy dostaniesz KeyError.",
    "instruction": "Sprawdź, jaki wyjątek zostanie zgłoszony przy próbie wykonania int(\"kot\"). Wypisz lub zapisz samą nazwę wyjątku, nie naprawiaj tego kodu.",
    "challenge": {
      "instruction": "Utwórz pusty słownik, spróbuj pobrać nieistniejący klucz \"Ala\" przez indeksowanie d[\"Ala\"] i odczytaj nazwę zgłoszonego wyjątku.",
      "input": "d = {}; odczyt d[\"Ala\"]",
      "output": "KeyError"
    },
    "solution": "try:\n    int(\"kot\")\nexcept ValueError as blad:\n    print(type(blad).__name__)",
    "starter": "# Rozpoznaj błąd\n",
    "check": {
      "stdout": "ValueError"
    }
  },
  "adv": "",
  "visual": "decision",
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "SyntaxError oznacza, że Python nie rozumie zapisu kodu. Wyjątek podczas wykonania, np. IndexError, oznacza, że kod jest poprawnie zapisany, ale nie da się wykonać danej operacji. Czytaj komunikat od końca: zazwyczaj znajdziesz tam nazwę problemu i linię, w której wystąpił."
} satisfies Lesson;
