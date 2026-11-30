import type { Lesson } from '../../lesson';

export default {
  "id": "065",
  "cat": 4,
  "title": "Co to jest algorytm? Problem, dane, kroki, wynik",
  "goal": "Nauczysz się projektować rozwiązanie przed napisaniem kodu.",
  "story": "Algorytm to przepis na rozwiązanie problemu, który musi prowadzić od określonych danych do określonego wyniku. Można go opisać słowami, schematem lub kodem. Najpierw odpowiedz: co otrzymuję, co mam obliczyć i co zrobić w każdym kroku? Dopiero wtedy wybierz instrukcje Pythona.",
  "steps": [
    "Zapisz dane wejściowe",
    "Sformułuj dokładny oczekiwany wynik",
    "Rozpisz mały przypadek ręcznie",
    "Zamień kroki na pętle i warunki",
    "Sprawdź, czy procedura zawsze się zatrzyma"
  ],
  "code": "dane = [2, 5, 3]\nsuma = 0\nfor x in dane:\n    suma += x\nprint(suma)",
  "output": "10",
  "explain": [
    "Zaczynamy od wyniku 0",
    "Bierzemy kolejno 2, 5 i 3, dodając je do sumy",
    "Po trzecim elemencie otrzymujemy 10"
  ],
  "task": {
    "title": "Algorytm średniej",
    "input": "2 4 6",
    "output": "4.0",
    "hint": "Wczytaj trzy liczby i podziel ich sumę przez 3.",
    "harder": "Zastanów się, co zrobić dla pustej listy.",
    "instruction": "Wczytaj trzy liczby całkowite, oblicz średnią arytmetyczną i wypisz wynik (również wtedy, gdy ma część dziesiętną).",
    "challenge": {
      "instruction": "Dla programu obliczającego średnią elementów listy określ, co powinien zrobić, gdy lista jest pusta. Zastosuj zasadę: dla pustej listy wypisz „BRAK DANYCH”, a dla niepustej oblicz średnią.",
      "input": "pusta lista []",
      "output": "BRAK DANYCH"
    },
    "solution": "a, b, c = map(int, input().split())\nprint((a + b + c) / 3)",
    "starter": "# Algorytm średniej\n",
    "check": {
      "stdout": "4.0"
    },
    "stdin": [
      "2 4 6"
    ]
  },
  "adv": "",
  "visual": "pipeline",
  "complexity": "O(n) czasu; O(1) pamięci dodatkowej",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "Przed napisaniem kodu zapisz cztery rzeczy: co program otrzymuje, co ma zwrócić, jakie kroki prowadzą do wyniku i jak sprawdzisz poprawność. To prosty schemat pozwalający uniknąć przypadkowego pisania kodu bez planu."
} satisfies Lesson;
