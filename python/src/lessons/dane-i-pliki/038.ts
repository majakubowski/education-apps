import type { Lesson } from '../../lesson';

export default {
  "id": "038",
  "cat": 2,
  "title": "Słownik dict: wartość pod własnym kluczem",
  "goal": "Zbudujesz katalog, w którym wyszukujemy po nazwie, a nie po numerze.",
  "story": "W dzienniku ocen łatwiej odszukać ucznia po nazwisku niż po pozycji w tablicy. Słownik mapuje klucz (np. imię) na wartość (np. punkty).",
  "steps": [
    "Utwórz słownik w nawiasach klamrowych",
    "Odczytaj wartość za pomocą klucza",
    "Dopisz nowy klucz lub nadpisz istniejący",
    "Używaj get, gdy klucz może nie istnieć"
  ],
  "code": "punkty = {\"Ala\": 5, \"Ola\": 3}\nprint(punkty[\"Ala\"])\npunkty[\"Jan\"] = 7\nprint(punkty.get(\"Ewa\", 0))",
  "output": "5\n0",
  "explain": [
    "Klucze tekstowe pozwalają wyszukiwać dane po nazwie",
    "get zwraca wartość domyślną 0, jeśli Ewa nie istnieje",
    "Zwykły zapis punkty[\"Ewa\"] zgłosiłby KeyError"
  ],
  "task": {
    "title": "Dla {\"kot\":4,\"pies\":2} wypisz wartość \"pies\"",
    "input": "pies",
    "output": "2",
    "hint": "Używaj get, gdy klucz może nie istnieć",
    "harder": "get(\"ryba\", 0) daje 0",
    "instruction": "Utwórz słownik {\"kot\":4,\"pies\":2}. Odczytaj i wypisz liczbę przypisaną do klucza „pies”.",
    "challenge": {
      "instruction": "Utwórz słownik {\"kot\":4,\"pies\":2}. Za pomocą get() pobierz wartość dla nieistniejącego klucza „ryba”, przyjmując domyślnie zero.",
      "input": "klucz=\"ryba\"",
      "output": "0"
    },
    "solution": "liczniki = {\"kot\": 4, \"pies\": 2}\nprint(liczniki[\"pies\"])",
    "starter": "# Dla {\"kot\":4,\"pies\":2} wypisz wartość \"pies\"\n",
    "check": {
      "stdout": "2"
    }
  },
  "adv": "",
  "visual": null,
  "complexity": "",
  "library": "",
  "level": "START"
} satisfies Lesson;
