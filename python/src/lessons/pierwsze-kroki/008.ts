import type { Lesson } from '../../lesson';

export default {
  "id": "008",
  "cat": 0,
  "title": "Dzielenie całkowite, reszta i potęgowanie",
  "goal": "Poznasz operatory //, % i ** — bardzo ważne w zadaniach.",
  "story": "Gdy masz 17 cukierków i rozdzielasz je po 5 do pudełek, otrzymasz 3 pełne pudełka i zostaną 2 cukierki. Tak właśnie działają // i % na dodatnich liczbach.",
  "steps": [
    "Operator // daje iloraz całkowity (zaokrąglenie w dół).",
    "Operator % daje resztę z dzielenia.",
    "Operator ** oznacza potęgowanie.",
    "Użyj tych operacji w praktyce: zamień minuty na godziny i minuty."
  ],
  "code": "minuty = 137\nprint(minuty // 60)\nprint(minuty % 60)\nprint(2 ** 5)",
  "output": "2\n17\n32",
  "explain": [
    "137 // 60 to 2 pełne godziny.",
    "137 % 60 to 17 pozostałych minut.",
    "2 ** 5 oznacza 2 do piątej potęgi."
  ],
  "task": {
    "title": "Godziny i minuty",
    "input": "185",
    "output": "3 godz. 5 min",
    "hint": "Wczytaj lub wpisz 185, policz iloraz i resztę z 60.",
    "harder": "Zamień 3671 sekund na godziny, minuty i sekundy.",
    "instruction": "Dla podanej liczby minut oblicz liczbę pełnych godzin i liczbę pozostałych minut. Wypisz wynik dokładnie w podanym formacie.",
    "challenge": {
      "instruction": "Zamień podaną liczbę sekund na pełne godziny, pozostałe minuty i sekundy. Wyświetl trzy wartości.",
      "input": "3671 sekund",
      "output": "1 godz. 1 min 11 sek"
    },
    "solution": "minuty = 185\ngodziny, reszta = divmod(minuty, 60)\nprint(f\"{godziny} godz. {reszta} min\")",
    "starter": "# Godziny i minuty\n",
    "check": {
      "stdout": "3 godz. 5 min"
    }
  },
  "adv": "Dla ujemnych liczb operator // zaokrągla w dół, np. -7 // 3 daje -3 — warto o tym pamiętać.",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Dla liczb nieujemnych a // b oznacza liczbę pełnych grup, a a % b — to, co zostaje. Na przykład 17 // 5 daje 3, a 17 % 5 daje 2. Przy liczbach ujemnych reguły mogą zaskoczyć: -7 // 3 to -3, a -7 % 3 to 2. Na razie ćwicz na dodatnich liczbach."
} satisfies Lesson;
