import type { Lesson } from '../../lesson';

export default {
  "id": "047",
  "cat": 3,
  "title": "Po co są biblioteki i co znaczy import?",
  "goal": "Zrozumiesz, jak wykorzystać gotowe narzędzia bez przepisywania ich kodu.",
  "story": "Wyobraź sobie warsztat: młotek, wiertarka i miarka są gotowymi narzędziami. Biblioteka Pythona jest podobna — zawiera sprawdzone funkcje lub typy, które importujesz wtedy, gdy są potrzebne. Moduł to pojedynczy plik z kodem; pakiet może składać się z wielu modułów. Biblioteka standardowa jest dostarczana wraz z Pythonem.",
  "steps": [
    "Najpierw ustal, jakiej operacji potrzebujesz",
    "Odszukaj moduł w dokumentacji",
    "Zaimportuj moduł, np. import math",
    "Wywołaj funkcję przez nazwę modułu: math.isqrt(17)",
    "Sprawdź, czy zadanie i regulamin pozwalają na dany moduł"
  ],
  "code": "import math\nprint(math.isqrt(17))\nprint(math.gcd(18, 30))",
  "output": "4\n6",
  "explain": [
    "math.isqrt(17) zwraca część całkowitą z pierwiastka 17, czyli 4",
    "math.gcd wylicza największy wspólny dzielnik 18 i 30",
    "Import umożliwia ponowne użycie gotowych i przetestowanych funkcji"
  ],
  "task": {
    "title": "Którego modułu użyto?",
    "input": "81",
    "output": "9",
    "hint": "Zaimportuj math i wypisz math.isqrt(81).",
    "harder": "Znajdź w dokumentacji math funkcję do obliczania silni.",
    "instruction": "Zaimportuj moduł math. Skorzystaj z funkcji math.isqrt(), aby wypisać całkowitą część pierwiastka kwadratowego z 81.",
    "challenge": {
      "instruction": "Przy użyciu funkcji math.factorial() wypisz silnię liczby 5.",
      "input": "n=5",
      "output": "120"
    },
    "solution": "import math\n\nprint(math.isqrt(81))",
    "starter": "# Którego modułu użyto?\n",
    "check": {
      "stdout": "9"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "math",
  "level": "PRAKTYKA",
  "deeper": "import math oznacza: „Chcę skorzystać z gotowych funkcji zapisanych w module math”. Moduł to plik lub część biblioteki udostępniająca kod. Aby wywołać funkcję z modułu, piszesz np. math.isqrt(17). Nie musisz sam tworzyć tej funkcji."
} satisfies Lesson;
