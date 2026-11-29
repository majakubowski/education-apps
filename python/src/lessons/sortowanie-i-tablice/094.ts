import type { Lesson } from '../../lesson';

export default {
  "id": "094",
  "cat": 5,
  "title": "Quick Sort: podział względem elementu osiowego",
  "goal": "Poznasz intuicję partycjonowania tablicy.",
  "story": "Zamiast od razu układać wszystkie liczby, wybieramy jedną jako punkt odniesienia, czyli pivot. Mniejsze elementy przenosimy na lewo, a większe lub równe na prawo. Potem powtarzamy to w obu częściach. To Quick Sort — w praktyce bardzo użyteczna strategia, choć pechowe wybory pivota mogą spowolnić ją do O(n²).",
  "steps": [
    "Wybierz pivot z listy",
    "Oddziel elementy mniejsze od pivota",
    "Oddziel elementy większe lub równe",
    "Posortuj mniejsze części rekurencyjnie",
    "Złóż wynik lewa + pivot + prawa"
  ],
  "code": "def quick(a):\n    if len(a)<2: return a\n    pivot = a[0]\n    lewe = [x for x in a[1:] if x<pivot]\n    prawe = [x for x in a[1:] if x>=pivot]\n    return quick(lewe)+[pivot]+quick(prawe)\nprint(quick([3,1,4,2]))",
  "output": "[1, 2, 3, 4]",
  "explain": [
    "Pivot 3 dzieli dane na [1,2] i [4]",
    "Małe fragmenty sortują się rekurencyjnie",
    "Złożenie daje [1,2,3,4]"
  ],
  "task": {
    "title": "Quick Sort",
    "input": "5 2 5 1",
    "output": "1 2 5 5",
    "hint": "Użyj list składanych dla elementów po obu stronach pivota.",
    "harder": "Zastanów się, dlaczego zawsze pierwszy pivot jest złym wyborem dla posortowanej listy.",
    "instruction": "Posortuj rosnąco listę [5,2,5,1] za pomocą Quick Sort z podziałem na elementy mniejsze, równe i większe od wybranego pivota.",
    "challenge": {
      "instruction": "Dla klasycznej wersji Quick Sort, która zawsze wybiera pierwszy element jako pivot, prześledź podział posortowanej listy [1,2,3,4,5]. Policz, ile kolejno wybranych pivotów trzeba przetworzyć, zanim zostanie lista długości 1.",
      "input": "[1,2,3,4,5]",
      "output": "4"
    },
    "solution": "def quick(a):\n    if len(a) < 2:\n        return a\n    pivot = a[0]\n    mniejsze = [x for x in a if x < pivot]\n    rowne = [x for x in a if x == pivot]\n    wieksze = [x for x in a if x > pivot]\n    return quick(mniejsze) + rowne + quick(wieksze)\n\nprint(*quick([5, 2, 5, 1]))",
    "starter": "# Quick Sort\n",
    "check": {
      "stdout": "1 2 5 5"
    }
  },
  "adv": "",
  "visual": "partition",
  "complexity": "Średnio O(n log n); w najgorszym przypadku O(n²)",
  "library": "",
  "level": "PRAKTYKA",
  "prereq": "Lekcja 022a: rekurencja; lekcje 023–026: listy i wycinki.",
  "deeper": "Pivot to wybrany element, względem którego rozdzielamy dane. Dla powtarzających się liczb warto utworzyć trzy grupy: mniejsze, równe oraz większe od pivota. Wersja z listami pomocniczymi jest łatwa do nauczenia się, ale zużywa dodatkową pamięć i przy niefortunnym pivocie może działać w czasie O(n²)."
} satisfies Lesson;
