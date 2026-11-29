import type { Lesson } from '../../lesson';

export default {
  "id": "108",
  "title": "Rekurencyjny fraktal — podobny wzór w mniejszej skali",
  "goal": "Zobaczysz, jak z jednego prostego przepisu powstaje powtarzalny wzór.",
  "story": "Fraktal to kształt, którego mniejsze części przypominają całość. Najprościej wyobrazić sobie gałąź, z której wyrastają dwie mniejsze. Program rekurencyjny działa tak samo: rysuje część, a potem uruchamia ten sam przepis dla mniejszej głębokości. W wersji tekstowej zamiast rysowania możemy wypisać schemat gałęzi.",
  "steps": [
    "Dla głębokości zero zakończ bez tworzenia gałęzi",
    "Narysuj lub wypisz bieżącą gałąź",
    "Wywołaj ten sam przepis dla dwóch mniejszych gałęzi",
    "Upewnij się, że głębokość maleje, inaczej rekurencja się nie zakończy"
  ],
  "code": "def galezie(poziom, wciecie=0):\n    if poziom == 0:\n        return\n    print(\" \" * wciecie + \"*\")\n    galezie(poziom-1, wciecie+1)\n    galezie(poziom-1, wciecie+1)\ngalezie(2)",
  "output": "*\n *\n *",
  "explain": [
    "Na głębokości 2 rysowana jest jedna główna gwiazdka",
    "Każde z dwóch wywołań dla poziomu 1 wypisuje mniejszą gałąź",
    "Wywołania dla poziomu zero nic nie wypisują i kończą działanie"
  ],
  "visual": "recursion",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Głębokość 1",
    "instruction": "Uruchom funkcję galezie dla poziomu 1 i wypisz otrzymany schemat.",
    "input": "poziom=1",
    "output": "*",
    "hint": "Narysuj przypadek podstawowy, a później zastanów się, gdzie funkcja powinna wywoływać samą siebie dla mniejszego rozmiaru.",
    "harder": "Dla poziomu 3 wypisz liczbę gwiazdek, które narysowałby program.",
    "challenge": {
      "instruction": "Dla poziomu 3 wypisz liczbę gwiazdek, które narysowałby program.",
      "input": "poziom=3",
      "output": "7"
    },
    "solution": "def galezie(poziom, wciecie=0):\n    if poziom == 0:\n        return\n    print(\" \" * wciecie + \"*\")\n    galezie(poziom-1, wciecie+1)\n    galezie(poziom-1, wciecie+1)\ngalezie(1)",
    "starter": "# Głębokość 1\n",
    "check": {
      "stdout": "*"
    }
  },
  "cat": 6,
  "level": "ALGORITHMY",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
