import type { Lesson } from '../../lesson';

export default {
  "id": "071",
  "cat": 4,
  "title": "Złożoność: ile pracy wykonuje algorytm?",
  "goal": "Zrozumiesz, dlaczego poprawny kod może nie przejść konkursowych testów.",
  "story": "Wyobraź sobie, że jeden program sprawdza każdy element raz, a drugi porównuje każdy element z każdym. Dla 10 pozycji oba są szybkie, lecz dla miliona różnica jest ogromna. O(n) oznacza pracę mniej więcej proporcjonalną do liczby elementów, O(n²) — do kwadratu tej liczby. Nie chodzi o dokładny czas w sekundach, lecz o tempo wzrostu.",
  "steps": [
    "Znajdź rozmiar danych n w treści zadania",
    "Policz, ile razy wykonują się główne pętle",
    "Pomiń stałe i mniej istotne składniki",
    "Sprawdź, czy operacje na słowniku, zbiorze lub sortowaniu też kosztują czas"
  ],
  "code": "n = 1000\nprint(n)\nprint(n * n)\nprint(n * 10)",
  "output": "1000\n1000000\n10000",
  "explain": [
    "Pojedyncza pętla 1000 razy to około 1000 kroków",
    "Dwie pełne zagnieżdżone pętle to około miliona",
    "Logarytmiczne algorytmy często potrzebują tylko kilkunastu sprawdzeń"
  ],
  "task": {
    "title": "Ile porównań?",
    "input": "n=100",
    "output": "10000",
    "hint": "Dla dwóch pełnych pętli po 100 iteracji oblicz 100·100.",
    "harder": "Oceń łączny koszt sortowania O(n log n) i późniejszego przeglądania O(n).",
    "instruction": "Załóż, że wewnętrzna pętla wykonuje się dokładnie 100 razy dla każdego ze 100 przebiegów zewnętrznej pętli. Oblicz i wypisz łączną liczbę przebiegów.",
    "challenge": {
      "instruction": "Oszacuj dominujący rząd złożoności programu, który najpierw sortuje n elementów w O(n log n), a następnie raz je przegląda w O(n). Podaj sam wynik w notacji O.",
      "input": "sortowanie O(n log n); przegląd O(n)",
      "output": "O(n log n)"
    },
    "solution": "n = 100\nprint(n * n)",
    "starter": "# Ile porównań?\n",
    "check": {
      "stdout": "10000"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "Porównanie O(1), O(log n), O(n), O(n log n), O(n²)",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "Zapis O(n) opisuje, jak rośnie liczba operacji, gdy rośnie rozmiar danych n — nie podaje dokładnego czasu w sekundach. O(n²) może być za wolne dla 100 000 elementów, nawet jeśli działa dobrze dla dziesięciu. Zawsze sprawdzaj ograniczenia n w treści zadania."
} satisfies Lesson;
