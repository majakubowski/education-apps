import type { Navigation } from './types';
import { useLayoutEffect, useState } from 'react';
import { initializeAcademy } from './academy';
import { LessonNavigation } from './LessonNavigation';

export function Academy() {
  const [navigation, setNavigation] = useState<Navigation>({
    chapters: [],
    progress: 0,
    progressLabel: '',
  });

  useLayoutEffect(() => {
    initializeAcademy(setNavigation);
  }, []);

  return (
    <>
      <header className="top">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            &lt;/&gt;
          </div>
          <div>
            <div className="brand-name">HTML Academy</div>
            <div className="brand-sub">Ćwicz, eksperymentuj, zobacz efekt</div>
          </div>
        </div>
        <div className="top-right">
          <div className="top-progress" aria-label="Postęp kursu">
            <div id="top-bar" style={{ width: navigation.progress + '%' }} />
          </div>
          <span className="top-count" id="top-count">
            {navigation.progressLabel}
          </span>
          <button
            className="menu-toggle"
            id="lesson-menu-toggle"
            type="button"
            aria-controls="lesson-sidebar"
            aria-expanded="false"
          >
            <span aria-hidden="true">☰</span> Menu
          </button>
        </div>
      </header>
      <div className="app">
        <div
          className="menu-shade"
          id="lesson-menu-shade"
          aria-hidden="true"
          hidden
        ></div>
        <aside
          className="sidebar"
          id="lesson-sidebar"
          aria-label="Lista lekcji"
        >
          <div className="sidebar-heading">
            <span>Program nauki</span>
            <span id="chapter-progress">
              {navigation.chapters.length} etapów
            </span>
          </div>
          <LessonNavigation navigation={navigation} />
          <div className="sidebar-foot">
            <div className="mini-note">
              Postępy i kod są zapisywane lokalnie w tej przeglądarce. Aplikacja
              nie wysyła ich na serwer.
            </div>
            <div className="progress-actions">
              <button
                className="text-button"
                id="export-progress"
                type="button"
              >
                Eksportuj postępy
              </button>
              <button
                className="text-button"
                id="import-progress"
                type="button"
              >
                Importuj postępy
              </button>
            </div>
            <input
              id="import-progress-file"
              type="file"
              accept="application/json,.json"
              hidden
            />
            <button className="text-button" id="reset-progress">
              Wyczyść wszystkie postępy
            </button>
          </div>
        </aside>
        <main className="academy-main">
          <div className="crumbs">
            <span id="crumb-chapter">HTML</span>
            <span className="crumb-dot"></span>
            <span id="crumb-num">Lekcja 1</span>
          </div>
          <div className="heading-row">
            <h1 id="lesson-title">Pierwsza strona</h1>
            <div className="lesson-counter" id="lesson-counter"></div>
          </div>
          <div
            className="lesson-mode-tabs"
            role="group"
            aria-label="Etap lekcji"
          >
            <button
              className="mode-tab active"
              id="open-theory"
              type="button"
              aria-pressed="true"
            >
              📖 1. Teoria
            </button>
            <button
              className="mode-tab"
              id="open-exercise"
              type="button"
              aria-pressed="false"
            >
              ⌨ 2. Ćwiczenie
            </button>
          </div>
          <section
            className="panel theory-panel"
            id="theory-view"
            aria-label="Lekcja teoretyczna"
          >
            <div className="theory-kicker" id="theory-kicker">
              Najpierw zrozum, potem napisz kod
            </div>
            <h2 id="theory-heading" tabIndex={-1}></h2>
            <p className="theory-lead" id="theory-lead"></p>
            <div id="wireframe-diagram" hidden></div>
            <div className="theory-grid" id="theory-overview">
              <div>
                <div className="theory-block-title">Przykład kodu</div>
                <pre className="theory-code" id="theory-code"></pre>
              </div>
              <div>
                <div className="theory-block-title">Jak to działa?</div>
                <ol className="theory-points" id="theory-points"></ol>
              </div>
            </div>
            <div className="theory-visual" id="theory-visual" hidden></div>
            <div className="theory-tip" id="theory-tip"></div>
            <div className="theory-extra" id="theory-extra"></div>
            <section id="theory-questions" hidden></section>
            <div className="theory-actions">
              <span className="theory-indicator">
                Możesz wrócić do teorii w dowolnej chwili.
              </span>
              <button
                className="btn btn-primary"
                id="theory-next"
                type="button"
              >
                Rozumiem — przejdź do zadania →
              </button>
            </div>
          </section>
          <div id="exercise-view" hidden>
            <div className="editor-context" id="editor-context"></div>
            <section className="panel palette-panel" id="wireframe-palette" aria-labelledby="palette-heading" hidden>
              <div className="palette-controls">
                <h3 id="palette-heading">Paleta kolorów</h3>
                <label htmlFor="palette-choice">Wybierz paletę</label>
                <select id="palette-choice"></select>
                <span id="exercise-scheme" hidden></span>
              </div>
              <p>Każda zmienna w <code>:root</code> przechowuje jeden kolor. Na przykład <code>var(--background)</code> pobiera kolor tła strony. Wybór palety zmienia te wartości w edytorze CSS.</p>
              <details>
                <summary>Gdzie są używane te kolory?</summary>
                <ul className="palette-swatches" id="palette-swatches"></ul>
              </details>
              <details>
                <summary>Jak wygenerować paletę w CSS?</summary>
                <p>Wybierz <strong>Generowana z OKLCH</strong>. Wartość <code>oklch(48% 0.15 295)</code> określa jasność, intensywność barwy i odcień koloru głównego.</p>
                <p><code>color-mix(in oklab, var(--primary) 18%, white)</code> miesza 18% koloru głównego z 82% bieli. <code>in oklab</code> określa sposób obliczenia mieszanki. Zwiększ udział koloru głównego, aby tło nagłówka dostało mocniejszy odcień.</p>
                <p>Zmień <code>295</code> na <code>145</code> przy <code>--primary</code> i zobacz, jak razem z kolorem głównym zmienią się tło, przyciski i inne kolory, które od niego zależą.</p>
              </details>
            </section>
            <details
              className="exercise-html-example"
              id="exercise-html-example"
              hidden
            >
              <summary>Pokaż przygotowany HTML</summary>
              <pre className="lab-code" id="exercise-html-code"></pre>
            </details>
            <div className="intro" id="exercise-intro">
              <section
                className="panel task-panel"
                aria-labelledby="task-label"
              >
                <div className="eyebrow">
                  <span className="eyebrow-icon" aria-hidden="true">
                    ◎
                  </span>
                  <span id="task-label">Twoje zadanie</span>
                </div>
                <div className="task-goal" id="task-goal"></div>
              </section>
              <section
                className="panel info-panel"
                aria-labelledby="info-heading"
              >
                <div className="info-title" id="info-heading">
                  💡 Warto wiedzieć
                </div>
                <div className="info-text" id="info-text"></div>
                <div className="info-actions">
                  <button className="btn-ghost" id="hint-btn">
                    Podpowiedź
                  </button>
                  <button className="btn-ghost" id="solution-btn">
                    Pokaż rozwiązanie
                  </button>
                </div>
                <div className="hint-box" id="hint-box" hidden></div>
              </section>
            </div>
            <nav
              className="panel emmet-links"
              id="emmet-links"
              aria-label="Lekcje Emmet"
            >
              <strong>Skróty Emmet — szybsze pisanie kodu</strong>
              <a href="?lekcja=emmet-html">Emmet — skróty HTML</a>
              <a href="?lekcja=emmet-css">Emmet — skróty CSS</a>
            </nav>
            <div className="workspace" id="exercise-workspace">
              <section className="panel work-panel" id="editor-panel" aria-label="Edytor kodu">
                <div className="work-top">
                  <div className="work-heading">⌨ Edytor kodu</div>
                  <div className="tabs" id="tabs">
                    <button
                      className="tab active"
                      id="tab-html"
                      aria-pressed="true"
                    >
                      HTML
                    </button>
                    <button className="tab" id="tab-css" aria-pressed="false">
                      CSS
                    </button>
                    <button
                      className="tab"
                      id="tab-javascript"
                      aria-pressed="false"
                      hidden
                    >
                      JavaScript
                    </button>
                  </div>
                </div>
                <div className="code-area">
                  <div id="fallback-editor">
                    <div
                      className="line-nums"
                      id="line-nums"
                      aria-hidden="true"
                    >
                      1
                    </div>
                    <pre
                      className="code-highlight"
                      id="highlighted"
                      aria-hidden="true"
                    ></pre>
                    <textarea
                      className="code-input"
                      id="editor"
                      aria-label="Kod do edycji"
                      spellCheck={false}
                      autoCapitalize="off"
                      autoComplete="off"
                      autoCorrect="off"
                      wrap="off"
                    ></textarea>
                  </div>
                  <div id="monaco-host" className="monaco-host" hidden></div>
                </div>
                <div className="editor-footer">
                  <span id="editor-status">HTML · Twój kod</span>
                  <span>
                    <span id="syntax-status" className="syntax-status"></span>
                    <span id="emmet-editor-shortcut">
                      {' '}
                      · Tab = Emmet / wcięcie (Esc zamyka podpowiedzi)
                    </span>{' '}
                    · Ctrl+Spacja = podpowiedzi
                    <span id="check-shortcut"> · Ctrl+Enter = sprawdź</span>
                  </span>
                </div>
              </section>
              <section
                className="panel work-panel"
                id="preview-panel"
                aria-label="Podgląd Twojej strony"
              >
                <div className="work-top">
                  <div className="work-heading" id="preview-heading">◩ Podgląd strony</div>
                  <div className="preview-controls">
                    <button
                      className="icon-btn active"
                      id="desktop-btn"
                      title="Widok komputerowy"
                      aria-pressed="true"
                    >
                      ▣ Komputer
                    </button>
                    <button
                      className="icon-btn"
                      id="phone-btn"
                      title="Widok mobilny"
                      aria-pressed="false"
                    >
                      ▯ Telefon
                    </button>
                  </div>
                </div>
                <div className="preview-surface">
                  <div className="preview-frame-shell" id="frame-shell">
                    <div className="preview-title-bar">
                      <span className="preview-title-label">Tytuł karty</span>
                      <span
                        className="preview-title"
                        id="preview-title"
                        aria-live="polite"
                      >
                        Brak tytułu
                      </span>
                    </div>
                    <iframe
                      id="preview-frame"
                      title="Bezpieczny podgląd wpisanego kodu"
                      sandbox="allow-same-origin"
                      referrerPolicy="no-referrer"
                    ></iframe>
                    <iframe
                      id="javascript-preview-frame"
                      title="Izolowany podgląd ćwiczenia JavaScript"
                      sandbox="allow-scripts"
                      referrerPolicy="no-referrer"
                      hidden
                    ></iframe>
                  </div>
                </div>
                <div
                  className="javascript-console"
                  id="javascript-console"
                  hidden
                >
                  <strong>Konsola JavaScript</strong>
                  <pre id="javascript-output" role="log"></pre>
                </div>
                <div className="editor-footer">
                  <span>Oddzielna, izolowana strona</span>
                  <span id="preview-mode">JavaScript wyłączony</span>
                </div>
              </section>
            </div>
            <div className="action-bar">
              <div className="action-left" id="exercise-actions">
                <button className="btn btn-primary" id="check-btn">
                  ✓ Sprawdź odpowiedź
                </button>
                <button className="btn btn-secondary" id="preview-btn">
                  ▷ Tylko podgląd
                </button>
              </div>
              <div className="action-right">
                <button className="btn btn-secondary" id="reset-code">
                  ↺ Przywróć kod
                </button>
                <button className="btn btn-next" id="next-btn">
                  Następne zadanie →
                </button>
              </div>
            </div>
            <section
              className="panel feedback"
              id="feedback"
              aria-live="polite"
            >
              <div className="feedback-top" id="feedback-title"></div>
              <div id="feedback-body"></div>
            </section>
          </div>
        </main>
      </div>
      <div className="toast" id="toast" role="status"></div>
    </>
  );
}
