import type { Lesson } from '../../lesson';

export default {
  "id": "025",
  "cat": 1,
  "title": "Zmienne lokalne i zakres nazw",
  "goal": "Zrozumiesz, dlaczego zmienna z funkcji nie musi istnieć poza nią.",
  "story": "Każdy kucharz pracuje na własnym blacie. Zmienna utworzona w funkcji jest jak rzecz na tym blacie: pozostała część programu nie musi jej widzieć.",
  "steps": [
    "Zmienna utworzona wewnątrz funkcji ma zazwyczaj zasięg lokalny.",
    "Argumenty są dostępne wewnątrz wywołania.",
    "Nazwę globalną można odczytać, ale zmienianie globalnego stanu lepiej ograniczać.",
    "Wolimy zwracać wynik przez return."
  ],
  "code": "def dodaj_piec(x):\n    wynik = x + 5\n    return wynik\n\nprint(dodaj_piec(7))",
  "output": "12",
  "explain": [
    "Wartość wynik powstaje wewnątrz funkcji.",
    "return przekazuje jej wartość na zewnątrz.",
    "print(wynik) poza funkcją wywołałby NameError."
  ],
  "task": {
    "title": "Funkcja podwój",
    "input": "Brak",
    "output": "10",
    "hint": "Zdefiniuj podwoj(x), wywołaj ją z argumentem 5 i wypisz wartość zwróconą.",
    "harder": "Zdefiniuj funkcję używającą dwóch argumentów i niezmieniającą zmiennych globalnych.",
    "instruction": "Napisz funkcję podwoj(x), która zwraca dwukrotność argumentu. Wywołaj ją z argumentem 5 i wypisz zwrócony wynik.",
    "challenge": {
      "instruction": "Zdefiniuj funkcję dodaj(a,b), która zwraca sumę dwóch argumentów, nie używając zmiennych globalnych. Wyświetl jej wynik.",
      "input": "a=4, b=6",
      "output": "10"
    },
    "solution": "def podwoj(x):\n    return x * 2\n\nprint(podwoj(5))",
    "starter": "# Funkcja podwój\n",
    "check": {
      "stdout": "10"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
