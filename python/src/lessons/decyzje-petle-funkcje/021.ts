import type { Lesson } from '../../lesson';

export default {
  "id": "021",
  "cat": 1,
  "title": "while: pętla zależna od warunku",
  "goal": "Powtórz działanie, gdy nie znasz z góry liczby powtórzeń.",
  "story": "Na rowerze jedziesz, dopóki dystans nie osiągnie celu. Wiesz, kiedy masz się zatrzymać, ale niekoniecznie wiesz, ile razy trzeba powtórzyć ruch.",
  "steps": [
    "Warunek while jest sprawdzany przed kolejnym obiegiem.",
    "Jeśli jest prawdziwy, wykonaj wcięte instrukcje.",
    "Zmień coś, co wpłynie na warunek, aby pętla mogła się zakończyć.",
    "Przećwicz przypadek, gdy warunek jest fałszywy już na starcie."
  ],
  "code": "liczba = 3\nwhile liczba > 0:\n    print(liczba)\n    liczba -= 1\nprint(\"start\")",
  "output": "3\n2\n1\nstart",
  "explain": [
    "Na początku 3>0, więc wypisujemy 3.",
    "Każdy obieg zmniejsza wartość o jeden.",
    "Przy 0 warunek jest fałszywy i program wychodzi z pętli."
  ],
  "task": {
    "title": "Ile podwojeń?",
    "input": "3",
    "output": "4",
    "hint": "Start od 3, podwajaj aż wartość osiągnie co najmniej 40. Wypisz liczbę podwojeń.",
    "harder": "Podaj także uzyskaną wartość końcową.",
    "instruction": "Zacznij od wartości 3. Dopóki liczba jest mniejsza niż 40, podwajaj ją i zliczaj podwojenia. Wypisz samą liczbę podwojeń.",
    "challenge": {
      "instruction": "Rozszerz poprzednie zadanie: wypisz liczbę podwojeń i końcową wartość. Obie wartości mają być rozdzielone spacją.",
      "input": "start=3; próg=40",
      "output": "4 48"
    },
    "solution": "liczba = 3\nile = 0\nwhile liczba < 40:\n    liczba *= 2\n    ile += 1\nprint(ile)",
    "starter": "# Ile podwojeń?\n",
    "check": {
      "stdout": "4"
    }
  },
  "adv": "",
  "visual": "loop",
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
