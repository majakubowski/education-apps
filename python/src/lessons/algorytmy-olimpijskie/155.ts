import type { Lesson } from '../../lesson';

export default {
  "id": "155",
  "title": "Geometria: czy dwa odcinki się przecinają?",
  "goal": "Wykorzystasz orientację trzech punktów do badania przecięć.",
  "story": "Dwa odcinki na mapie mogą się krzyżować. Sama porównywalność ich współrzędnych nie wystarczy: trzeba sprawdzić, po których stronach prostej leżą końce drugiego odcinka. Przydaje się znak iloczynu wektorowego. W przypadkach współliniowych potrzebne jest dodatkowo sprawdzenie, czy zakresy współrzędnych się nakładają.",
  "steps": [
    "Policz orientację końców drugiego odcinka względem pierwszego",
    "Zrób to samo w drugą stronę",
    "Jeśli znaki są przeciwne po obu stronach, odcinki się przecinają",
    "Dla orientacji zerowej sprawdź nakładanie się zakresów"
  ],
  "code": "def orient(a, b, c):\n    return ((b[0] - a[0]) * (c[1] - a[1])\n            - (b[1] - a[1]) * (c[0] - a[0]))\n\ndef na_odcinku(a, b, p):\n    return (min(a[0], b[0]) <= p[0] <= max(a[0], b[0])\n            and min(a[1], b[1]) <= p[1] <= max(a[1], b[1]))\n\ndef przecinaja_sie(a, b, c, d):\n    o1 = orient(a, b, c)\n    o2 = orient(a, b, d)\n    o3 = orient(c, d, a)\n    o4 = orient(c, d, b)\n    if o1 == 0 and na_odcinku(a, b, c):\n        return True\n    if o2 == 0 and na_odcinku(a, b, d):\n        return True\n    if o3 == 0 and na_odcinku(c, d, a):\n        return True\n    if o4 == 0 and na_odcinku(c, d, b):\n        return True\n    return (o1 > 0) != (o2 > 0) and (o3 > 0) != (o4 > 0)\n\na, b = (0, 0), (2, 2)\nc, d = (0, 2), (2, 0)\nprint(\"TAK\" if przecinaja_sie(a, b, c, d) else \"NIE\")",
  "output": "TAK",
  "explain": [
    "orient(a, b, c) określa, po której stronie prostej AB znajduje się punkt C.",
    "Gdy końce odcinków leżą po przeciwnych stronach prostych, odcinki się przecinają.",
    "Funkcja na_odcinku() dodatkowo sprawdza przypadki współliniowe i dotknięcie końców odcinków.",
    "Kod zwraca TAK również wtedy, gdy odcinki mają wspólny koniec — takie zetknięcie liczymy jako przecięcie."
  ],
  "visual": "graph",
  "library": "",
  "complexity": "",
  "code_language": "Python",
  "deeper": "To kompletna wersja sprawdzania przecięcia dwóch domkniętych odcinków dla całkowitych współrzędnych. Zawiera sytuacje, w których odcinki leżą na jednej prostej lub tylko stykają się końcami. Uproszczony test samych przeciwnych znaków nie wystarczałby do wszystkich przypadków.",
  "task": {
    "title": "Dwa przecinające się odcinki",
    "instruction": "Dla A=(0,0), B=(2,2), C=(0,2), D=(2,0) określ, czy odcinki AB i CD się przecinają. Wypisz TAK lub NIE.",
    "input": "A(0,0),B(2,2),C(0,2),D(2,0)",
    "output": "TAK",
    "hint": "Oblicz cztery orientacje oraz sprawdź, czy któryś koniec leży na drugim odcinku. To ważne przy współliniowych odcinkach.",
    "harder": "Odcinki poziome od (0,0) do (2,0) oraz od (3,0) do (4,0) nie mają punktu wspólnego. Wypisz TAK lub NIE.",
    "challenge": {
      "instruction": "Odcinki poziome od (0,0) do (2,0) oraz od (3,0) do (4,0) nie mają punktu wspólnego. Wypisz TAK lub NIE.",
      "input": "(0,0)-(2,0) i (3,0)-(4,0)",
      "output": "NIE"
    },
    "solution": "def orient(a, b, c):\n    return ((b[0] - a[0]) * (c[1] - a[1])\n            - (b[1] - a[1]) * (c[0] - a[0]))\n\ndef na_odcinku(a, b, p):\n    return (min(a[0], b[0]) <= p[0] <= max(a[0], b[0])\n            and min(a[1], b[1]) <= p[1] <= max(a[1], b[1]))\n\ndef przecinaja_sie(a, b, c, d):\n    o1 = orient(a, b, c)\n    o2 = orient(a, b, d)\n    o3 = orient(c, d, a)\n    o4 = orient(c, d, b)\n    if o1 == 0 and na_odcinku(a, b, c):\n        return True\n    if o2 == 0 and na_odcinku(a, b, d):\n        return True\n    if o3 == 0 and na_odcinku(c, d, a):\n        return True\n    if o4 == 0 and na_odcinku(c, d, b):\n        return True\n    return (o1 > 0) != (o2 > 0) and (o3 > 0) != (o4 > 0)\n\na, b = (0, 0), (2, 2)\nc, d = (0, 2), (2, 0)\nprint(\"TAK\" if przecinaja_sie(a, b, c, d) else \"NIE\")",
    "starter": "# Dwa przecinające się odcinki\n",
    "check": {
      "stdout": "TAK"
    }
  },
  "cat": 8,
  "level": "OLIMPIADA",
  "adv": "",
  "sample_input": "",
  "prereq": "Lekcja 121: orientacja trzech punktów."
} satisfies Lesson;
