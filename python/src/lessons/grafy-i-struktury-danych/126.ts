import type { Lesson } from '../../lesson';

export default {
  "id": "126",
  "title": "Odwrotna notacja polska (ONP) — obliczanie wyrażenia bez nawiasów",
  "goal": "Zrozumiesz odwrotną notację polską i użyjesz stosu do obliczenia wyniku.",
  "story": "Zwykle piszemy 2+3. W odwrotnej notacji polskiej (ONP) operator stawiamy po argumentach: 2 3 +. Dzięki temu nie trzeba zapisywać nawiasów. Komputer czyta wyrażenie od lewej, odkłada liczby na stos, a gdy zobaczy operator, zdejmuje dwie ostatnie liczby i odkłada wynik.",
  "steps": [
    "Czytaj elementy wyrażenia od lewej do prawej",
    "Liczbę dołóż na stos",
    "Gdy trafisz na operator, zdejmij najpierw prawy, potem lewy argument",
    "Wstaw wynik działania z powrotem na stos",
    "Na końcu powinna zostać dokładnie jedna wartość"
  ],
  "code": "stos = []\nfor token in \"2 3 4 * +\".split():\n    if token.isdigit():\n        stos.append(int(token))\n    else:\n        b, a = stos.pop(), stos.pop()\n        stos.append(a*b if token == \"*\" else a+b)\nprint(stos.pop())",
  "output": "14",
  "explain": [
    "Wkładamy na stos 2, 3 i 4",
    "Operator * łączy 3 i 4, więc na stosie są 2 i 12",
    "Operator + daje 14"
  ],
  "visual": "stack",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Proste ONP",
    "instruction": "Oblicz wartość wyrażenia ONP „5 2 + 3 *” używając stosu.",
    "input": "5 2 + 3 *",
    "output": "21",
    "hint": "Czytaj zapis ONP od lewej. Liczby odkładaj na stos, a przy operatorze zdejmij dwie ostatnie liczby i odłóż wynik.",
    "harder": "Oblicz wartość „8 3 - 2 *” i pamiętaj o kolejności argumentów.",
    "challenge": {
      "instruction": "Oblicz wartość „8 3 - 2 *” i pamiętaj o kolejności argumentów.",
      "input": "8 3 - 2 *",
      "output": "10"
    },
    "solution": "stos = []\nfor token in \"5 2 + 3 *\".split():\n    if token.isdigit():\n        stos.append(int(token))\n    else:\n        b, a = stos.pop(), stos.pop()\n        stos.append(a*b if token == \"*\" else a+b)\nprint(stos.pop())",
    "starter": "# Proste ONP\n",
    "check": {
      "stdout": "21"
    }
  },
  "cat": 7,
  "level": "ALGORITHMY",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
