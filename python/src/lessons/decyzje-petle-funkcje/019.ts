import type { Lesson } from '../../lesson';

export default {
  "id": "019",
  "cat": 1,
  "title": "for i range(): powtarzanie określoną liczbę razy",
  "goal": "Zrobisz jedno zadanie 100 razy bez przepisywania kodu.",
  "story": "Gdy wykonujesz 5 okrążeń, nie piszesz pięciokrotnie „przebiegnij okrążenie”, tylko wydajesz polecenie „powtórz to 5 razy”. To jest pętla.",
  "steps": [
    "for pobiera po kolei wartości z podanego zakresu.",
    "range(5) daje 0,1,2,3,4.",
    "range(1,6) daje 1,2,3,4,5 — górna granica nie jest włączona.",
    "Wcięty blok jest wykonywany dla każdej wartości."
  ],
  "code": "for i in range(1, 4):\n    print(\"Krok\", i)",
  "output": "Krok 1\nKrok 2\nKrok 3",
  "explain": [
    "Pierwszy przebieg: i=1, więc wypisujemy Krok 1.",
    "Drugi przebieg: i=2; trzeci: i=3.",
    "Gdy kończą się wartości z range, pętla się kończy."
  ],
  "task": {
    "title": "Liczby od 1 do n",
    "input": "5",
    "output": "1\n2\n3\n4\n5",
    "hint": "Wczytaj n, użyj range(1, n + 1).",
    "harder": "Wypisz tylko liczby parzyste od 2 do n.",
    "instruction": "Wczytaj dodatnią liczbę n. Używając for i range(), wypisz liczby od 1 do n włącznie, każdą w nowym wierszu.",
    "challenge": {
      "instruction": "Wczytaj n. Wypisz wszystkie liczby parzyste od 2 do n włącznie, każdą w nowym wierszu.",
      "input": "n=7",
      "output": "2\n4\n6"
    },
    "solution": "n = int(input())\nfor i in range(1, n + 1):\n    print(i)",
    "starter": "# Liczby od 1 do n\n",
    "check": {
      "stdout": "1\n2\n3\n4\n5"
    },
    "stdin": [
      "5"
    ]
  },
  "adv": "",
  "visual": "loop",
  "complexity": "",
  "library": "",
  "level": "START",
  "trace": [
    [
      "Start",
      "i nie ma jeszcze wartości z pętli."
    ],
    [
      "Przebieg 1",
      "range(1, 4) daje i = 1, więc wypisujemy „Krok 1”."
    ],
    [
      "Przebieg 2",
      "i = 2, wypisujemy „Krok 2”."
    ],
    [
      "Przebieg 3",
      "i = 3, wypisujemy „Krok 3”."
    ],
    [
      "Koniec",
      "Nie ma i = 4, bo górna granica range() jest wyłączona."
    ]
  ]
} satisfies Lesson;
