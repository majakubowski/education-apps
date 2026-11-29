import type { Lesson } from '../../lesson';

export default {
  "id": "077",
  "cat": 4,
  "title": "Sito Eratostenesa: wiele liczb pierwszych",
  "goal": "Znajdziesz wszystkie liczby pierwsze do zadanego limitu.",
  "story": "Gdy musisz sprawdzić jedną liczbę, wystarcza test do √n. Ale gdy pytasz o wszystkie liczby pierwsze do miliona, wielokrotne sprawdzanie staje się wolniejsze. Sito działa inaczej: zapisujemy wszystkie liczby jako potencjalnie pierwsze i systematycznie skreślamy wielokrotności 2, 3, 5 itd.",
  "steps": [
    "Utwórz listę wartości logicznych dla 0..n",
    "Oznacz 0 i 1 jako niepierwsze",
    "Dla kolejnego p, jeśli jeszcze jest pierwsze, skreśl p*p, p*p+p itd.",
    "Zakończ, gdy p*p>n",
    "Wypisz wszystkie nieskreślone indeksy"
  ],
  "code": "n = 20\npierwsza = [True] * (n+1)\npierwsza[0] = pierwsza[1] = False\nfor p in range(2, int(n**0.5)+1):\n    if pierwsza[p]:\n        for x in range(p*p, n+1, p):\n            pierwsza[x] = False\nprint([i for i in range(n+1) if pierwsza[i]])",
  "output": "[2, 3, 5, 7, 11, 13, 17, 19]",
  "explain": [
    "Wielokrotności 2 usuwają liczby parzyste większe od 2",
    "Potem 3 usuwa m.in. 9 i 15",
    "Zaczynamy od p*p, bo mniejsze wielokrotności zostały skreślone wcześniej"
  ],
  "task": {
    "title": "Sito do 10",
    "input": "10",
    "output": "2 3 5 7",
    "hint": "Zbuduj sito i wypisz pierwsze do 10 oddzielone spacją.",
    "harder": "Policz liczbę pierwszych do 1000.",
    "instruction": "Zbuduj sito Eratostenesa wyznaczające liczby pierwsze od 2 do 10 włącznie. Wypisz je rosnąco, oddzielone pojedynczymi spacjami.",
    "challenge": {
      "instruction": "Zbuduj sito do 1000 włącznie. Wypisz, ile liczb pierwszych znajduje się w tym przedziale.",
      "input": "2..1000",
      "output": "168"
    },
    "solution": "n = 10\npierwsza = [True] * (n+1)\npierwsza[0] = pierwsza[1] = False\nfor p in range(2, int(n**0.5)+1):\n    if pierwsza[p]:\n        for x in range(p*p, n+1, p):\n            pierwsza[x] = False\nprint(*(i for i in range(n+1) if pierwsza[i]))",
    "starter": "# Sito do 10\n",
    "check": {
      "stdout": "2 3 5 7"
    }
  },
  "adv": "",
  "visual": "sieve",
  "complexity": "O(n log log n) czasu, O(n) pamięci",
  "library": "",
  "level": "PRAKTYKA"
} satisfies Lesson;
