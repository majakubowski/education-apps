import type { Lesson } from '../../lesson';

export default {
  "id": "105",
  "cat": 5,
  "title": "Algorytm Kadane’a: maksymalna suma fragmentu",
  "goal": "Znajdziesz najlepszy spójny odcinek, nawet gdy występują wartości ujemne.",
  "story": "Jeśli każdego dnia zyskujesz lub tracisz punkty, chcesz wybrać ciąg kolejnych dni o największej sumie. Po zobaczeniu nowej liczby pytasz: lepiej rozpocząć nowy fragment właśnie tutaj, czy przedłużyć poprzedni? Zapamiętujesz najlepszą sumę fragmentu kończącego się w bieżącej pozycji oraz globalne maksimum.",
  "steps": [
    "Zacznij od pierwszej wartości, bo wszystkie mogą być ujemne",
    "Dla kolejnego x oblicz max(x, bieżąca+x)",
    "Zaktualizuj najlepszy wynik",
    "Powtarzaj do końca listy"
  ],
  "code": "a=[-2,3,-1,4,-5]\nteraz=best=a[0]\nfor x in a[1:]:\n    teraz=max(x,teraz+x)\n    best=max(best,teraz)\nprint(best)",
  "output": "6",
  "explain": [
    "Segment [3,-1,4] ma sumę 6",
    "Gdy wcześniejsza suma jest ujemna, lepiej zacząć od nowej liczby",
    "Globalny rekord zapisuje najlepszy znaleziony fragment"
  ],
  "task": {
    "title": "Najlepszy odcinek",
    "input": "-4 5 -2 6 -10",
    "output": "9",
    "hint": "Najlepszy spójny fragment to [5,-2,6].",
    "harder": "Zwróć indeksy początku i końca najlepszego odcinka.",
    "instruction": "Dla listy [-4,5,-2,6,-10] znajdź maksymalną sumę niepustego spójnego fragmentu. Skorzystaj z algorytmu Kadane’a i wypisz wynik.",
    "challenge": {
      "instruction": "Rozszerz algorytm Kadane’a tak, aby dla podanej listy wypisać też indeks początku i końca najlepszego fragmentu (oba włącznie).",
      "input": "[-4,5,-2,6,-10]",
      "output": "1 3"
    },
    "solution": "a=[-4, 5, -2, 6, -10]\nteraz=best=a[0]\nfor x in a[1:]:\n    teraz=max(x,teraz+x)\n    best=max(best,teraz)\nprint(best)",
    "starter": "# Najlepszy odcinek\n",
    "check": {
      "stdout": "9"
    }
  },
  "adv": "",
  "visual": "array",
  "complexity": "O(n) czasu, O(1) pamięci",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
