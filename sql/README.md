# SQLKwarc

Samodzielny kurs SQL w jednym pliku HTML. Dziewięć lekcji, interaktywny ERD, Monaco Editor i DuckDB-Wasm w Web Workerze. Do pobrania bibliotek z CDN potrzebny jest internet. SQL wykonuje się w przeglądarce.

## Uruchomienie

Otwórz `index.html` albo uruchom statyczny serwer HTTP. W repozytorium strona jest publikowana pod `sql/index.html`. Menu po lewej pozwala wybierać rozdziały i piaskownicę.

## Testy

Node.js 24: `node --test sql/tests/course.test.cjs` z katalogu głównego. Testy sprawdzają składnię JS, rejestr lekcji, zapytania referencyjne na dwóch zbiorach w SQLite i limit rozmiaru dokumentu. Nie zastępują testów przeglądarkowych DuckDB-Wasm, Monaco ani Firebase.

## Firebase

Korzystamy z publicznej konfiguracji projektu Education Apps używanej przez PyKwarca. Google One Tap + przycisk logowania działają na skonfigurowanym originie `https://majakubowski.github.io`.

Każda lekcja oraz piaskownica mają oddzielny dokument:

```
users/{uid}/courses/sql-select
users/{uid}/courses/sql-where
...
users/{uid}/courses/sql-sandbox
```

Dokument zawiera `version`, `rev`, `payload` (JSON jako string), `completed`, `updatedAt`. Payload obejmuje polecenia odtwarzające tabele, dane i indeksy, kod SQL, układ diagramu, zoom i wybraną tabelę. Lokalnie dane są zapisywane w IndexedDB, osobno dla gościa i każdego UID. Konflikt rewizji wymaga wyboru lokalnej lub zdalnej wersji; odczyt chmury następuje przy zmianie lekcji, logowaniu lub ręcznym wczytaniu. Brak synchronizacji na żywo między urządzeniami.

Limit payloadu to 900 KiB UTF-8. Nie dzielimy danych na fragmenty. Większy zapis pozostaje lokalnie; użytkownik otrzymuje komunikat o błędzie i może wyeksportować projekt. Poprzedni dokument Firebase pozostaje niezmieniony. Zapisy są opóźnione o 700 ms po interakcji, więc zamknięcie karty natychmiast po zmianie może przerwać ostatni zapis.

**Sprawdź reguły Firestore w konsoli Firebase**. Jeśli istniejąca reguła obejmuje `users/{uid}/courses/{courseId}` i zezwala tylko właścicielowi na zapis i odczyt, konfiguracja powinna wystarczyć. Jeśli kursy są ograniczone do listy ID, dodaj `sql-*`. Przykładowy dodatkowy match (w ramach `match /databases/{database}/documents`):

```text
match /users/{uid}/courses/{courseId} {
  allow read, write: if request.auth != null
                     && request.auth.uid == uid
                     && courseId.matches('sql-[a-z0-9]+');
}
```

Nie zastępuj nim reguł pozostałych kursów. Konfiguracja Google OAuth i reguły produkcyjnego Firebase nie są zmieniane przez ten PR.

## Zakres zapisu

Jak w PoC v4, zapis odtwarza tabele i indeksy schematu `main`. Widoki, sekwencje, cykliczne FK i kolumny generowane nie są obsługiwane przez obecny mechanizm eksportu; aplikacja zgłasza błąd zamiast zapisać niekompletną kopię. Dozwolone typy i DDL zależą od DuckDB. Dialekt kursu nie jest w 100% zgodny z MySQL/MariaDB.
