import type { Lesson } from '../../lesson';

export default {
  "id": "124",
  "cat": 7,
  "title": "Stos LIFO — ostatni dodany, pierwszy zdjęty",
  "goal": "Nauczysz się rozwiązywać problemy o odwróconej kolejności.",
  "story": "Na stos talerzy odkładasz nowy talerz na górę, więc podczas zdejmowania bierzesz ostatnio położony. To zasada LIFO (Last In, First Out — ostatni włożony, pierwszy wyjęty). W Pythonie lista nadaje się na prosty stos: append dodaje na koniec, pop usuwa ostatni. Przyda się to przy nawiasach, DFS (Depth-First Search — przeszukiwaniu w głąb grafu) i cofaniu decyzji.",
  "steps": [
    "Utwórz pustą listę",
    "Dodaj element przez append",
    "Sprawdź ostatni element przez [-1]",
    "Usuń ostatni przez pop",
    "Nie wywołuj pop na pustym stosie"
  ],
  "code": "stos=[]\nstos.append(\"A\")\nstos.append(\"B\")\nprint(stos.pop())\nprint(stos.pop())",
  "output": "B\nA",
  "explain": [
    "A trafia na stos jako pierwszy",
    "B trafia na górę",
    "Zdejmujemy najpierw B, potem A"
  ],
  "task": {
    "title": "Kolejność zdejmowania",
    "input": "1 2 3",
    "output": "3 2 1",
    "hint": "Dodaj trzy wartości do stosu, a potem je wypisz przy zdejmowaniu.",
    "harder": "Napisz obsługę poleceń PUSH i POP.",
    "instruction": "Dodaj kolejno na stos wartości 1, 2 i 3. Zdejmuj je do opróżnienia stosu, wypisując każdą zdjętą wartość, oddzieloną spacją.",
    "challenge": {
      "instruction": "Zaimplementuj dwa polecenia: PUSH x (dodaje na stos) i POP (usuwa wierzchni element i wypisuje go). Przetwórz podany ciąg instrukcji.",
      "input": "PUSH 5 / PUSH 9 / POP / POP",
      "output": "9\n5"
    },
    "solution": "stos = []\nfor x in (1, 2, 3):\n    stos.append(x)\nwynik = []\nwhile stos:\n    wynik.append(stos.pop())\nprint(*wynik)",
    "starter": "# Kolejność zdejmowania\n",
    "check": {
      "stdout": "3 2 1"
    }
  },
  "adv": "",
  "visual": "stack",
  "complexity": "append/pop na końcu listy: amortyzowane O(1)",
  "library": "",
  "level": "ALGORITHMY",
  "deeper": "Stos działa według zasady LIFO (last in, first out): element dodany jako ostatni zdejmujesz jako pierwszy. W Pythonie zwykła lista z append() i pop() doskonale nadaje się na prosty stos."
} satisfies Lesson;
