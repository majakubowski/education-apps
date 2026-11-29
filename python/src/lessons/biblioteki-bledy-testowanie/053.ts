import type { Lesson } from '../../lesson';

export default {
  "id": "053",
  "cat": 3,
  "title": "bisect: gotowe wyszukiwanie w posortowanej liście",
  "goal": "Dowiesz się, kiedy użyć bisect_left i bisect_right.",
  "story": "W szeregu ponumerowanych kart wyszukiwanie ma sens tylko wtedy, gdy karty są uporządkowane. bisect_left wskazuje miejsce pierwszego wystąpienia wartości, a bisect_right miejsce tuż za ostatnim. Różnica tych pozycji daje liczbę wystąpień. Obie funkcje stosują wyszukiwanie binarne i wymagają posortowanej listy.",
  "steps": [
    "Najpierw upewnij się, że dane są posortowane",
    "bisect_left(a,x) zwraca granicę z lewej",
    "bisect_right(a,x) zwraca granicę z prawej",
    "Różnica indeksów to liczba elementów równych x"
  ],
  "code": "from bisect import bisect_left, bisect_right\na = [1, 2, 2, 2, 5]\nprint(bisect_left(a, 2))\nprint(bisect_right(a, 2))\nprint(bisect_right(a, 2)-bisect_left(a, 2))",
  "output": "1\n4\n3",
  "explain": [
    "Dwójki są na indeksach 1, 2, 3",
    "Lewy kraniec to 1, a prawy 4 — tu zaczyna się kolejna wartość",
    "4−1=3 wystąpienia"
  ],
  "task": {
    "title": "Ile jest trójek?",
    "input": "1 3 3 4 5",
    "output": "2",
    "hint": "Użyj bisect_right - bisect_left dla 3.",
    "harder": "Znajdź liczbę elementów mniejszych niż x.",
    "instruction": "Masz posortowaną listę [1,3,3,4,5]. Korzystając z bisect_left() i bisect_right(), oblicz, ile razy występuje w niej liczba 3.",
    "challenge": {
      "instruction": "Dla posortowanej listy wypisz liczbę elementów ściśle mniejszych od wartości x, korzystając z bisect_left().",
      "input": "lista=[1,2,2,4,8], x=4",
      "output": "3"
    },
    "solution": "from bisect import bisect_left, bisect_right\na = [1, 3, 3, 4, 5]\nprint(bisect_right(a, 3) - bisect_left(a, 3))",
    "starter": "# Ile jest trójek?\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": "binary",
  "complexity": "",
  "library": "bisect",
  "level": "PRAKTYKA",
  "deeper": "Funkcja bisect_left(a, x) podaje pierwszą pozycję, na której można wstawić x do posortowanej listy, nie psując jej kolejności. bisect_right(a, x) wskazuje miejsce tuż za ostatnim takim elementem. Ich różnica daje liczbę wystąpień x. Biblioteka robi to metodą przepoławiania zakresu; pełny algorytm wyszukiwania binarnego przećwiczysz w lekcji 080.",
  "prereq": "Lista posortowana rosnąco. Działanie przepoławiania zostanie wyjaśnione szczegółowo w lekcji 080."
} satisfies Lesson;
