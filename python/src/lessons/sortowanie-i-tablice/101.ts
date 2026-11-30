import type { Lesson } from '../../lesson';

export default {
  "id": "101",
  "title": "Zliczanie sum prefiksowych słownikiem",
  "goal": "Policzysz, ile spójnych fragmentów ma zadaną sumę, bez sprawdzania każdej pary granic.",
  "story": "Jeśli znasz sumę elementów od początku do każdej pozycji, suma fragmentu to różnica dwóch prefiksów. Aby fragment dawał K, wcześniejszy prefiks musi być równy obecnemu minus K. Słownik pozwala szybko policzyć, ile razy widzieliśmy taką wartość wcześniej.",
  "steps": [
    "Ustaw licznik prefiksu 0 na 1 — oznacza pusty początek",
    "Dodawaj kolejne wartości do bieżącego prefiksu",
    "Dolicz, ile razy wcześniej widziałeś prefiks równy obecny−K",
    "Dopiero potem zwiększ licznik bieżącego prefiksu"
  ],
  "code": "a = [1, 2, 1, 2]\nk = 3\nseen = {0: 1}\npref = wynik = 0\nfor x in a:\n    pref += x\n    wynik += seen.get(pref-k, 0)\n    seen[pref] = seen.get(pref, 0)+1\nprint(wynik)",
  "output": "3",
  "explain": [
    "Suma 3 pojawia się w fragmentach [1,2], [2,1] i [1,2]",
    "Słownik liczy poprzednie prefiksy, nie same elementy",
    "Wartości ujemne również mogą występować — metoda nadal działa"
  ],
  "visual": "",
  "library": "",
  "complexity": "Średnio O(n) czasu, O(n) pamięci",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Ile fragmentów sumuje się do 3?",
    "instruction": "Dla listy [1,1,1,1] policz liczbę spójnych fragmentów o sumie 2.",
    "input": "1 1 1 1, K=2",
    "output": "3",
    "hint": "Dla każdej sumy prefiksowej sprawdź, ile razy wystąpiła wcześniej suma pomniejszona o szukaną wartość.",
    "harder": "Dla [2,-1,2] policz fragmenty o sumie 3.",
    "challenge": {
      "instruction": "Dla [2,-1,2] policz fragmenty o sumie 3.",
      "input": "2 -1 2, K=3",
      "output": "1"
    },
    "solution": "a = [1, 1, 1, 1]\nk = 2\nseen = {0: 1}\npref = wynik = 0\nfor x in a:\n    pref += x\n    wynik += seen.get(pref-k, 0)\n    seen[pref] = seen.get(pref, 0)+1\nprint(wynik)",
    "starter": "# Ile fragmentów sumuje się do 3?\n",
    "check": {
      "stdout": "3"
    }
  },
  "cat": 5,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
