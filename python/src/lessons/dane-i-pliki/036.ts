import type { Lesson } from '../../lesson';

export default {
  "id": "036",
  "title": "Sprawdzanie palindromu",
  "goal": "Poznasz algorytm na Prymo i przećwiczysz jego samodzielne zapisanie w Pythonie.",
  "story": "Palindrom czyta się identycznie z lewej i z prawej strony. Odwrócony napis można uzyskać wycinkiem [::-1]. Kwarc poprowadzi Cię przez naukę na stronie Prymo.",
  "steps": [],
  "code": "slowo = \"kajak\"\nprint(slowo == slowo[::-1])",
  "output": "True",
  "explain": [],
  "visual": null,
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Sprawdź palindrom",
    "instruction": "Porównaj słowo „kajak” z jego odwróceniem i wypisz wynik logiczny.",
    "input": "kajak",
    "output": "True",
    "hint": "Porównaj napis z napisem odwróconym.",
    "solution": "slowo = \"kajak\"\nprint(slowo == slowo[::-1])",
    "starter": "# Sprawdź palindrom\n",
    "check": {
      "stdout": "True"
    }
  },
  "cat": 2,
  "level": "START",
  "sample_input": "",
  "prereq": ""
} satisfies Lesson;
