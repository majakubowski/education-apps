import type { Lesson } from '../../lesson';

export default {
  "id": "066",
  "title": "Specyfikacja, pseudokod i niezmiennik pętli",
  "goal": "Opiszesz rozwiązanie tak, aby można było uzasadnić jego poprawność.",
  "story": "Zanim napiszesz program, ustal, jakie dane otrzymujesz i jak ma wyglądać wynik. Pseudokod to opis algorytmu podobny do programu, ale niezależny od jednego języka. Niezmiennik pętli to zdanie, które pozostaje prawdziwe po każdej iteracji — pomaga dowieść, że algorytm nie gubi danych.",
  "steps": [
    "Specyfikacja: wejście — lista liczb, wyjście — największa liczba",
    "Pseudokod: ustaw maksimum na pierwszy element, potem porównuj kolejne",
    "Niezmiennik: po i przebiegach maksimum to największa wartość spośród obejrzanych elementów",
    "Po ostatnim przebiegu obejrzano wszystkie liczby, więc rezultat jest poprawny"
  ],
  "code": "liczby = [3, 8, 2]\nmaksimum = liczby[0]\nfor x in liczby[1:]:\n    maksimum = max(maksimum, x)\nprint(maksimum)",
  "output": "8",
  "explain": [
    "Na początku maksimum dotyczy obejrzanego pierwszego elementu",
    "Po obejrzeniu 8 maksimum rośnie do 8",
    "Po obejrzeniu 2 nie spada; niezmiennik nadal jest prawdziwy"
  ],
  "visual": "",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Wypisz minimum",
    "instruction": "Dla listy [9,4,7] napisz algorytm znajdujący minimum w jednym przejściu, a obok opisz niezmiennik pętli. Wypisz minimum.",
    "input": "[9,4,7]",
    "output": "4",
    "hint": "Specyfikacja: wejście — lista liczb, wyjście — największa liczba. Następnie zastosuj tę samą zasadę do liczb lub napisów podanych w ćwiczeniu.",
    "harder": "Zapisz pseudokod algorytmu zliczającego elementy większe niż 5. Dla [2,7,8,1] wypisz ich liczbę.",
    "challenge": {
      "instruction": "Zapisz pseudokod algorytmu zliczającego elementy większe niż 5. Dla [2,7,8,1] wypisz ich liczbę.",
      "input": "[2,7,8,1]",
      "output": "2"
    },
    "solution": "liczby = [9, 4, 7]\nminimum = liczby[0]\nfor x in liczby[1:]:\n    # minimum to najmniejsza z dotąd przejrzanych liczb.\n    minimum = min(minimum, x)\nprint(minimum)",
    "starter": "# Wypisz minimum\n",
    "check": {
      "stdout": "4"
    }
  },
  "cat": 4,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
