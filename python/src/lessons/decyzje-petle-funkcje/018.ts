import type { Lesson } from '../../lesson';

export default {
  "id": "018",
  "title": "Warunki zagnieżdżone — decyzja wewnątrz decyzji",
  "goal": "Zapiszesz sytuację, w której drugie pytanie ma sens tylko po spełnieniu pierwszego.",
  "story": "W kinie najpierw sprawdza się, czy masz bilet. Dopiero wtedy istotny jest wiek uprawniający do zniżki. Taką zależność można zapisać jako if wewnątrz innego if. Czasami prostszy będzie jeden warunek z and — ważne, by umieć wybrać czytelniejszy zapis.",
  "steps": [
    "Sprawdź warunek zewnętrzny",
    "Jeżeli jest fałszywy, nie wykonuj wewnętrznej kontroli",
    "Jeśli jest prawdziwy, sprawdź drugi warunek",
    "Pilnuj wcięć, aby było widać, które instrukcje należą do której gałęzi"
  ],
  "code": "bilet = True\nwiek = 16\nif bilet:\n    if wiek < 18:\n        print(\"Wejście ze zniżką\")\n    else:\n        print(\"Wejście normalne\")\nelse:\n    print(\"Brak biletu\")",
  "output": "Wejście ze zniżką",
  "explain": [
    "Najpierw sprawdzamy bilet",
    "Drugi if wykona się tylko wtedy, gdy bilet jest ważny",
    "Wcięcie drugiego if jest większe, bo jest on wewnątrz pierwszej decyzji"
  ],
  "visual": "decision",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "",
  "task": {
    "title": "Kontrola przy wejściu",
    "instruction": "Dla bilet=False i wiek=15 zastosuj zagnieżdżone if i wypisz właściwy komunikat.",
    "input": "bilet=False, wiek=15",
    "output": "Brak biletu",
    "hint": "Zacznij od sprawdzenia bilet. Ponieważ bilet jest False, Python od razu przechodzi do zewnętrznego else — wiek nie ma tu znaczenia.",
    "harder": "Sprawdź przypadek bilet=True i wiek=20. Wypisz właściwy komunikat.",
    "challenge": {
      "instruction": "Sprawdź przypadek bilet=True i wiek=20. Wypisz właściwy komunikat.",
      "input": "bilet=True, wiek=20",
      "output": "Wejście normalne"
    },
    "solution": "bilet = False\nwiek = 15\nif bilet:\n    if wiek < 18:\n        print(\"Wejście ze zniżką\")\n    else:\n        print(\"Wejście normalne\")\nelse:\n    print(\"Brak biletu\")",
    "starter": "# Kontrola przy wejściu\n",
    "check": {
      "stdout": "Brak biletu"
    }
  },
  "cat": 1,
  "level": "START",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
