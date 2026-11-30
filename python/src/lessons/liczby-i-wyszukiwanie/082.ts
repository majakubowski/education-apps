import type { Lesson } from '../../lesson';

export default {
  "id": "082",
  "title": "Arytmetyka modularna — liczenie z resztą",
  "goal": "Zastosujesz resztę z dzielenia do dużych liczb i cyklicznych zdarzeń.",
  "story": "Zegar pokazuje godzinę 1 po upływie 3 godzin od godziny 22. To przykład liczenia modulo 24: (22+3)%24=1. Podobnie można dodawać, mnożyć i potęgować liczby, zachowując tylko resztę z dzielenia przez ustalone m.",
  "steps": [
    "Wybierz moduł m, np. 24 dla godzin",
    "Po każdej operacji policz %m",
    "Dla bardzo dużych potęg użyj pow(a,b,m)",
    "Reszta zawsze należy do zakresu 0..m-1 dla dodatniego m"
  ],
  "code": "print((22 + 3) % 24)\nprint(pow(2, 10, 7))",
  "output": "1\n2",
  "explain": [
    "22+3=25, a 25%24=1",
    "2¹⁰=1024, a reszta 1024%7 wynosi 2",
    "Funkcja pow z trzema argumentami liczy modulo bez tworzenia ogromnej potęgi"
  ],
  "visual": "",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Godziny",
    "instruction": "Oblicz godzinę na zegarze 24-godzinnym po upływie 8 godzin od godziny 21.",
    "input": "21 + 8 (mod 24)",
    "output": "5",
    "hint": "Działania modulo n sprowadzają wynik do jednej z reszt od 0 do n−1. Użyj operatora %.",
    "harder": "Oblicz resztę z dzielenia 3 do potęgi 20 przez 10 przy użyciu pow(3,20,10).",
    "challenge": {
      "instruction": "Oblicz resztę z dzielenia 3 do potęgi 20 przez 10 przy użyciu pow(3,20,10).",
      "input": "3^20 mod 10",
      "output": "1"
    },
    "solution": "print((21 + 8) % 24)",
    "starter": "# Godziny\n",
    "check": {
      "stdout": "5"
    }
  },
  "cat": 4,
  "level": "PRAKTYKA",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
