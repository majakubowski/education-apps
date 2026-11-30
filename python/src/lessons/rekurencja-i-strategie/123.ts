import type { Lesson } from '../../lesson';

export default {
  "id": "123",
  "cat": 6,
  "title": "Wyszukiwanie binarne po odpowiedzi",
  "goal": "Znajdziesz najmniejszą wartość, dla której da się wykonać zadanie.",
  "story": "Nie zawsze szukasz elementu w liście. Czasem szukasz najmniejszej możliwej liczby dni, maszyn albo minimalnej pojemności. Jeśli potrafisz szybko odpowiedzieć na pytanie „czy taka wartość wystarczy?”, a po przekroczeniu progu odpowiedź pozostaje TAK, możesz szukać progu binarnie.",
  "steps": [
    "Zdefiniuj funkcję możliwe(x) zwracającą True/False",
    "Ustal dolną i górną granicę odpowiedzi",
    "Sprawdź środek zakresu",
    "Jeśli wystarcza, spróbuj mniejszej wartości",
    "Jeśli nie wystarcza, szukaj większej"
  ],
  "code": "n=17\nK=4\ndef mozliwe(x):\n    return (n+x-1)//x <= K\nl,p=1,n\nwhile l<p:\n    m=(l+p)//2\n    if mozliwe(m): p=m\n    else: l=m+1\nprint(l)",
  "output": "5",
  "explain": [
    "Mamy 17 przedmiotów i najwyżej 4 paczki",
    "Przy pojemności 4 potrzebujemy pięciu paczek, więc to za mało",
    "Przy pojemności 5 wystarczą cztery paczki: znaleźliśmy minimalną pojemność"
  ],
  "task": {
    "title": "Najmniejsza pojemność",
    "input": "jedna pula 17 sztuk, 4 paczki",
    "output": "5",
    "hint": "Użyj możliwe(x)=ceil(17/x)<=4 i szukaj minimalnego x.",
    "harder": "Dobierz sprawdzanie monotoniczne dla taśm o ograniczonej długości.",
    "instruction": "Masz 17 przedmiotów i możesz użyć najwyżej 4 paczek o jednakowej maksymalnej pojemności x. Znajdź najmniejsze całkowite x, dla którego wszystkie przedmioty się zmieszczą.",
    "challenge": {
      "instruction": "Masz 20 przedmiotów i najwyżej 6 paczek o identycznej pojemności x. Znajdź minimalną całkowitą pojemność paczki metodą wyszukiwania binarnego po odpowiedzi.",
      "input": "20 przedmiotów; co najwyżej 6 paczek",
      "output": "4"
    },
    "solution": "n=17\nK=4\ndef mozliwe(x):\n    return (n+x-1)//x <= K\nl,p=1,n\nwhile l<p:\n    m=(l+p)//2\n    if mozliwe(m): p=m\n    else: l=m+1\nprint(l)",
    "starter": "# Najmniejsza pojemność\n",
    "check": {
      "stdout": "5"
    }
  },
  "adv": "",
  "visual": "binary",
  "complexity": "O(log R · koszt(możliwe))",
  "library": "",
  "level": "ALGORITHMY"
} satisfies Lesson;
