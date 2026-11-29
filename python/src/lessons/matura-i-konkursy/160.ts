import type { Lesson } from '../../lesson';

export default {
  "id": "160",
  "title": "Liczby ze znakiem — jak odczytać bity w U2 (uzupełnieniu do dwóch)",
  "goal": "Rozpoznasz dodatnią i ujemną wartość zapisaną w ośmiu bitach.",
  "story": "Ten sam zestaw ośmiu bitów można odczytać na dwa sposoby. W zapisie bez znaku 11111111 oznacza 255, ale w zapisie U2 (uzupełnienie do dwóch) oznacza −1. Skąd ta różnica? Dla ośmiu bitów pierwszy bit ma specjalne znaczenie, gdy interpretujemy liczbę ze znakiem. Jeśli wynosi 1, od wartości bez znaku odejmujemy 256. To ważne podczas analizy danych binarnych, formatów plików i kodu korzystającego z określonej liczby bitów. Zwykły typ int w Pythonie nie jest ograniczony do ośmiu bitów — tutaj celowo symulujemy taki format.",
  "steps": [
    "Ustal, że korzystasz z dokładnie ośmiu bitów. Bez znaku dozwolone są liczby od 0 do 255.",
    "Zamień 11111111 z systemu binarnego na dziesiętny: otrzymasz 255.",
    "Jeśli liczba jest zapisana w U2 i pierwszy bit to 1, odejmij 256: 255−256=−1.",
    "Jeśli pierwszy bit to 0, wartość w U2 jest taka sama jak bez znaku."
  ],
  "code": "bity = \"11111111\"\nbez_znaku = int(bity, 2)\nze_znakiem = bez_znaku - 256 if bez_znaku >= 128 else bez_znaku\nprint(bez_znaku)\nprint(ze_znakiem)",
  "output": "255\n-1",
  "explain": [
    "int(bity, 2) odczytuje wszystkie osiem bitów jako liczbę bez znaku.",
    "Liczba 128 to granica, od której ośmiobitowy zapis w U2 reprezentuje wartości ujemne.",
    "Wyniki 255 i −1 nie są sprzeczne — zależą od wybranego sposobu interpretacji tych samych bitów."
  ],
  "visual": "",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "W ośmiobitowym U2 najmniejsza liczba to −128, a największa to 127. Python potrafi przechowywać liczby całkowite o znacznie większej liczbie bitów; to ćwiczenie dotyczy konkretnego formatu danych.",
  "task": {
    "title": "Odczytaj osiem bitów",
    "instruction": "Dla 8-bitowego zapisu 10000000 wypisz jego wartość dziesiętną bez znaku oraz wartość w kodzie U2, każdą w osobnym wierszu.",
    "input": "10000000 (osiem bitów)",
    "output": "128\n-128",
    "hint": "Najpierw przelicz 8-bitowy zapis na liczbę bez znaku. Jeśli ma najwyższy bit ustawiony na 1, odejmij 256, by uzyskać wartość U2.",
    "harder": "Odczytaj 8-bitowy zapis 01111111 jako liczbę bez znaku i ze znakiem.",
    "challenge": {
      "instruction": "Wypisz obie wartości zapisu 01111111 (bez znaku i U2), po jednej w wierszu.",
      "input": "01111111",
      "output": "127\n127"
    },
    "solution": "bity = \"10000000\"\nbez_znaku = int(bity, 2)\nze_znakiem = bez_znaku - 256 if bez_znaku >= 128 else bez_znaku\nprint(bez_znaku)\nprint(ze_znakiem)",
    "starter": "# Odczytaj osiem bitów\n",
    "check": {
      "stdout": "128\n-128"
    }
  },
  "cat": 9,
  "level": "OLIMPIADA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
