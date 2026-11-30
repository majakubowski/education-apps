import type { Lesson } from '../../lesson';

export default {
  "id": "162",
  "cat": 9,
  "title": "Zestaw praktyczny: od zadania do sprawdzonego rozwiązania",
  "goal": "Przećwiczysz pełny cykl samodzielnej pracy.",
  "story": "Na końcu kursu nie chodzi o zapamiętanie wielu wzorów, ale o dobieranie odpowiedniego narzędzia. W jednym problemie wystarczy pętla, w innym słownik albo sortowanie, a w trudniejszym dynamiczne programowanie lub graf. Umiejętność odczytania ograniczeń, postawienia hipotezy i skonstruowania testu jest ważniejsza niż zgadywanie algorytmu po słowach kluczowych.",
  "steps": [
    "Najpierw opowiedz własnymi słowami, co jest wejściem i wyjściem",
    "Zrób ręczny test",
    "Wybierz prosty algorytm, który na pewno jest poprawny",
    "Zastanów się, czy wystarczy w limicie",
    "Napisz kod, sprawdź testy i dopiero potem optymalizuj"
  ],
  "code": "a=[1,3,3,4,4,4]\nfrom collections import Counter\nile=Counter(a)\nprint(max(ile,key=ile.get))",
  "output": "4",
  "explain": [
    "Counter zlicza każde wystąpienie",
    "Liczba 4 pojawia się trzy razy, 3 dwa razy, a 1 raz",
    "max z kluczem ile.get wybiera wartość o największej liczności"
  ],
  "task": {
    "title": "Najczęstsza wartość",
    "input": "7 7 2 2 2 1",
    "output": "2",
    "hint": "Zlicz wystąpienia i wypisz najczęstszą wartość.",
    "harder": "Ustal regułę rozstrzygania remisów i ją zaimplementuj.",
    "instruction": "Wśród liczb [7,7,2,2,2,1] znajdź wartość o największej liczbie wystąpień. Wypisz samą tę wartość.",
    "challenge": {
      "instruction": "Rozszerz program: jeśli kilka wartości występuje najczęściej tak samo często, wybierz spośród nich najmniejszą liczbę. Sprawdź na podanej liście.",
      "input": "[4,4,2,2,5]",
      "output": "2"
    },
    "solution": "a=[7, 7, 2, 2, 2, 1]\nfrom collections import Counter\nile=Counter(a)\nprint(max(ile,key=ile.get))",
    "starter": "# Najczęstsza wartość\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "collections",
  "level": "OLIMPIADA",
  "deeper": "Nie wybieraj algorytmu wyłącznie na podstawie jego nazwy. Zastanów się, jaką informację musisz aktualizować: liczbę wystąpień, sumę od początku, najmniejszy koszt czy osiągalność w grafie. Od tej informacji zwykle prowadzi droga do właściwej struktury danych."
} satisfies Lesson;
