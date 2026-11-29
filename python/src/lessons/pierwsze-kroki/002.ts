import type { Lesson } from '../../lesson';

export default {
  "id": "002",
  "cat": 0,
  "title": "print(), tekst i liczby",
  "goal": "Rozróżnisz wyświetlanie wiadomości od wykonywania obliczeń.",
  "story": "Gdy drukarka dostaje tekst „2+3”, drukuje te znaki. Gdy kalkulator dostaje działanie 2+3, oblicza wynik. Python też odróżnia tekst od wyrażenia.",
  "steps": [
    "Napisz print() i w nawiasie umieść tekst w cudzysłowie.",
    "W kolejnej linii napisz działanie bez cudzysłowów.",
    "Porównaj wyświetlone wyniki.",
    "Przekaż print() kilka wartości, oddzielonych przecinkami."
  ],
  "code": "print(\"2 + 3\")\nprint(2 + 3)\nprint(\"Wynik:\", 5)",
  "output": "2 + 3\n5\nWynik: 5",
  "explain": [
    "Pierwsza linia wyświetla tekst; Python nie oblicza działania zapisanego w cudzysłowach.",
    "Druga linia oblicza 2+3 i wypisuje 5.",
    "W trzeciej print automatycznie wstawia odstęp między argumentami."
  ],
  "task": {
    "title": "Wynik mnożenia",
    "input": "Brak",
    "output": "7 * 6 = 42",
    "hint": "Użyj print(\"7 * 6 =\", 7 * 6).",
    "harder": "Wypisz sumę i różnicę dwóch wybranych liczb.",
    "instruction": "Napisz program, który oblicza iloczyn liczb 7 i 6 i wyświetla go w formacie wskazanym poniżej. Nie wypisuj samego działania jako tekstu.",
    "challenge": {
      "instruction": "Dla liczb 7 i 6 wypisz w dwóch wierszach ich sumę i różnicę w podanym formacie.",
      "input": "a=7, b=6",
      "output": "Suma: 13\nRóżnica: 1"
    },
    "solution": "print(\"7 * 6 =\", 7 * 6)",
    "starter": "# Wynik mnożenia\n",
    "check": {
      "stdout": "7 * 6 = 42"
    }
  },
  "adv": "",
  "visual": "pipeline",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Różnica między print(\"2 + 3\") a print(2 + 3) to pierwsza bardzo ważna zasada: cudzysłowy zmieniają działanie w zwykły tekst. Jeżeli chcesz, aby Python coś policzył, nie otaczaj działania cudzysłowami."
} satisfies Lesson;
