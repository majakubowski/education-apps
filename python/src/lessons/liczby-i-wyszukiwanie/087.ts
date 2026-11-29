import type { Lesson } from '../../lesson';

export default {
  "id": "087",
  "cat": 4,
  "title": "Symulacja: opisz zmianę dzień po dniu",
  "goal": "Zamienisz opis procesu w program bez przeskakiwania etapów.",
  "story": "Wyobraź sobie zbiornik, w którym codziennie przybywa 3 litrów wody, ale ubywa 1. Aby wiedzieć, kiedy objętość przekroczy 10 litrów, wystarczy krok po kroku aktualizować stan. Symulacja jest szczególnie przydatna w zadaniach maturalnych o czasie, populacji, kolejce czy stanie systemu.",
  "steps": [
    "Określ stan początkowy",
    "Ustal dokładną kolejność zdarzeń w jednej jednostce czasu",
    "Powtarzaj tę zmianę",
    "Po każdym kroku sprawdź warunek zakończenia",
    "Uważaj na pytanie: przed czy po aktualizacji?"
  ],
  "code": "woda = 2\ndzien = 0\nwhile woda < 10:\n    woda += 3\n    woda -= 1\n    dzien += 1\nprint(dzien, woda)",
  "output": "4 10",
  "explain": [
    "Po dniu 1 mamy 4 litry",
    "Po dniu 2 mamy 6, po trzecim 8",
    "Po dniu 4 mamy dokładnie 10 litrów i kończymy"
  ],
  "task": {
    "title": "Ile dni do 20?",
    "input": "start 4, przyrost 4/dzień",
    "output": "4",
    "hint": "Zacznij od 4 i codziennie zwiększaj o 4, aż osiągniesz 20.",
    "harder": "Wprowadź naprzemienny przyrost i spadek stanu.",
    "instruction": "Wartość początkowa wynosi 4. Na koniec każdego dnia rośnie o 4. Oblicz, po ilu pełnych dniach po raz pierwszy osiągnie co najmniej 20, i wypisz liczbę dni.",
    "challenge": {
      "instruction": "Zacznij od stanu 10. W każdym dniu dodaj 5, a potem odejmij 2. Oblicz, po ilu pełnych dniach stan pierwszy raz osiągnie co najmniej 20; wypisz liczbę dni i stan końcowy.",
      "input": "start=10; dzienny wzrost=5; dzienny spadek=2; próg=20",
      "output": "4 22"
    },
    "solution": "wartosc = 4\ndni = 0\nwhile wartosc < 20:\n    wartosc += 4\n    dni += 1\nprint(dni)",
    "starter": "# Ile dni do 20?\n",
    "check": {
      "stdout": "4"
    }
  },
  "adv": "",
  "visual": "accumulator",
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
