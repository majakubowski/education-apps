import type { Lesson } from '../../lesson';

export default {
  "id": "149",
  "cat": 8,
  "title": "KMP (Knuth–Morris–Pratt): wyszukiwanie wzorca bez cofania po tekście",
  "goal": "Znajdziesz napis w dłuższym tekście z wykorzystaniem prefiksów.",
  "story": "Gdy szukamy słowa w długim tekście, nie chcemy po niezgodności wracać do początku całego już obejrzanego fragmentu. Algorytm KMP (Knuth–Morris–Pratt, od nazwisk twórców) zapamiętuje informację o tym, jaka część sprawdzonego wzorca jednocześnie pasuje jako jego początek i koniec. Umożliwia przeszukiwanie tekstu liniowo.",
  "steps": [
    "Przygotuj funkcję prefiksową wzorca",
    "Czytaj kolejne znaki tekstu",
    "Przy niezgodności cofnij długość dopasowania przez pi[j−1]",
    "Przy zgodności zwiększ j",
    "Kiedy j osiągnie długość wzorca, znaleziono wystąpienie"
  ],
  "code": "def pi(s):\n    p=[0]*len(s)\n    for i in range(1,len(s)):\n        j=p[i-1]\n        while j and s[i]!=s[j]:j=p[j-1]\n        if s[i]==s[j]:j+=1\n        p[i]=j\n    return p\nprint(pi(\"ababaca\"))",
  "output": "[0, 0, 1, 2, 3, 0, 1]",
  "explain": [
    "Prefiks długości 1 powtarza się jako sufiks dla \"aba\"",
    "Dla \"abab\" najdłuższe pasujące części mają długość 2",
    "Po niedopasowaniu nie zaczynamy porównywania wszystkiego od nowa"
  ],
  "task": {
    "title": "Funkcja prefiksowa",
    "input": "aaaa",
    "output": "[0, 1, 2, 3]",
    "hint": "Zaimplementuj budowanie pi dla czterech liter a.",
    "harder": "Połącz z szukaniem wzorca w tekście.",
    "instruction": "Napisz funkcję prefiksową KMP dla napisu „aaaa”. Wypisz tablicę pi w formacie listy Pythona.",
    "challenge": {
      "instruction": "Zbuduj wyszukiwanie wzorca z pomocą KMP. Wypisz indeksy (od zera), od których zaczyna się wzorzec w tekście.",
      "input": "tekst=\"ababa\", wzorzec=\"aba\"",
      "output": "0 2"
    },
    "solution": "def pi(s):\n    p=[0]*len(s)\n    for i in range(1,len(s)):\n        j=p[i-1]\n        while j and s[i]!=s[j]:j=p[j-1]\n        if s[i]==s[j]:j+=1\n        p[i]=j\n    return p\nprint(pi(\"aaaa\"))",
    "starter": "# Funkcja prefiksowa\n",
    "check": {
      "stdout": "[0, 1, 2, 3]"
    }
  },
  "adv": "",
  "visual": "string",
  "complexity": "O(długości wzorca + tekstu)",
  "library": "",
  "level": "OLIMPIADA",
  "deeper": "KMP to algorytm Knutha–Morrisa–Pratta do wyszukiwania wzorca w tekście. Jego kluczową pomocą jest tablica prefiksowa: mówi, jaką długość początku wzorca można zachować po nieudanym dopasowaniu. Dzięki temu nie rozpoczynamy porównywania od zera przy każdej niezgodności."
} satisfies Lesson;
