import type { Lesson } from '../../lesson';

export default {
  "id": "051",
  "cat": 3,
  "title": "collections.defaultdict: wartości domyślne",
  "goal": "Uprościsz grupowanie danych w słowniku.",
  "story": "Chcemy przydzielić uczestników do grup A i B. Zwykły dict wymaga sprawdzenia, czy lista grupy istnieje. defaultdict(list) tworzy pustą listę przy pierwszym użyciu nowego klucza. Podobnie defaultdict(int) nadaje domyślną wartość zero.",
  "steps": [
    "Wybierz typ wartości, np. list lub int",
    "Utwórz defaultdict(list)",
    "Dodaj element przez groups[klucz].append(wartość)",
    "Odczyt klucza tworzy wpis, jeśli go nie było"
  ],
  "code": "from collections import defaultdict\ngrupy = defaultdict(list)\nfor klucz, imie in [(\"A\", \"Ala\"), (\"B\", \"Ola\"), (\"A\", \"Jan\")]:\n    grupy[klucz].append(imie)\nprint(grupy[\"A\"])",
  "output": "['Ala', 'Jan']",
  "explain": [
    "Grupa A powstaje automatycznie przy pierwszym dopisaniu",
    "Późniejszy Jan trafia do istniejącej listy",
    "Nie musieliśmy sprawdzać, czy klucz A istnieje"
  ],
  "task": {
    "title": "Grupowanie ocen",
    "input": "A:4 B:5 A:3",
    "output": "[4, 3]",
    "hint": "Zgrupuj liczby w defaultdict(list) i wypisz wartości dla A.",
    "harder": "Zbuduj słownik liczby uczniów w każdej grupie.",
    "instruction": "Masz trzy pary grupa:ocena. Dodawaj oceny do defaultdict(list), a następnie wypisz listę ocen grupy A.",
    "challenge": {
      "instruction": "Dla podanych grup A, B, A zlicz liczbę uczniów przypisanych do każdej grupy. Wypisz grupy w kolejności alfabetycznej.",
      "input": "A B A",
      "output": "A 2\nB 1"
    },
    "solution": "from collections import defaultdict\ngrupy = defaultdict(list)\nfor klucz, ocena in [(\"A\", 4), (\"B\", 5), (\"A\", 3)]:\n    grupy[klucz].append(ocena)\nprint(grupy[\"A\"])",
    "starter": "# Grupowanie ocen\n",
    "check": {
      "stdout": "[4, 3]"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "collections",
  "level": "PRAKTYKA"
} satisfies Lesson;
