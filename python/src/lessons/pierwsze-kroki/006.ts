import type { Lesson } from '../../lesson';

export default {
  "id": "006",
  "title": "Dlaczego 0.1 + 0.2 nie zawsze daje dokładnie 0.3?",
  "goal": "Rozpoznasz sytuacje, w których float przechowuje tylko przybliżenie liczby.",
  "story": "Pomyśl o zapisie ułamka 1/3. W systemie dziesiętnym trzeba go przybliżać: 0,3333… Komputer zwykle przechowuje ułamki w systemie dwójkowym, w którym również nie każdy ułamek da się zapisać dokładnie. Dlatego dodanie 0.1 i 0.2 może dać wynik trochę różny od 0.3. Nie oznacza to, że komputer „źle dodaje” — to ograniczenie sposobu zapisu liczby.",
  "steps": [
    "Policz ręcznie 0.1 + 0.2. Otrzymasz 0.3.",
    "Uruchom przykład i zobacz dokładną wartość przechowywaną przez Pythona.",
    "W instrukcji porównania == może pojawić się False mimo bardzo niewielkiej różnicy.",
    "Funkcja math.isclose() sprawdza, czy dwie liczby są wystarczająco bliskie — moduł math szerzej poznasz w dziale o bibliotekach."
  ],
  "code": "import math\n\nwynik = 0.1 + 0.2\nprint(wynik)\nprint(wynik == 0.3)\nprint(math.isclose(wynik, 0.3))",
  "output": "0.30000000000000004\nFalse\nTrue",
  "explain": [
    "Pierwszy wydruk ujawnia niewielki błąd przybliżenia.",
    "Zapis == zadaje pytanie, czy obie wartości są dokładnie równe; omówimy go dokładnie w lekcji 012.",
    "import math dołącza zestaw gotowych narzędzi, a math.isclose() porównuje liczby z odpowiednią tolerancją."
  ],
  "visual": "",
  "library": "math",
  "complexity": "",
  "code_language": "Python",
  "deeper": "Przy liczeniu pieniędzy można używać liczb całkowitych oznaczających grosze. Nie należy natomiast zakładać, że wszystkie wartości float są dokładne.",
  "task": {
    "title": "Porównanie średniej",
    "instruction": "Sprawdź, czy wynik 0.1 + 0.2 jest bardzo bliski 0.3, używając math.isclose(). Wypisz True lub False.",
    "input": "0.1 i 0.2",
    "output": "True",
    "hint": "Dodaj import math na początku pliku. Następnie przekaż do math.isclose() wynik dodawania oraz wartość 0.3.",
    "harder": "Policz cenę 3 sztuk produktu po 199 groszy, używając liczb całkowitych. Wypisz kwotę w groszach.",
    "challenge": {
      "instruction": "Policz cenę 3 sztuk produktu po 199 groszy, używając liczb całkowitych. Wypisz kwotę w groszach.",
      "input": "3 sztuki po 199 gr",
      "output": "597"
    },
    "solution": "import math\nprint(math.isclose(0.1 + 0.2, 0.3))",
    "starter": "# Porównanie średniej\n",
    "check": {
      "stdout": "True"
    }
  },
  "cat": 0,
  "level": "START",
  "adv": "Ta lekcja jest ciekawostką na start. Nie musisz jeszcze umieć samodzielnie korzystać z import math. W codziennych zadaniach z liczbami całkowitymi ten problem zwykle nie występuje.",
  "sample_input": ""
} satisfies Lesson;
