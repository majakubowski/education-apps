import type { Lesson } from '../../lesson';

export default {
  "id": "161",
  "cat": 9,
  "title": "Jak podejść do zadania algorytmicznego na konkursie?",
  "goal": "Nauczysz się analizować ograniczenia i zdobywać punkty częściowe.",
  "story": "W konkursach nie wystarczy napisać program działający na podanym przykładzie. Treść określa ograniczenia n, zakres wartości, format wejścia i limity czasu/pamięci. Jeśli zadanie jest zbyt trudne, warto najpierw napisać poprawne rozwiązanie dla małych danych, a potem je przyspieszać. Wiele konkursów przewiduje punktację częściową za podzadania.",
  "steps": [
    "Przeczytaj wszystkie ograniczenia",
    "Rozpisz dwa-trzy ręczne przykłady",
    "Zaproponuj rozwiązanie brute force",
    "Oszacuj jego złożoność i sprawdź limity",
    "Spróbuj usunąć najdroższą operację",
    "Przetestuj granice"
  ],
  "code": "n=100000\nprint(n*n)\nprint(n*17)",
  "output": "10000000000\n1700000",
  "explain": [
    "Dwie zagnieżdżone pełne pętle wykonałyby 10 miliardów iteracji",
    "Jedno przejście z małym stałym kosztem daje około 1,7 miliona operacji",
    "Stąd ważne jest dobranie metody do n"
  ],
  "task": {
    "title": "Wybierz strategię",
    "input": "n=100000, zapytania o sumę przedziału",
    "output": "sumy prefiksowe",
    "hint": "Wskaż algorytm pozwalający na O(1) na zapytanie po przygotowaniu.",
    "harder": "Dla n=20 rozważ brute force 2^n, a dla n=40 oszacuj liczbę stanów.",
    "instruction": "Dla tablicy 100000 liczb i wielu pytań o sumę fragmentu wskaż algorytm, który po jednokrotnym przygotowaniu danych odpowiada na każde pytanie w O(1).",
    "challenge": {
      "instruction": "Oblicz liczbę możliwych podzbiorów n-elementowego zbioru, tj. 2^n, dla n=20 i n=40. Wypisz obie liczby.",
      "input": "n=20 i n=40",
      "output": "1048576\n1099511627776"
    },
    "solution": "# Oblicz prefiksy raz, a potem odejmuj dwa prefiksy dla każdego zapytania.\nprint(\"sumy prefiksowe\")",
    "starter": "# Wybierz strategię\n",
    "check": {
      "stdout": "sumy prefiksowe"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "Zanim zaczniesz kodować, sprawdź ograniczenia: maksymalną liczbę elementów, możliwe wartości, limit pamięci i czasu. Dla n=100 000 rozwiązanie O(n²) zwykle oznacza miliardy operacji, natomiast O(n) lub O(n log n) jest dużo bardziej obiecujące. To nie jest bezwzględna gwarancja, ale użyteczna wstępna ocena."
} satisfies Lesson;
