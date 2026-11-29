import type { Lesson } from '../../lesson';

export default {
  "id": "159",
  "title": "Kompresja RLE (kodowanie serii) — zapisuj powtórzenia krócej",
  "goal": "Poznasz prosty bezstratny sposób kompresji ciągów znaków.",
  "story": "Jeżeli napis składa się z wielu powtórzeń, nie trzeba zapisywać każdej litery osobno. Zapis „AAAAABB” można przedstawić jako „A5B2” — pięć A i dwa B. To metoda RLE (Run-Length Encoding — kodowanie długości serii, czyli zapisywanie kolejnych powtórzeń jako znak i ich liczba). Nie zawsze skraca dane: dla tekstu „ABC” zapis z licznikami może być dłuższy.",
  "steps": [
    "Rozpocznij od pierwszego znaku i licznika 1",
    "Dopóki kolejne znaki są takie same, zwiększ licznik",
    "Gdy znak się zmienia, zapisz znak z licznikiem i rozpocznij nową serię",
    "Na końcu dopisz ostatnią serię",
    "W prawdziwych formatach trzeba jednoznacznie odróżniać liczby od treści"
  ],
  "code": "napis = \"AAAABBCC\"\nwynik = \"\"\ni = 0\nwhile i < len(napis):\n    j = i\n    while j < len(napis) and napis[j] == napis[i]:\n        j += 1\n    wynik += napis[i] + str(j-i)\n    i = j\nprint(wynik)",
  "output": "A4B2C2",
  "explain": [
    "Cztery kolejne litery A zapisujemy jako A4",
    "Następnie dwa B i dwa C",
    "Wynik jest krótszy tylko wtedy, gdy serie są dostatecznie długie"
  ],
  "visual": "",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Zakoduj RLE",
    "instruction": "Zakoduj napis BBBCCCCC metodą RLE i wypisz wynik.",
    "input": "BBBCCCCC",
    "output": "B3C5",
    "hint": "Przechodź po napisie grupami identycznych kolejnych znaków. Po każdej grupie dopisz znak i długość grupy.",
    "harder": "Zakoduj napis AAB metodą RLE i wypisz wynik, nawet jeśli będzie dłuższy od wejścia.",
    "challenge": {
      "instruction": "Zakoduj napis AAB metodą RLE i wypisz wynik, nawet jeśli będzie dłuższy od wejścia.",
      "input": "AAB",
      "output": "A2B1"
    },
    "solution": "napis = \"BBBCCCCC\"\nwynik = \"\"\ni = 0\nwhile i < len(napis):\n    j = i\n    while j < len(napis) and napis[j] == napis[i]:\n        j += 1\n    wynik += napis[i] + str(j-i)\n    i = j\nprint(wynik)",
    "starter": "# Zakoduj RLE\n",
    "check": {
      "stdout": "B3C5"
    }
  },
  "cat": 9,
  "level": "OLIMPIADA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
