import type { Lesson } from '../../lesson';

export default {
  "id": "122",
  "title": "Programowanie dynamiczne (DP) na drzewie — najlepszy wynik w poddrzewie",
  "goal": "Zobaczysz, jak liczyć odpowiedź od liści w stronę korzenia.",
  "story": "W firmowej hierarchii pracownik może być przełożonym innych. Powiedzmy, że chcemy wybrać możliwie dużo osób, ale nie możemy wybrać jednocześnie osoby i jej bezpośredniego przełożonego. Dla każdego węzła trzymamy dwa wyniki: gdy go wybieramy i gdy go pomijamy. Wyniki dzieci łączymy od dołu. To programowanie dynamiczne na drzewie (DP, od Dynamic Programming) — każde poddrzewo dostarcza odpowiedzi większemu problemowi.",
  "steps": [
    "Dla węzła wyznacz dwa stany: wybrany i niewybrany",
    "Jeśli wybierasz węzeł, nie możesz wybrać żadnego dziecka",
    "Jeśli go pomijasz, dla każdego dziecka wybierz korzystniejszy stan",
    "Policz wartości rekurencyjnie i zapamiętaj wynik dla korzenia"
  ],
  "code": "dzieci = [[1, 2], [], []]\ndef dp(v):\n    wybrany, pomijany = 1, 0\n    for u in dzieci[v]:\n        a, b = dp(u)\n        wybrany += b\n        pomijany += max(a, b)\n    return wybrany, pomijany\nprint(max(dp(0)))",
  "output": "2",
  "explain": [
    "Korzeń ma dwoje dzieci",
    "Jeśli wybieramy korzeń, dzieci musimy pominąć: wynik 1",
    "Jeśli pomijamy korzeń, możemy wybrać oboje dzieci: wynik 2"
  ],
  "visual": "tree",
  "library": "",
  "complexity": "O(n) czasu, O(h) stosu rekurencji",
  "code_language": "Python",
  "deeper": "W pokazanym zadaniu szukamy największego zbioru wierzchołków drzewa, w którym żadne dwa wybrane wierzchołki nie są połączone krawędzią. Dla każdego węzła obliczamy dwa wyniki: gdy go wybieramy, i gdy go pomijamy. Właśnie dlatego funkcja dp(v) zwraca parę liczb.",
  "task": {
    "title": "Gwiazda z czterema dziećmi",
    "instruction": "Dla drzewa: jeden korzeń i cztery bezpośrednie dzieci, bez dalszych potomków, policz maksymalną liczbę wybranych węzłów przy zakazie wyboru sąsiadów.",
    "input": "korzeń + 4 liście",
    "output": "4",
    "hint": "Dla każdego węzła policz dwa przypadki: wybieram węzeł — nie wybieram jego dzieci; pomijam węzeł — mogę wybrać najlepszy wariant dla każdego dziecka.",
    "harder": "Dla ścieżki z pięciu węzłów policz maksymalny rozmiar zbioru niezależnego.",
    "challenge": {
      "instruction": "Dla ścieżki z pięciu węzłów policz maksymalny rozmiar zbioru niezależnego.",
      "input": "0-1-2-3-4",
      "output": "3"
    },
    "solution": "dzieci = [[1, 2, 3, 4], [], [], [], []]\ndef dp(v):\n    wybrany, pomijany = 1, 0\n    for u in dzieci[v]:\n        a, b = dp(u)\n        wybrany += b\n        pomijany += max(a, b)\n    return wybrany, pomijany\nprint(max(dp(0)))",
    "starter": "# Gwiazda z czterema dziećmi\n",
    "check": {
      "stdout": "4"
    }
  },
  "cat": 6,
  "level": "ALGORITHMY",
  "adv": "",
  "sample_input": ""
} satisfies Lesson;
