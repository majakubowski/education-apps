import type { Lesson } from '../../lesson';

export default {
  "id": "007",
  "cat": 0,
  "title": "Operatory arytmetyczne: +, -, *, /",
  "goal": "Nauczysz się wykonywać działania i kontrolować ich kolejność.",
  "story": "Program do liczenia kosztu zakupów działa jak kalkulator: bierze ceny, mnoży przez ilości i sumuje wyniki. Kolejność działań jest taka jak w szkole — najpierw mnożenie, potem dodawanie.",
  "steps": [
    "Używaj + do dodawania i - do odejmowania.",
    "Używaj * do mnożenia i / do dzielenia.",
    "Stosuj nawiasy, gdy chcesz wymusić inną kolejność.",
    "Zauważ, że operator / zwraca wynik typu float, nawet dla 8 / 2."
  ],
  "code": "cena = 7\nilosc = 3\nprint(cena * ilosc)\nprint(2 + 3 * 4)\nprint((2 + 3) * 4)",
  "output": "21\n14\n20",
  "explain": [
    "cena * ilosc oblicza wartość zakupu.",
    "3 * 4 liczymy przed dodaniem 2.",
    "Nawiasy wymuszają obliczenie 2+3 jako pierwszego."
  ],
  "task": {
    "title": "Oblicz kwotę",
    "input": "Brak",
    "output": "Koszt: 34",
    "hint": "Kupujesz 4 produkty po 8 zł i jeden po 2 zł. Wypisz sumę.",
    "harder": "Dodaj 10% opłaty i wypisz kwotę końcową.",
    "instruction": "Oblicz koszt czterech produktów po 8 zł i jednego produktu po 2 zł. Wypisz łączną kwotę wraz z napisem „Koszt:”.",
    "challenge": {
      "instruction": "Do kosztu 34 zł dodaj 10% opłaty (czyli 3.4 zł). Wyświetl końcową kwotę. Formatowanie do dwóch miejsc po kropce poznasz w lekcji 011.",
      "input": "4 produkty po 8 zł; 1 produkt po 2 zł; opłata 10%",
      "output": "Kwota końcowa: 37.4"
    },
    "solution": "koszt = 4 * 8 + 2\nprint(\"Koszt:\", koszt)",
    "starter": "# Oblicz kwotę\n",
    "check": {
      "stdout": "Koszt: 34"
    }
  },
  "adv": "",
  "visual": "variables",
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
