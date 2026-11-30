import type { Lesson } from '../../lesson';

export default {
  "id": "009",
  "cat": 0,
  "title": "Wczytywanie danych przez input()",
  "goal": "Sprawisz, że program będzie reagował na dane podane przy uruchomieniu.",
  "story": "Do tej pory wartości były wpisane w kodzie na stałe. input() działa jak pytanie przy okienku: program zatrzymuje się i czeka na tekst, który wpisze użytkownik.",
  "steps": [
    "Wywołaj input(), aby pobrać jeden wiersz.",
    "Zapamiętaj, że jego wynik jest tekstem.",
    "Wypisz go lub dołącz do wiadomości.",
    "Przećwicz wejście wielowierszowe — każde input() pobiera kolejny wiersz."
  ],
  "code": "imie = input()\nprint(\"Cześć,\", imie)",
  "output": "Cześć, Ala",
  "explain": [
    "input() odczytuje cały wiersz z klawiatury.",
    "Zmienna imie przechowuje pobrany tekst.",
    "print wypisuje tekst i imię, oddzielone spacją."
  ],
  "task": {
    "title": "Przywitanie",
    "input": "Ola",
    "output": "Witaj, Ola!",
    "hint": "Wczytaj jeden wiersz z imieniem. Wypisz podany tekst z wykrzyknikiem.",
    "harder": "Wczytaj dwa imiona w oddzielnych wierszach i wypisz je w odwrotnej kolejności.",
    "instruction": "Wczytaj imię z jednego wiersza i wyświetl dokładnie powitanie z wykrzyknikiem.",
    "challenge": {
      "instruction": "Wczytaj dwa imiona z dwóch osobnych wierszy. Wyświetl je w odwrotnej kolejności, każde w nowym wierszu.",
      "input": "Ala\nOla",
      "output": "Ola\nAla"
    },
    "solution": "imie = input()\nprint(\"Witaj, \" + imie + \"!\")",
    "starter": "# Przywitanie\n",
    "check": {
      "stdout": "Witaj, Ola!"
    },
    "stdin": [
      "Ola"
    ]
  },
  "adv": "",
  "visual": "pipeline",
  "complexity": "",
  "library": "",
  "level": "START",
  "sample_input": "Ala",
  "deeper": "Gdy program wywołuje input(), zatrzymuje się i czeka na wpisanie tekstu oraz naciśnięcie Enter. W środowisku konkursowym dane zwykle przychodzą ze standardowego wejścia, więc do wyniku nie dodawaj komunikatu „Wpisz imię”, jeśli polecenie tego nie wymaga."
} satisfies Lesson;
