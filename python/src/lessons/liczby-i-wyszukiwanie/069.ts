import type { Lesson } from '../../lesson';

export default {
  "id": "069",
  "cat": 4,
  "title": "Brute force: sprawdź wszystkie możliwości",
  "goal": "Zobaczysz, kiedy najprostszy pomysł jest wystarczająco dobry.",
  "story": "Jeśli chcesz znaleźć dwie liczby o zadanej sumie, możesz sprawdzić wszystkie pary. To brute force — metoda siłowa. Przy 5 liczbach par jest tylko 10, ale przy 100000 już niemal pięć miliardów. Najpierw poznaj prostą metodę, potem nauczysz się ją przyspieszać.",
  "steps": [
    "Wybierz pierwszy indeks i",
    "Wybierz drugi indeks j większy od i",
    "Sprawdź każdą parę tylko raz",
    "Porównaj sumę z celem",
    "Zlicz lub wypisz spełniające warunek"
  ],
  "code": "a = [1, 4, 2, 5]\nk = 6\npary = 0\nfor i in range(len(a)):\n    for j in range(i + 1, len(a)):\n        if a[i] + a[j] == k:\n            pary += 1\nprint(pary)",
  "output": "2",
  "explain": [
    "Pary o sumie 6 to 1+5 oraz 4+2",
    "j zaczyna od i+1, więc nie liczymy tej samej pary dwa razy",
    "Dwie pętle powodują kwadratową liczbę porównań"
  ],
  "task": {
    "title": "Pary o sumie 5",
    "input": "1 2 3 4",
    "output": "2",
    "hint": "Sprawdź wszystkie pary i<j; pasują 1+4 oraz 2+3.",
    "harder": "Czy da się przyspieszyć to zadanie zbiorem?",
    "instruction": "Dla listy [1,2,3,4] sprawdź każdą parę różnych indeksów i<j. Policz, ile par ma sumę równą 5; wypisz samą liczbę par.",
    "challenge": {
      "instruction": "Napisz szybszą wersję, która dla każdej liczby szuka uzupełnienia do 5 w zbiorze wcześniej napotkanych liczb. Wypisz „TAK”, jeżeli istnieje przynajmniej jedna taka para.",
      "input": "1 2 3 4; suma docelowa=5",
      "output": "TAK"
    },
    "solution": "a = [1, 2, 3, 4]\nk = 5\npary = 0\nfor i in range(len(a)):\n    for j in range(i + 1, len(a)):\n        if a[i] + a[j] == k:\n            pary += 1\nprint(pary)",
    "starter": "# Pary o sumie 5\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "O(n²) czasu, O(1) dodatkowej pamięci",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
