import type { Lesson } from '../../lesson';

export default {
  "id": "004",
  "cat": 0,
  "title": "Zmienne: po co przechowywać wartości?",
  "goal": "Zrozumiesz, dlaczego nazwana wartość ułatwia dalsze obliczenia.",
  "story": "Wyobraź sobie pudełko z etykietą „punkty”. Kiedy zdobywasz punkty, nie musisz przepisywać całego programu — zmieniasz wartość przypisaną do nazwy. W Pythonie zmienna to nazwa odwołująca się do wartości.",
  "steps": [
    "Nadaj nazwę po lewej stronie znaku =.",
    "Zapisz po prawej wartość lub wynik obliczenia.",
    "W kolejnej linii odczytaj nazwę i użyj przechowywanej wartości.",
    "Przypisz nową wartość tej samej nazwie."
  ],
  "code": "punkty = 10\nprint(punkty)\npunkty = punkty + 5\nprint(punkty)",
  "output": "10\n15",
  "explain": [
    "= oznacza przypisanie, nie porównanie matematyczne.",
    "W punkty = punkty + 5 odczytujemy starą wartość 10 i zapisujemy nową 15.",
    "Nazwy w Pythonie odróżniają małe i wielkie litery."
  ],
  "task": {
    "title": "Ceny dwóch produktów",
    "input": "Brak",
    "output": "Razem: 35",
    "hint": "Utwórz zmienne cena1=20 i cena2=15; użyj ich przy print.",
    "harder": "Dodaj zmienną rabat=5 i wypisz koszt po rabacie.",
    "instruction": "Utwórz dwie zmienne: cena1=20 i cena2=15. Oblicz ich sumę i wyświetl wynik z napisem „Razem:”.",
    "challenge": {
      "instruction": "Dodaj zmienną rabat=5 oznaczającą rabat kwotowy w złotych. Wyświetl nowy koszt obu produktów po odjęciu rabatu.",
      "input": "cena1=20, cena2=15, rabat=5",
      "output": "Po rabacie: 30"
    },
    "solution": "cena1 = 20\ncena2 = 15\nprint(\"Razem:\", cena1 + cena2)",
    "starter": "# Ceny dwóch produktów\n",
    "check": {
      "stdout": "Razem: 35"
    }
  },
  "adv": "",
  "visual": "variables",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Uwaga na zapis: punkty = punkty + 5 nie jest szkolnym równaniem. Python najpierw oblicza prawą stronę, używając aktualnej wartości punkty, a potem przypisuje wynik tej samej nazwie. W ten sposób zmienna może zmieniać się w czasie."
} satisfies Lesson;
