import type { Lesson } from '../../lesson';

export default {
  "id": "005",
  "cat": 0,
  "title": "Typy danych: int, float, str, bool",
  "goal": "Zrozumiesz, dlaczego liczba i napis o tym samym wyglądzie nie są tym samym.",
  "story": "Pudełko z napisem „12” można traktować jako etykietę, a liczbę 12 — jako ilość. Można je wyświetlić podobnie, ale nie każdą operację da się zastosować do obu.",
  "steps": [
    "int służy do przechowywania liczb całkowitych.",
    "float opisuje liczby z częścią ułamkową.",
    "str to tekst, nawet jeżeli składa się z cyfr.",
    "bool przechowuje True albo False — wynik pytania logicznego."
  ],
  "code": "a = 12\nb = \"12\"\nc = 12.5\nd = True\nprint(type(a).__name__)\nprint(type(b).__name__)\nprint(type(c).__name__)\nprint(type(d).__name__)",
  "output": "int\nstr\nfloat\nbool",
  "explain": [
    "type zwraca typ wartości, a __name__ pozwala wyświetlić jego nazwę.",
    "„12” jest napisem, ponieważ otaczają go cudzysłowy.",
    "Wartości True i False piszemy wielką literą."
  ],
  "task": {
    "title": "Różne typy",
    "input": "Brak",
    "output": "int\nstr\nbool",
    "hint": "Przypisz odpowiednio 7, \"7\" i False, a potem wypisz nazwy ich typów.",
    "harder": "Porównaj, co da \"7\" + \"3\" i 7 + 3.",
    "instruction": "Przypisz do trzech zmiennych kolejno liczbę 7, napis „7” i wartość False. Wypisz nazwy ich typów, każdą w nowym wierszu.",
    "challenge": {
      "instruction": "Wypisz wyniki dwóch wyrażeń: dodawania napisów „7” i „3” oraz dodawania liczb 7 i 3. Porównaj otrzymane wyniki.",
      "input": "\"7\" + \"3\" oraz 7 + 3",
      "output": "73\n10"
    },
    "solution": "a = 7\nb = \"7\"\nc = False\nprint(type(a).__name__)\nprint(type(b).__name__)\nprint(type(c).__name__)",
    "starter": "# Różne typy\n",
    "check": {
      "stdout": "int\nstr\nbool"
    }
  },
  "adv": "",
  "visual": "types",
  "complexity": "",
  "library": "",
  "level": "START",
  "deeper": "Nie musisz zapamiętywać wszystkich typów od razu. Najważniejsze: 12 jest liczbą całkowitą, 12.5 liczbą z częścią ułamkową (w Pythonie używamy kropki), a \"12\" tekstem. Z kolei True i False oznaczają prawdę i fałsz. Przydadzą się, gdy program zacznie podejmować decyzje."
} satisfies Lesson;
