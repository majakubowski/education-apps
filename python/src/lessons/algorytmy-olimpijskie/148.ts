import type { Lesson } from '../../lesson';

export default {
  "id": "148",
  "title": "Maksymalny przepływ — szukanie ścieżek powiększających",
  "goal": "Poznasz podstawową ideę maksymalnego przepływu przez sieć o ograniczonych przepustowościach.",
  "story": "Mamy sieć rurociągów lub połączeń internetowych. Każda krawędź ma maksymalną przepustowość, np. 3 jednostki na sekundę. Pytamy, ile łącznie można przesłać od źródła do ujścia. Kluczowe jest znalezienie tras, którymi da się dosłać kolejną porcję, i aktualizowanie wolnych przepustowości.",
  "steps": [
    "Ustal źródło, ujście i przepustowości",
    "Znajdź ścieżkę od źródła do ujścia, na której są jeszcze wolne miejsca",
    "Dodaj do przepływu najmniejszą przepustowość na ścieżce",
    "Zmniejsz dostępne przepustowości i uwzględnij możliwość cofania przepływu",
    "Kończ, gdy nie ma kolejnej ścieżki powiększającej"
  ],
  "code": "from collections import deque\n\n# Wierzchołki: 0 = źródło, 3 = ujście.\n# Dwie ścieżki: 0→1→3 i 0→2→3.\npojemnosc = [\n    [0, 3, 2, 0],\n    [0, 0, 0, 3],\n    [0, 0, 0, 2],\n    [0, 0, 0, 0],\n]\n\ndef maksymalny_przeplyw(siec, zrodlo, ujscie):\n    n = len(siec)\n    reszta = [wiersz[:] for wiersz in siec]\n    wynik = 0\n    while True:\n        rodzic = [-1] * n\n        rodzic[zrodlo] = zrodlo\n        kolejka = deque([zrodlo])\n        while kolejka and rodzic[ujscie] == -1:\n            u = kolejka.popleft()\n            for v in range(n):\n                if rodzic[v] == -1 and reszta[u][v] > 0:\n                    rodzic[v] = u\n                    kolejka.append(v)\n        if rodzic[ujscie] == -1:\n            break\n        v = ujscie\n        ile = float(\"inf\")\n        while v != zrodlo:\n            u = rodzic[v]\n            ile = min(ile, reszta[u][v])\n            v = u\n        v = ujscie\n        while v != zrodlo:\n            u = rodzic[v]\n            reszta[u][v] -= ile\n            reszta[v][u] += ile\n            v = u\n        wynik += ile\n    return wynik\n\nprint(maksymalny_przeplyw(pojemnosc, 0, 3))",
  "output": "5",
  "explain": [
    "BFS (przeszukiwanie wszerz) znajduje drogę ze źródła do ujścia, na której pozostała przepustowość.",
    "Najmniejsza przepustowość na znalezionej ścieżce ogranicza, ile przepływu można jeszcze dodać.",
    "Zmniejszamy wolną przepustowość w przód i zwiększamy wstecz — to pozwala później wycofać wcześniejszą decyzję.",
    "Gdy żadna ścieżka powiększająca nie istnieje, zwracamy łączną wartość przepływu. Dla tej sieci jest to 3 + 2 = 5."
  ],
  "visual": "graph",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "Jest to algorytm Edmondsa–Karpa — wariant metody Forda–Fulkersona, który znajduje ścieżki powiększające przy użyciu BFS. Kod jest dłuższy, ponieważ pokazuje również graf resztowy i krawędzie odwrotne. Na pierwszym czytaniu skup się na dwóch ścieżkach i wyniku 5; potem prześledź aktualizowanie macierzy reszta.",
  "task": {
    "title": "Dwie niezależne trasy",
    "instruction": "Zmień macierz sieci z przykładu tak, aby krawędzie 0→1 i 1→3 miały przepustowość 4, a 0→2 i 2→3 miały przepustowość 6. Uruchom funkcję maksymalny_przeplyw i wypisz wynik.",
    "input": "trasy 4 i 6",
    "output": "10",
    "hint": "Narysuj obie niezależne ścieżki źródło–ujście. W algorytmie zmieniaj przepustowości odpowiednich krawędzi, a nie wynik wypisywany na sztywno.",
    "harder": "Trasy mają przepustowości 2 i 3, ale obie przechodzą przez wspólną krawędź o przepustowości 4. Podaj maksymalny przepływ.",
    "challenge": {
      "instruction": "Utwórz sieć ze źródłem 0, pośrednimi węzłami 1 i 2, wspólnym węzłem 3 oraz ujściem 4. Krawędzie 0→1→3 mają przepustowość 2, 0→2→3 mają przepustowość 3, a 3→4 ma przepustowość 4. Oblicz maksymalny przepływ algorytmem z lekcji.",
      "input": "0→1 (2), 1→3 (2), 0→2 (3), 2→3 (3), 3→4 (4)",
      "output": "4"
    },
    "solution": "from collections import deque\n\n# Wierzchołki: 0 = źródło, 3 = ujście.\n# Dwie ścieżki: 0→1→3 i 0→2→3.\npojemnosc = [\n    [0, 4, 6, 0],\n    [0, 0, 0, 4],\n    [0, 0, 0, 6],\n    [0, 0, 0, 0],\n]\n\ndef maksymalny_przeplyw(siec, zrodlo, ujscie):\n    n = len(siec)\n    reszta = [wiersz[:] for wiersz in siec]\n    wynik = 0\n    while True:\n        rodzic = [-1] * n\n        rodzic[zrodlo] = zrodlo\n        kolejka = deque([zrodlo])\n        while kolejka and rodzic[ujscie] == -1:\n            u = kolejka.popleft()\n            for v in range(n):\n                if rodzic[v] == -1 and reszta[u][v] > 0:\n                    rodzic[v] = u\n                    kolejka.append(v)\n        if rodzic[ujscie] == -1:\n            break\n        v = ujscie\n        ile = float(\"inf\")\n        while v != zrodlo:\n            u = rodzic[v]\n            ile = min(ile, reszta[u][v])\n            v = u\n        v = ujscie\n        while v != zrodlo:\n            u = rodzic[v]\n            reszta[u][v] -= ile\n            reszta[v][u] += ile\n            v = u\n        wynik += ile\n    return wynik\n\nprint(maksymalny_przeplyw(pojemnosc, 0, 3))",
    "starter": "# Dwie niezależne trasy\n",
    "check": {
      "stdout": "10"
    }
  },
  "cat": 8,
  "level": "OLIMPIADA",
  "adv": "",
  "sample_input": "",
  "prereq": "Lekcje 101–105: graf, BFS i kolejka; lekcja 034: tablica dwuwymiarowa.",
  "trace": [
    [
      "Ścieżka 0→1→3",
      "Można przesłać 3 jednostki."
    ],
    [
      "Ścieżka 0→2→3",
      "Można przesłać jeszcze 2 jednostki."
    ],
    [
      "Brak drogi",
      "Nie ma kolejnej ścieżki z dodatnią wolną przepustowością."
    ],
    [
      "Wynik",
      "Maksymalny przepływ wynosi 5."
    ]
  ]
} satisfies Lesson;
