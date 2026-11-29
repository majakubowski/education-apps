const escapeHTML = (s: unknown) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const DOCSTART = `<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <title>Moja strona</title>\n</head>\n<body>\n  <!-- Tutaj dodaj elementy -->\n</body>\n</html>`;

const SMALLSITE = `<header>\n  <h1>Klub odkrywców</h1>\n  <nav><a href="#start">Start</a> <a href="#o-nas">O nas</a> <a href="#kontakt">Kontakt</a></nav>\n</header>\n<main>\n  <section class="card">\n    <h2>Poznaj nas!</h2>\n    <p>Lubimy odkrywać nowe miejsca i uczyć się nowych rzeczy.</p>\n  </section>\n</main>\n<footer>Strona szkolnego klubu</footer>`;

const LAYOUT = `<header><h1>Szkolny blog</h1><nav><a href="#">Start</a> <a href="#">Artykuły</a> <a href="#">Kontakt</a></nav></header>\n<div class="layout">\n  <main class="card"><h2>Nowy wpis</h2><p>Witamy na naszym blogu!</p></main>\n  <aside class="card"><h2>Na skróty</h2><p>Ważne informacje</p></aside>\n</div>\n<footer>Projekt szkolny</footer>`;

const IMG = 'krajobraz.svg';

const JS_START_PAGE =
  '<h1>JavaScript w praktyce</h1>\n<p>Wynik zobaczysz w konsoli pod podglądem.</p>';

const JS_FORM = `<h1>Klub szkolny</h1>
<form>
  <label for="imie">Imię</label>
  <input id="imie" type="text" placeholder="np. Ola">
  <button id="pokaz" type="button">Pokaż</button>
</form>
<p id="wynik" aria-live="polite"></p>`;

const JS_SAMPLES = ['Alicja', 'Bartek'];

const GALLERY_HTML = `<section class="galeria" aria-label="Galeria">
  <article class="wyrozniona">Góry</article>
  <article>Las</article>
  <article>Jezioro</article>
  <article>Łąka</article>
  <article>Morze</article>
  <article>Rzeka</article>
  <article>Wyspa</article>
</section>`;

const GALLERY = `${GALLERY_HTML}
<style>
  .galeria > article {
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid #8796ce;
    border-radius: 8px;
    background: #e6edff;
  }
  .galeria > .wyrozniona { background: #dcf5ed; }
</style>`;

const GRID_GALLERY = `.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}`;

const signupForm = `<form id="zapisy">
  <label for="imie">Imię</label>
  <input id="imie" name="imie" required>
  <label for="aktywnosc">Aktywność</label>
  <select id="aktywnosc" name="aktywnosc">
    <option value="planszówki">Planszówki</option>
    <option value="robotyka">Robotyka</option>
  </select>
  <button type="submit">Zapisz się</button>
</form>
<p id="wynik" aria-live="polite"></p>`;

const signupScript = `const formularz = document.querySelector("#zapisy");
const wynik = document.querySelector("#wynik");

function obsluzFormularz(event) {
  event.preventDefault();
  const imie = formularz.elements.imie.value;
  const aktywnosc = formularz.elements.aktywnosc.value;
  wynik.textContent = imie + " — wybrana aktywność: " + aktywnosc + ".";
}

formularz.addEventListener("submit", obsluzFormularz);`;

const signupStarter = `const formularz = document.querySelector("#zapisy");
const wynik = document.querySelector("#wynik");

function obsluzFormularz(event) {
  // Zatrzymaj wysłanie, odczytaj oba pola i wstaw komunikat.
}

// Podłącz funkcję do zdarzenia submit na formularzu.`;

const signupSamples = [
  { fields: { imie: 'Alicja', aktywnosc: 'planszówki' } },
  { fields: { imie: 'Bartek', aktywnosc: 'robotyka' } },
  { fields: { imie: 'Alicja', aktywnosc: 'robotyka' } },
];

export {
  escapeHTML,
  DOCSTART,
  SMALLSITE,
  LAYOUT,
  IMG,
  JS_START_PAGE,
  JS_FORM,
  JS_SAMPLES,
  GALLERY_HTML,
  GALLERY,
  GRID_GALLERY,
  signupForm,
  signupScript,
  signupStarter,
  signupSamples,
};
