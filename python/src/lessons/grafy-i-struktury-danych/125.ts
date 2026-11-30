import type { Lesson } from '../../lesson';

export default {
  "id": "125",
  "cat": 7,
  "title": "Nawiasy: praktyczne zastosowanie stosu",
  "goal": "Sprawdzisz, czy nawiasy są prawidłowo zagnieżdżone.",
  "story": "Tekst ([{}]) jest poprawny, bo każdy nawias zamyka ostatni otwarty. Tekst ([)] jest błędny — kolejność zamykania nie pasuje. Stos zapamiętuje oczekujące nawiasy otwierające; zamykający musi pasować do ostatniego z nich. To bardzo użyteczny wzorzec dla parserów i wyrażeń.",
  "steps": [
    "Przejdź po znakach od lewej",
    "Dla nawiasu otwierającego dodaj go na stos",
    "Dla zamykającego sprawdź, czy stos jest niepusty i typ pasuje",
    "Jeśli nie pasuje, odpowiedź to NIE",
    "Na końcu stos musi być pusty"
  ],
  "code": "s = '([])'\nstos = []\npara = {')': '(', ']': '[', '}': '{'}\nok = True\nfor c in s:\n    if c in '([{':\n        stos.append(c)\n    elif not stos or stos.pop() != para[c]:\n        ok = False\n        break\nprint(ok and (not stos))",
  "output": "True",
  "explain": [
    "Otwieramy najpierw (, potem [",
    "Zamykamy ] — pasuje do ostatnio otwartego [",
    "Zamykamy ) — pasuje do pozostałego (",
    "Stos jest pusty, więc zapis jest poprawny"
  ],
  "task": {
    "title": "Poprawne nawiasy",
    "input": "([)]",
    "output": "NIE",
    "hint": "Użyj stosu, wypisz TAK/NIE.",
    "harder": "Obsłuż również nawiasy klamrowe.",
    "instruction": "Sprawdź poprawność nawiasowania napisu „([)]” z użyciem stosu. Wypisz „TAK”, gdy wszystkie pary mają właściwą kolejność, w przeciwnym razie „NIE”.",
    "challenge": {
      "instruction": "Rozszerz sprawdzanie na nawiasy okrągłe, kwadratowe i klamrowe. Dla podanego napisu wypisz „TAK” lub „NIE”.",
      "input": "{[()]}",
      "output": "TAK"
    },
    "solution": "s = '([)]'\nstos = []\npara = {')': '(', ']': '[', '}': '{'}\nok = True\nfor c in s:\n    if c in '([{':\n        stos.append(c)\n    elif not stos or stos.pop() != para[c]:\n        ok = False\n        break\nprint(\"TAK\" if ok and not stos else \"NIE\")",
    "starter": "# Poprawne nawiasy\n",
    "check": {
      "stdout": "NIE"
    }
  },
  "adv": "",
  "visual": "stack",
  "complexity": "O(n) czasu, O(n) pamięci",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
