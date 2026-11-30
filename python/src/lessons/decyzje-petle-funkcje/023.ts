import type { Lesson } from '../../lesson';

export default {
  "id": "023",
  "cat": 1,
  "title": "Funkcje: def, parametry, argumenty",
  "goal": "Podzielisz duży program na mniejsze, nazwane kroki.",
  "story": "Kiedy kilka razy obliczasz pole kwadratu, warto stworzyć jedno „narzędzie” zamiast kopiować działanie. Funkcja to przepis, który potrafisz wywołać z różnymi danymi.",
  "steps": [
    "Definicja zaczyna się od def i nazwy funkcji.",
    "Parametr w nawiasach przyjmuje konkretną wartość podczas wywołania.",
    "Instrukcje funkcji zapisujemy z wcięciem.",
    "Wywołaj ją kilka razy, za każdym razem z inną liczbą."
  ],
  "code": "def powitaj(imie):\n    print(\"Cześć,\", imie)\n\npowitaj(\"Ala\")\npowitaj(\"Ola\")",
  "output": "Cześć, Ala\nCześć, Ola",
  "explain": [
    "imie jest parametrem funkcji — nazwą używaną w jej wnętrzu.",
    "\"Ala\" i \"Ola\" są argumentami przekazanymi w kolejnych wywołaniach.",
    "Sama definicja def nie wyświetla niczego, dopóki nie wywołasz funkcji."
  ],
  "task": {
    "title": "Pozdrowienia",
    "input": "Brak",
    "output": "Hej, Jan!\nHej, Ewa!",
    "hint": "Napisz funkcję przywitaj(imie), która wypisuje dokładnie takie linie.",
    "harder": "Dodaj parametr pora_dnia i dopasuj komunikat.",
    "instruction": "Napisz funkcję przywitaj(imie), która wyświetla „Hej, <imię>!”. Wywołaj ją kolejno dla imion Jan i Ewa.",
    "challenge": {
      "instruction": "Dodaj parametr pora_dnia do funkcji przywitaj i wypisuj komunikat zawierający imię oraz porę dnia.",
      "input": "imię=Jan, pora_dnia=rano",
      "output": "Hej, Jan! Pora dnia: rano"
    },
    "solution": "def przywitaj(imie):\n    print(f\"Hej, {imie}!\")\n\nprzywitaj(\"Jan\")\nprzywitaj(\"Ewa\")",
    "starter": "# Pozdrowienia\n",
    "check": {
      "stdout": "Hej, Jan!\nHej, Ewa!"
    }
  },
  "adv": "",
  "visual": "function",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "W definicji def powitaj(imie) słowo imie jest parametrem — miejscem na dane, które dopiero dostaniemy. W wywołaniu powitaj(\"Ala\") konkretny napis \"Ala\" jest argumentem. Sama definicja funkcji nie uruchamia jej zawartości."
} satisfies Lesson;
