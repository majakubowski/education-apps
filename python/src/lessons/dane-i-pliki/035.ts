import type { Lesson } from '../../lesson';

export default {
  "id": "035",
  "title": "Anagramy — te same litery, inna kolejność",
  "goal": "Sprawdzisz, czy dwa słowa składają się z tych samych liter z tymi samymi licznościami.",
  "story": "„kot” i „tok” są anagramami, bo każdy znak występuje w obu słowach tyle samo razy. Samo sprawdzenie długości nie wystarcza: „kot” i „kok” mają tyle samo znaków, ale inne litery. Najprościej posortować oba napisy i porównać, co zostanie po ustawieniu liter w tej samej kolejności.",
  "steps": [
    "Usuń ewentualne spacje i ujednolić wielkość liter, jeśli zadanie na to pozwala",
    "Uporządkuj litery obu słów przez sorted",
    "Porównaj powstałe listy znaków",
    "Nie myl anagramu z palindromem"
  ],
  "code": "def anagram(a, b):\n    return sorted(a.lower()) == sorted(b.lower())\nprint(anagram(\"kot\", \"tok\"))\nprint(anagram(\"kot\", \"kok\"))",
  "output": "True\nFalse",
  "explain": [
    "Dla kot i tok po sortowaniu powstaje ta sama lista [k, o, t]",
    "Dla kok jedna litera o została zastąpiona dodatkową literą k",
    "Możesz także użyć Counter dla dużej liczby porównań"
  ],
  "visual": "",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Czy słowa są anagramami?",
    "instruction": "Napisz funkcję, która sprawdza, czy „pies” oraz „siep” są anagramami. Wypisz wynik logiczny.",
    "input": "pies, siep",
    "output": "True",
    "hint": "Zamień oba wyrazy na małe litery i posortuj ich znaki. Jeśli wyniki są takie same, słowa są anagramami.",
    "harder": "Sprawdź słowa „lala” i „lalaa”; zwróć wartość logiczną.",
    "challenge": {
      "instruction": "Sprawdź słowa „lala” i „lalaa”; zwróć wartość logiczną.",
      "input": "lala, lalaa",
      "output": "False"
    },
    "solution": "def anagram(a, b):\n    return sorted(a.lower()) == sorted(b.lower())\nprint(anagram(\"pies\", \"siep\"))",
    "starter": "# Czy słowa są anagramami?\n",
    "check": {
      "stdout": "True"
    }
  },
  "cat": 2,
  "level": "START",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
