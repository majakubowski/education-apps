# HTML Academy

W katalogu `html` użyj Node.js 24 i uruchom:

```sh
npm ci
npm run dev
```

`npm run build` tworzy samodzielny plik `dist/index.html` z osadzonym kodem aplikacji i stylami. React, React DOM, Monaco, Emmet i Prism są pobierane
z jsDelivr podczas uruchamiania, więc wymagają połączenia z internetem. Możesz otworzyć go w przeglądarce lub skopiować do katalogu
publikowanego przez GitHub Pages. Aby zachować odnośnik z głównej strony
Education Apps, umieść wygenerowany plik pod ścieżką `html/index.html`
w publikowanej witrynie.

Workflow **Build HTML Academy** buduje kurs po zmianach na branchu `refactor`.
Możesz również uruchomić go ręcznie po udostępnieniu workflow na domyślnym
branchu repozytorium. W wynikach uruchomienia pobierz artefakt `html-academy`,
który zawiera plik `index.html` gotowy do publikacji.

## Testy i TypeScript

`npm test` uruchamia testy Vitest dla programu kursu, zaliczania ćwiczeń
i importu postępów. `npm run typecheck` sprawdza typy bez generowania plików.
Workflow GitHub Actions wykonuje obie kontrole przed buildem.

## Edycja lekcji

Każda lekcja ma własny plik w `src/lessons/<dział>/`. Przykładowo w
`src/lessons/szkielet-strony/01-pierwszy-dokument-html.ts` znajdziesz teorię
(`theory`), polecenie (`goal`), kod startowy, rozwiązanie, podpowiedzi i reguły
zaliczania (`checks`). Wspólne reguły i przykłady są w `src/lessons/checks.ts`
i `src/lessons/examples.ts`.

Przy dodawaniu lekcji nadaj jej kolejny wolny identyfikator `id`, ustaw
`chapter` na indeks działu z tablicy `chapters` i dopisz import oraz wpis
na końcu tablicy `lessons` w `src/course.ts`. Menu grupuje lekcje według działów.
Zachowaj identyfikatory istniejących lekcji, ponieważ są używane w zapisanych
postępach i szkicach.
