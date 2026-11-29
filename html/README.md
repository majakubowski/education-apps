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
