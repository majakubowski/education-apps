import type { Lesson } from '../../lesson';

export default {
  "id": "153",
  "title": "DP na maskach bitowych — przydzielanie zadań osobom",
  "goal": "Przedstawisz informację o wybranych elementach w jednej liczbie i wykorzystasz ją jako stan DP.",
  "story": "Wyobraź sobie trzy osoby i trzy zadania. Każda osoba ma wykonać dokładnie jedno zadanie, a wykonanie danego zadania przez określoną osobę ma swój koszt. Chcemy przydzielić zadania tak, by łączny koszt był możliwie najmniejszy. Maska bitowa zapisuje, które zadania są już zajęte, a programowanie dynamiczne (DP) przechowuje najtańszy koszt dojścia do każdej maski.",
  "steps": [
    "Dla trzech zadań mamy osiem masek, od 000 do 111.",
    "dp[mask] oznacza najmniejszy koszt przydzielenia zadań wskazanych maską pierwszym tylu osobom, ile ustawionych bitów zawiera maska.",
    "Dla każdej maski wybierz jeszcze niewykonane zadanie i spróbuj przypisać je następnej osobie.",
    "Zapisz mniejszy z dotychczasowego kosztu oraz kosztu po przydziale.",
    "Odpowiedź jest w stanie 111, gdy wszystkie zadania zostały przydzielone."
  ],
  "code": "koszt = [\n    [4, 1, 3],  # Osoba 0: koszty zadań 0, 1, 2\n    [2, 0, 5],  # Osoba 1\n    [3, 2, 2],  # Osoba 2\n]\nn = 3\nkoniec = 1 << n\nDP = [float(\"inf\")] * koniec\nDP[0] = 0\nfor maska in range(koniec):\n    osoba = maska.bit_count()\n    if osoba == n:\n        continue\n    for zadanie in range(n):\n        if not (maska & (1 << zadanie)):\n            nowa = maska | (1 << zadanie)\n            kandydat = DP[maska] + koszt[osoba][zadanie]\n            DP[nowa] = min(DP[nowa], kandydat)\nprint(DP[koniec - 1])",
  "output": "5",
  "explain": [
    "Dla maski 000 nie wybrano żadnego zadania, więc koszt wynosi 0.",
    "Każda kolejna osoba może otrzymać tylko zadanie, którego bit jest jeszcze równy 0.",
    "Najlepszy przydział ma łączny koszt 5, na przykład: osoba 0 → zadanie 1 (1), osoba 1 → zadanie 0 (2), osoba 2 → zadanie 2 (2).",
    "Ważne: maska to zbiór już wykorzystanych zadań, a nie informacja o tym, która osoba jest właśnie rozpatrywana. Jej numer otrzymujemy przez zliczenie jedynek."
  ],
  "visual": "bits",
  "library": "",
  "complexity": "O(n·2ⁿ) w pokazanej wersji",
  "code_language": "Python",
  "deeper": "Funkcja int.bit_count() liczy bity ustawione na 1, czyli w tym zadaniu liczbę przydzielonych już osób. Dla n zadań istnieje 2^n masek, a dla każdej sprawdzamy do n kandydatów, co daje O(n × 2^n) operacji w tej wersji. Nie myl tego z prostym przejściem po wszystkich maskach — tutaj każda maska przechowuje najtańszy znaleziony wynik.",
  "task": {
    "title": "Dwie osoby i dwa zadania",
    "instruction": "Zastosuj DP na maskach do macierzy kosztów dla dwóch osób: [[5,1],[2,4]]. Każda osoba ma dostać inne zadanie. Wypisz najmniejszą łączną wartość.",
    "input": "koszt = [[5, 1], [2, 4]]",
    "output": "3",
    "hint": "Każdy bit maski odpowiada jednemu zadaniu. Stan dp[mask] przechowuje najniższy koszt przydzielenia tylu zadań, ile jedynek ma maska.",
    "harder": "Jaka liczba dziesiętna odpowiada masce binarnej 1011?",
    "challenge": {
      "instruction": "Dla tej samej macierzy kosztów wypisz numery zadań przydzielone osobom 0 i 1 w optymalnym przydziale, rozdzielone spacją.",
      "input": "koszt = [[5, 1], [2, 4]]",
      "output": "1 0"
    },
    "solution": "koszt = [[5, 1], [2, 4]]\nn = len(koszt)\nkoniec = 1 << n\nDP = [float(\"inf\")] * koniec\nDP[0] = 0\nfor maska in range(koniec):\n    osoba = maska.bit_count()\n    if osoba == n:\n        continue\n    for zadanie in range(n):\n        if not (maska & (1 << zadanie)):\n            nowa = maska | (1 << zadanie)\n            kandydat = DP[maska] + koszt[osoba][zadanie]\n            DP[nowa] = min(DP[nowa], kandydat)\nprint(DP[koniec - 1])",
    "starter": "# Dwie osoby i dwa zadania\n",
    "check": {
      "stdout": "3"
    }
  },
  "cat": 8,
  "level": "OLIMPIADA",
  "adv": "",
  "sample_input": "",
  "prereq": "Lekcje 092–095: programowanie dynamiczne; lekcja 120: maski bitowe.",
  "trace": [
    [
      "000",
      "Jeszcze nikt nie otrzymał zadania: koszt 0."
    ],
    [
      "Pierwsza osoba",
      "Wybieramy jedno z zadań 0, 1, 2."
    ],
    [
      "Kolejne osoby",
      "Wybieramy tylko zadania niewskazane przez maskę."
    ],
    [
      "111",
      "Wszystkie zadania zostały rozdane. Najlepszy koszt to 5."
    ]
  ]
} satisfies Lesson;
