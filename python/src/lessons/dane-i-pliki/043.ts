import type { Lesson } from '../../lesson';

export default {
  "id": "043",
  "title": "Kodowanie UTF-8 (kodowanie Unicode) i pliki z polskimi znakami",
  "goal": "Rozpoznasz, dlaczego zapis tekstu potrzebuje ustalonego kodowania.",
  "story": "Litery są zapisane na dysku jako bajty. Program musi wiedzieć, jak te bajty zinterpretować, żeby zamiast „Łódź” nie zobaczyć błędnych znaków. UTF-8 (Unicode Transformation Format, 8-bit — sposób kodowania znaków Unicode za pomocą bajtów) obsługuje polskie litery, znaki z innych języków i emoji. Przy czytaniu i zapisie pliku warto jawnie podać to samo kodowanie.",
  "steps": [
    "Przy zapisie określ encoding=\"utf-8\"",
    "Użyj tego samego encoding podczas odczytu",
    "Zrozum, że długość napisu w znakach może różnić się od liczby bajtów",
    "Nie myl kodowania tekstu z szyfrowaniem"
  ],
  "code": "tekst = \"Łódź\"\nbajty = tekst.encode(\"utf-8\")\nprint(len(tekst))\nprint(len(bajty))\nprint(bajty.decode(\"utf-8\"))",
  "output": "4\n7\nŁódź",
  "explain": [
    "Napis ma cztery znaki",
    "W UTF-8 polskie znaki zajmują więcej niż jeden bajt",
    "decode odczytuje te same bajty i odtwarza oryginał"
  ],
  "visual": "",
  "library": "pathlib",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Odczyt polskiego tekstu",
    "instruction": "Utwórz plik miasto.txt zawierający tekst „Gdańsk”. Zapisz i odczytaj go jako UTF-8, a na końcu wypisz ten sam tekst.",
    "input": "Gdańsk",
    "output": "Gdańsk",
    "hint": "Przy zapisie określ encoding=\"utf-8\". Następnie zastosuj tę samą zasadę do liczb lub napisów podanych w ćwiczeniu.",
    "harder": "Sprawdź, ile bajtów w UTF-8 zajmuje napis „żółw”. Wypisz długość zakodowanej wartości.",
    "challenge": {
      "instruction": "Sprawdź, ile bajtów w UTF-8 zajmuje napis „żółw”. Wypisz długość zakodowanej wartości.",
      "input": "żółw",
      "output": "7"
    },
    "solution": "from pathlib import Path\n\nplik = Path(\"miasto.txt\")\nplik.write_text(\"Gdańsk\", encoding=\"utf-8\")\nprint(plik.read_text(encoding=\"utf-8\"))",
    "starter": "# Odczyt polskiego tekstu\n",
    "check": {
      "stdout": "Gdańsk",
      "files": {
        "miasto.txt": "Gdańsk"
      }
    }
  },
  "cat": 2,
  "level": "START",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
