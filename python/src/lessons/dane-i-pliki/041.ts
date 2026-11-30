import type { Lesson } from '../../lesson';

export default {
  "id": "041",
  "cat": 2,
  "title": "Tablice dwuwymiarowe i macierze",
  "goal": "Przejdziesz po wierszach i kolumnach siatki.",
  "story": "Mapa labiryntu, plansza gry i arkusz z komórkami to przykłady danych w dwóch wymiarach. W Pythonie możesz użyć listy wierszy, z których każdy jest kolejną listą.",
  "steps": [
    "macierz[w][k] oznacza wiersz w i kolumnę k",
    "Licz wiersze przez len(macierz)",
    "Przejdź pętlą po wierszach i kolejno po elementach",
    "Nie używaj [[0]*m]*n do niezależnych modyfikowanych wierszy"
  ],
  "code": "m = [[1, 2], [3, 4]]\nprint(m[1][0])\nfor wiersz in m:\n    print(sum(wiersz))",
  "output": "3\n3\n7",
  "explain": [
    "m[1] to drugi wiersz [3,4]",
    "m[1][0] to pierwszy element tego wiersza",
    "Dwie pętle umożliwiają przejrzenie całej planszy"
  ],
  "task": {
    "title": "Dla [[2,1],[4,3]] wypisz sumy wierszy",
    "input": "2 1 / 4 3",
    "output": "3\n7",
    "hint": "Nie używaj [[0]*m]*n do niezależnych modyfikowanych wierszy",
    "harder": "W siatce 3×3 pozycja [2][2] to prawy dolny róg",
    "instruction": "Utwórz macierz [[2,1],[4,3]]. Oblicz sumy każdego wiersza i wypisz je po jednej w wierszu.",
    "challenge": {
      "instruction": "Utwórz macierz 3×3 zawierającą liczby od 1 do 9 zapisane wierszami. Wypisz element w prawym dolnym rogu (indeks [2][2]).",
      "input": "[[1,2,3],[4,5,6],[7,8,9]]",
      "output": "9"
    },
    "solution": "m = [[2, 1], [4, 3]]\nfor wiersz in m:\n    print(sum(wiersz))",
    "starter": "# Dla [[2,1],[4,3]] wypisz sumy wierszy\n",
    "check": {
      "stdout": "3\n7"
    }
  },
  "adv": "",
  "visual": "matrix",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Tablica dwuwymiarowa to lista wierszy. Odczyt plansza[1][2] oznacza: weź drugi wiersz (indeks 1), a następnie trzeci element tego wiersza (indeks 2). Dla macierzy prostokątnej wszystkie wiersze powinny mieć taką samą długość."
} satisfies Lesson;
