import type { Lesson } from '../../lesson';

export default {
  "id": "080",
  "cat": 4,
  "title": "System binarny: z dziesiętnego na dwójkowy",
  "goal": "Zapiszesz liczbę dziesiętną w systemie binarnym.",
  "story": "Wróćmy do dzielenia cukierków: reszta z dzielenia przez 2 daje ostatni bit. Liczbę dzielimy całkowicie przez 2, powtarzamy, a uzyskane reszty czytamy od końca. Na przykład 13 daje kolejno reszty 1,0,1,1, więc zapis binarny to 1101.",
  "steps": [
    "Dla liczby 0 od razu zwróć zapis \"0\". Pętla while nie wykonałaby się ani razu.",
    "Dla liczby dodatniej zapisz resztę z dzielenia przez 2.",
    "Podziel liczbę całkowicie przez 2 i powtarzaj, aż wyniesie 0.",
    "Nowe bity dopisuj na początek napisu, bo reszty otrzymujemy od końca zapisu."
  ],
  "code": "n = 13\nif n == 0:\n    wynik = \"0\"\nelse:\n    wynik = \"\"\n    while n > 0:\n        wynik = str(n % 2) + wynik\n        n //= 2\nprint(wynik)",
  "output": "1101",
  "explain": [
    "13 % 2 daje 1; po dzieleniu całkowitym zostaje 6.",
    "Kolejne reszty to 0, 1 i 1. Dopisując je od lewej, otrzymujemy 1101.",
    "Warunek if n == 0 obsługuje szczególny przypadek: zero w systemie binarnym zapisujemy jako 0."
  ],
  "task": {
    "title": "Zapis binarny 10",
    "input": "10",
    "output": "1010",
    "hint": "Przed pętlą sprawdź, czy n == 0. W takiej sytuacji wynik powinien być napisem \"0\".",
    "harder": "Napisz analogiczny konwerter na system o podstawie 16.",
    "instruction": "Wczytaj nieujemną liczbę dziesiętną 10. Wykorzystaj dzielenie przez 2 i reszty do zapisania jej w systemie dwójkowym; wypisz zapis bez prefiksu 0b.",
    "challenge": {
      "instruction": "Przetestuj program dla zera. Nie powinien wypisywać pustego napisu. Następnie wyświetl wynik dla liczby 1. Wypisz oba wyniki w oddzielnych wierszach.",
      "input": "0 i 1 (dwa osobne wywołania funkcji lub dwa osobne uruchomienia)",
      "output": "0\n1"
    },
    "solution": "n = 10\nwynik = \"\"\nwhile n > 0:\n    wynik = str(n % 2) + wynik\n    n //= 2\nprint(wynik)",
    "starter": "# Zapis binarny 10\n",
    "check": {
      "stdout": "1010"
    }
  },
  "adv": "",
  "visual": "bits",
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA",
  "trace": [
    [
      "13",
      "Reszta 1, dalej n = 6, zapis \"1\"."
    ],
    [
      "6",
      "Reszta 0, dalej n = 3, zapis \"01\"."
    ],
    [
      "3",
      "Reszta 1, dalej n = 1, zapis \"101\"."
    ],
    [
      "1",
      "Reszta 1, dalej n = 0, zapis \"1101\"."
    ]
  ],
  "deeper": "Program z przykładu zmienia wartość n podczas dzielenia. Jeżeli chcesz zachować liczbę wejściową, przed pętlą przypisz jej kopię do innej zmiennej. Dla liczb ujemnych trzeba osobno ustalić wymagany sposób zapisu."
} satisfies Lesson;
