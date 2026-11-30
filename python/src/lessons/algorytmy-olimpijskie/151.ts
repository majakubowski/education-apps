import type { Lesson } from '../../lesson';

export default {
  "id": "151",
  "cat": 8,
  "title": "Hash tekstu: porównuj fragmenty po wartościach skrótu",
  "goal": "Zrozumiesz szybkie porównywanie podnapisów i ryzyko kolizji.",
  "story": "Wyobraź sobie, że każdy fragment tekstu otrzymuje krótki liczbowy odcisk palca. Jeśli dwa odciski różnią się, fragmenty na pewno się różnią; jeśli są równe, zwykle są takie same, ale może wystąpić kolizja. Rolling hash oblicza skróty przedziałów za pomocą sum prefiksowych ważonych potęgami podstawy.",
  "steps": [
    "Wybierz podstawę i moduł",
    "Oblicz potęgi podstawy oraz prefiksy hasha",
    "Wyznacz hash [l,r) ze wzoru na różnicę prefiksów",
    "Porównuj hashe fragmentów o tej samej długości",
    "Pamiętaj o kolizjach"
  ],
  "code": "s = 'ababa'\np = 31\nmod = 1000000007\nh = [0]\npot = [1]\nfor c in s:\n    h.append((h[-1] * p + ord(c)) % mod)\n    pot.append(pot[-1] * p % mod)\n\ndef hash_fragment(l, r):\n    return (h[r] - h[l] * pot[r - l]) % mod\nprint(hash_fragment(0, 2) == hash_fragment(2, 4))",
  "output": "True",
  "explain": [
    "Fragment [0,2) to \"ab\"",
    "Fragment [2,4) też to \"ab\"",
    "Ich hashe są równe, więc porównanie zwraca True"
  ],
  "task": {
    "title": "Porównanie fragmentów",
    "input": "abab",
    "output": "True",
    "hint": "Porównaj fragmenty [0,2) i [2,4).",
    "harder": "Sprawdź kolizje dla małego modułu.",
    "instruction": "Dla napisu „abab” porównaj hasze fragmentów o indeksach [0,2) i [2,4). Wypisz True, jeżeli skróty są równe, w przeciwnym razie False.",
    "challenge": {
      "instruction": "Użyj bardzo małego modułu, aby znaleźć kolizję prostego haszowania wielomianowego (dwa różne napisy dają ten sam skrót). Wypisz skróty obu napisów oraz True, jeśli są równe.",
      "input": "hash h=(kod pierwszej litery × 2 + kod drugiej) mod 5; napisy \"aa\" i \"af\"",
      "output": "1 1\nTrue"
    },
    "solution": "s = 'abab'\np = 31\nmod = 1000000007\nh = [0]\npot = [1]\nfor c in s:\n    h.append((h[-1] * p + ord(c)) % mod)\n    pot.append(pot[-1] * p % mod)\n\ndef hash_fragment(l, r):\n    return (h[r] - h[l] * pot[r - l]) % mod\nprint(hash_fragment(0, 2) == hash_fragment(2, 4))",
    "starter": "# Porównanie fragmentów\n",
    "check": {
      "stdout": "True"
    }
  },
  "adv": "",
  "visual": "string",
  "complexity": "O(n) przygotowania, O(1) zapytania; ryzyko kolizji",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "Hash fragmentu tekstu jest krótką liczbą obliczoną z jego znaków. Równe fragmenty zawsze mają ten sam poprawnie obliczony hash, ale różne fragmenty mogą przypadkowo mieć taki sam wynik (kolizja). Dlatego sam hash nie daje stuprocentowej gwarancji równości napisów."
} satisfies Lesson;
