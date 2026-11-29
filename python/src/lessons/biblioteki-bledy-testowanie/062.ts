import type { Lesson } from '../../lesson';

export default {
  "id": "062",
  "cat": 3,
  "title": "Debugowanie krok po kroku i wartości pośrednie",
  "goal": "Nauczysz się znajdować błąd zamiast zgadywać, gdzie jest.",
  "story": "Gdy otrzymasz zły wynik, najskuteczniej odtworzyć przebieg programu: jak zmieniały się wartości po każdej iteracji? Debugger pozwala zatrzymać kod przy wybranej linii, obejrzeć zmienne i przejść do następnej instrukcji. Alternatywnie można chwilowo dodać print — ale diagnostykę usuń z końcowego rozwiązania konkursowego.",
  "steps": [
    "Najpierw przygotuj mały test z ręcznie znanym wynikiem",
    "Ustaw punkt przerwania przed podejrzaną pętlą",
    "Przejdź instrukcję po instrukcji i obejrzyj zmienne",
    "Zidentyfikuj pierwszy moment rozbieżności",
    "Usuń dodatkowe print z ostatecznego programu"
  ],
  "code": "suma = 0\nfor x in [2, 3, 4]:\n    suma += x\n    print(\"Po dodaniu\", x, \"jest\", suma)",
  "output": "Po dodaniu 2 jest 2\nPo dodaniu 3 jest 5\nPo dodaniu 4 jest 9",
  "explain": [
    "Po pierwszym obiegu suma=2",
    "Po drugim suma=5",
    "Po trzecim suma=9, więc można sprawdzić każdy krok"
  ],
  "task": {
    "title": "Znajdź błędną sumę",
    "input": "2 3 4",
    "output": "9",
    "hint": "Wypisz wszystkie pośrednie wartości sumy i znajdź moment ewentualnej pomyłki.",
    "harder": "Sprawdź debugger w IDE na programie z while.",
    "instruction": "Zsumuj w pętli liczby 2, 3 i 4. Po każdej iteracji obejrzyj wartość zmiennej suma w debuggerze (lub na pomocniczym wydruku), a na końcu wypisz jako wynik programu tylko ostateczną sumę.",
    "challenge": {
      "instruction": "W programie z pętlą while startującą od 3 i zmniejszającą licznik o 1 po każdym przebiegu zaobserwuj wartości licznika. Zapisz kolejność trzech wartości wypisywanych przed zmianą licznika.",
      "input": "początkowy licznik=3; while licznik>0",
      "output": "3\n2\n1"
    },
    "solution": "suma = 0\nfor x in [2, 3, 4]:\n    suma += x\nprint(suma)",
    "starter": "# Znajdź błędną sumę\n",
    "check": {
      "stdout": "9"
    }
  },
  "adv": "",
  "visual": "accumulator",
  "complexity": "",
  "library": "",
  "level": "PRAKTYKA",
  "deeper": "Debugowanie to sprawdzanie, co dzieje się z wartościami podczas wykonywania programu. Zamiast zgadywać, wypisuj zmienne po każdym przebiegu pętli. Gdy już potrafisz to robić, warto poznać debugger z możliwością zatrzymywania kodu na wybranej linii."
} satisfies Lesson;
