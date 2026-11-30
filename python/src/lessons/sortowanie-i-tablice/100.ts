import type { Lesson } from '../../lesson';

export default {
  "id": "100",
  "title": "Najdłuższy niemalejący fragment — jedno przejście",
  "goal": "Wyszukasz najdłuższy spójny fragment, w którym kolejne wartości nie maleją.",
  "story": "W ciągu [1,2,2,0,3] pierwsze trzy liczby tworzą fragment niemalejący: 1≤2≤2. Potem 0 jest mniejsze od 2, więc fragment się kończy. Nie potrzebujesz sprawdzać wszystkich fragmentów; wystarczy pamiętać długość aktualnej serii i najlepszy wynik.",
  "steps": [
    "Zacznij od długości 1, gdy lista nie jest pusta",
    "Porównuj kolejny element z poprzednim",
    "Jeśli obecny jest większy lub równy, zwiększ długość",
    "W przeciwnym razie zacznij serię długości 1 i aktualizuj rekord"
  ],
  "code": "a = [1, 2, 2, 0, 3]\nnajlepsza = teraz = 1\nfor i in range(1, len(a)):\n    teraz = teraz + 1 if a[i] >= a[i-1] else 1\n    najlepsza = max(najlepsza, teraz)\nprint(najlepsza)",
  "output": "3",
  "explain": [
    "Wartości 1,2,2 tworzą serię długości 3",
    "Przejście z 2 do 0 przerywa serię",
    "Wartości 0,3 tworzą nową serię długości 2, więc rekord nadal wynosi 3"
  ],
  "visual": "array",
  "library": "",
  "complexity": "O(n) czasu, O(1) dodatkowej pamięci",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Najdłuższy fragment",
    "instruction": "Dla listy [3,3,1,2,3,0] znajdź długość najdłuższego niemalejącego spójnego fragmentu.",
    "input": "3 3 1 2 3 0",
    "output": "3",
    "hint": "Zachowuj długość bieżącego niemalejącego fragmentu. Jeżeli kolejna liczba jest mniejsza, rozpocznij liczenie od 1.",
    "harder": "Policz długość najdłuższej serii w [5,4,3,2].",
    "challenge": {
      "instruction": "Policz długość najdłuższej serii w [5,4,3,2].",
      "input": "5 4 3 2",
      "output": "1"
    },
    "solution": "a = [3, 3, 1, 2, 3, 0]\nnajlepsza = teraz = 1\nfor i in range(1, len(a)):\n    teraz = teraz + 1 if a[i] >= a[i-1] else 1\n    najlepsza = max(najlepsza, teraz)\nprint(najlepsza)",
    "starter": "# Najdłuższy fragment\n",
    "check": {
      "stdout": "3"
    }
  },
  "cat": 5,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
