import type { Lesson } from '../../lesson';

export default {
  "id": "091",
  "cat": 5,
  "title": "Sortowanie przez wstawianie: układaj karty",
  "goal": "Posortujesz małą listę, wstawiając element w odpowiednie miejsce.",
  "story": "Kiedy układasz karty w ręce, bierzesz następną kartę i przesuwasz ją w lewo, aż trafi między właściwych sąsiadów. Sortowanie przez wstawianie dokładnie tak działa: pierwsza część jest już posortowana, a kolejna liczba znajduje swoje miejsce. Na prawie uporządkowanych danych bywa bardzo praktyczne.",
  "steps": [
    "Pierwszy element uznaj za posortowany",
    "Weź następny jako wartość do wstawienia",
    "Przesuwaj większe elementy o pozycję w prawo",
    "Wstaw trzymaną wartość w uwolnione miejsce",
    "Powtórz dla wszystkich elementów"
  ],
  "code": "a = [4, 1, 3, 2]\nfor i in range(1, len(a)):\n    x = a[i]\n    j = i-1\n    while j>=0 and a[j]>x:\n        a[j+1] = a[j]\n        j -= 1\n    a[j+1] = x\nprint(a)",
  "output": "[1, 2, 3, 4]",
  "explain": [
    "Wstawiamy 1 przed 4, więc początek to [1,4]",
    "Następnie 3 wędruje między 1 i 4",
    "Na końcu 2 trafia między 1 i 3"
  ],
  "task": {
    "title": "Sortowanie kart",
    "input": "3 1 2",
    "output": "1 2 3",
    "hint": "Przesuwaj większe elementy, nie zamieniaj ich na ślepo.",
    "harder": "Sprawdź koszt sortowania dla danych już uporządkowanych.",
    "instruction": "Posortuj rosnąco listę [3,1,2] przez wstawianie. Każdą kolejną wartość wstawiaj we właściwe miejsce już uporządkowanego początku listy.",
    "challenge": {
      "instruction": "Użyj sortowania przez wstawianie dla już uporządkowanej listy. Policz, ile porównań klucza z poprzednim elementem wystąpi w typowej implementacji z krótkim spięciem warunku.",
      "input": "[1,2,3,4]",
      "output": "3"
    },
    "solution": "a = [3, 1, 2]\nfor i in range(1, len(a)):\n    x = a[i]\n    j = i-1\n    while j>=0 and a[j]>x:\n        a[j+1] = a[j]\n        j -= 1\n    a[j+1] = x\nprint(*a)",
    "starter": "# Sortowanie kart\n",
    "check": {
      "stdout": "1 2 3"
    }
  },
  "adv": "",
  "visual": "insertion",
  "complexity": "O(n²) w najgorszym przypadku; O(n) dla posortowanych danych",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
