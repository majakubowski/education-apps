import type { Lesson } from '../../lesson';

export default {
  "id": "141",
  "title": "Lazy propagation — odroczone aktualizacje drzewa przedziałowego",
  "goal": "Zrozumiesz, jak odroczyć zmianę wartości w drzewie przedziałowym.",
  "story": "Gdy 1000 pracowników dostaje premię 5 punktów, nie zawsze opłaca się poprawiać tysiąc osobnych wartości. W drzewie przedziałowym możemy zapisać informację „dodaj 5 całemu temu fragmentowi” i rozdzielić ją do dzieci dopiero wtedy, gdy będzie to potrzebne. Tak działa leniwa propagacja, czyli lazy propagation.",
  "steps": [
    "Każdy węzeł drzewa przechowuje sumę swojego przedziału",
    "Aktualizując cały węzeł, zwiększ sumę o przyrost razy długość przedziału",
    "Zapisz oczekujący przyrost w znaczniku lazy",
    "Przed zejściem do dzieci przekaż im niezałatwione aktualizacje"
  ],
  "code": "a = [2, 4, 1, 3]\nn = len(a)\ndrzewo = [0] * (4 * n)\nlazy = [0] * (4 * n)\n\ndef zbuduj(v, lewy, prawy):\n    if lewy == prawy:\n        drzewo[v] = a[lewy]\n        return\n    srodek = (lewy + prawy) // 2\n    zbuduj(2 * v, lewy, srodek)\n    zbuduj(2 * v + 1, srodek + 1, prawy)\n    drzewo[v] = drzewo[2 * v] + drzewo[2 * v + 1]\n\ndef zastosuj(v, lewy, prawy, wartosc):\n    drzewo[v] += (prawy - lewy + 1) * wartosc\n    lazy[v] += wartosc\n\ndef przekaz(v, lewy, prawy):\n    if lazy[v] == 0 or lewy == prawy:\n        return\n    srodek = (lewy + prawy) // 2\n    zastosuj(2 * v, lewy, srodek, lazy[v])\n    zastosuj(2 * v + 1, srodek + 1, prawy, lazy[v])\n    lazy[v] = 0\n\ndef dodaj(v, lewy, prawy, od, do, wartosc):\n    if do < lewy or prawy < od:\n        return\n    if od <= lewy and prawy <= do:\n        zastosuj(v, lewy, prawy, wartosc)\n        return\n    przekaz(v, lewy, prawy)\n    srodek = (lewy + prawy) // 2\n    dodaj(2 * v, lewy, srodek, od, do, wartosc)\n    dodaj(2 * v + 1, srodek + 1, prawy, od, do, wartosc)\n    drzewo[v] = drzewo[2 * v] + drzewo[2 * v + 1]\n\nzbuduj(1, 0, n - 1)\ndodaj(1, 0, n - 1, 1, 3, 5)\nprint(drzewo[1])",
  "output": "25",
  "explain": [
    "Na początku suma czterech liczb to 10.",
    "Operacja dodaj(...) zwiększa wartości na indeksach 1–3 o 5, czyli łącznie o 15.",
    "Gdy cały przedział węzła mieści się w aktualizowanym zakresie, zastosuj(...) zmienia jego sumę i zapisuje oczekujący przyrost w lazy.",
    "przekaz(...) przenosi odroczony przyrost do dzieci dopiero wtedy, gdy algorytm musi wejść głębiej."
  ],
  "visual": "tree",
  "library": "",
  "complexity": "Drzewo z poprawną lazy propagation: O(log n) na aktualizację i zapytanie",
  "code_language": "Python",
  "deeper": "To pełna, lecz już dość długa implementacja aktualizacji przedziałowej z odroczonym propagowaniem i przechowywaniem sum. Czytaj ją w tej kolejności: zbuduj → zastosuj → przekaz → dodaj. Nie trzeba uczyć się wszystkich funkcji jednocześnie. W tej wersji wynik po aktualizacji odczytujemy bezpośrednio z korzenia drzewa[1].",
  "task": {
    "title": "Ręczne sprawdzenie",
    "instruction": "Użyj drzewa przedziałowego z lazy propagation z przykładu. Zmień aktualizację tak, aby dla listy [2,4,1,3] dodać 2 do indeksów 0..2 włącznie. Wypisz sumę w korzeniu drzewa.",
    "input": "[2,4,1,3], +2 dla 0..2",
    "output": "16",
    "hint": "Najpierw zbuduj drzewo. Następnie wywołaj dodaj(...) dla całego wybranego przedziału i odczytaj sumę z korzenia.",
    "harder": "Dla [1,1,1,1] wykonaj aktualizację +3 na całym zakresie i wypisz sumę.",
    "challenge": {
      "instruction": "Zmień dane początkowe na [1,1,1,1]. Za pomocą tej samej funkcji dodaj 3 do wszystkich czterech pozycji. Wypisz łączną sumę z korzenia drzewa.",
      "input": "[1,1,1,1], aktualizacja +3 dla indeksów 0..3",
      "output": "16"
    },
    "solution": "a = [2, 4, 1, 3]\nn = len(a)\ndrzewo = [0] * (4 * n)\nlazy = [0] * (4 * n)\n\ndef zbuduj(v, lewy, prawy):\n    if lewy == prawy:\n        drzewo[v] = a[lewy]\n        return\n    srodek = (lewy + prawy) // 2\n    zbuduj(2 * v, lewy, srodek)\n    zbuduj(2 * v + 1, srodek + 1, prawy)\n    drzewo[v] = drzewo[2 * v] + drzewo[2 * v + 1]\n\ndef zastosuj(v, lewy, prawy, wartosc):\n    drzewo[v] += (prawy - lewy + 1) * wartosc\n    lazy[v] += wartosc\n\ndef przekaz(v, lewy, prawy):\n    if lazy[v] == 0 or lewy == prawy:\n        return\n    srodek = (lewy + prawy) // 2\n    zastosuj(2 * v, lewy, srodek, lazy[v])\n    zastosuj(2 * v + 1, srodek + 1, prawy, lazy[v])\n    lazy[v] = 0\n\ndef dodaj(v, lewy, prawy, od, do, wartosc):\n    if do < lewy or prawy < od:\n        return\n    if od <= lewy and prawy <= do:\n        zastosuj(v, lewy, prawy, wartosc)\n        return\n    przekaz(v, lewy, prawy)\n    srodek = (lewy + prawy) // 2\n    dodaj(2 * v, lewy, srodek, od, do, wartosc)\n    dodaj(2 * v + 1, srodek + 1, prawy, od, do, wartosc)\n    drzewo[v] = drzewo[2 * v] + drzewo[2 * v + 1]\n\nzbuduj(1, 0, n - 1)\ndodaj(1, 0, n - 1, 0, 2, 2)\nprint(drzewo[1])",
    "starter": "# Ręczne sprawdzenie\n",
    "check": {
      "stdout": "16"
    }
  },
  "cat": 7,
  "level": "ALGORITHMY",
  "adv": "",
  "sample_input": "",
  "prereq": "Lekcje 110–111: drzewa przechowujące sumy przedziałów.",
  "trace": [
    [
      "Przed zmianą",
      "a = [2,4,1,3], łączna suma to 10."
    ],
    [
      "Aktualizacja",
      "Dodajemy 5 do pozycji 1, 2 i 3."
    ],
    [
      "Wpływ na sumę",
      "Suma rośnie o 3 × 5 = 15."
    ],
    [
      "Korzeń drzewa",
      "drzewo[1] = 10 + 15 = 25."
    ]
  ]
} satisfies Lesson;
