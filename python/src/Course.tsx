import { useEffect, useRef, useState } from 'react';
import { lessons } from './course';
import { Exercise } from './Exercise';
import { GROUPS } from './groups';
import { scenePlaceholder } from './hero';
import { Playground } from './playground/Playground';
import { keys, markCompleted, progressStore } from './progress';
import { Theory } from './Theory';
import { useProgress, type Progress } from './useProgress';

const store = progressStore(localStorage, new Set(lessons.map(lesson => lesson.id)));
const searchText = (text: string) => text.toLocaleLowerCase('pl').normalize('NFD').replace(/\p{Diacritic}/gu, '');

function AccountPanel({progress}: {progress: Progress}) {
  const {account, busy, ready, locked, completed, change} = progress;
  const local = store.loadCompleted();
  const name = account?.displayName?.trim() || account?.email || 'Konto Google';

  return <section className="progress-account" aria-label="Konto i synchronizacja postępu">
    <div className="google-sign-in" ref={progress.googleButton} hidden={Boolean(account) || !progress.googleReady} inert={busy} />
    {!account && <button disabled={!progress.canSignIn || busy} type="button" onClick={progress.signIn}>
      {progress.googleReady ? 'Zaloguj w osobnym oknie' : 'Zaloguj przez Google'}
    </button>}
    {account && <details className="account-profile">
      <summary><span className="account-avatar" aria-hidden="true">{name.slice(0, 1).toLocaleUpperCase('pl')}
        {account.photoURL?.startsWith('https://') && <img src={account.photoURL} alt="" width="34" height="34" referrerPolicy="no-referrer" onError={event => {event.currentTarget.hidden = true;}} />}
      </span><span className="account-name">{name}</span><span className="account-chevron">▾</span></summary>
      <div className="account-actions"><button disabled={busy} onClick={progress.signOut}>Wyloguj się</button></div>
    </details>}
    {account && ready && local.some(id => !completed.includes(id)) &&
      <button disabled={locked} onClick={() => void change(ids => local.reduce(markCompleted, ids))}>Przenieś postęp z tej przeglądarki</button>}
    {account && !ready && !busy && <button onClick={progress.retry}>Ponów odczyt postępu</button>}
    <p className="progress-status" role="status" id="accountStatus">{progress.error || (busy ? 'Synchronizowanie postępu…' :
      account ? 'Postęp jest zapisywany na koncie.' :
      progress.failed ? 'Logowanie jest niedostępne. Postęp jest zapisywany w tej przeglądarce.' :
      'Postęp jest zapisywany w tej przeglądarce.')}</p>
  </section>;
}

const views = [['lessons', 'Lekcje'], ['plan', 'Plan kursu'], ['about', 'O kursie']] as const;
type View = typeof views[number][0];

export function Course() {
  const [index, setIndex] = useState(() => {
    const id = new URLSearchParams(location.search).get('lesson') ?? store.get(keys.current, '001');
    return Math.max(0, lessons.findIndex(lesson => lesson.id === id));
  });
  const [view, setView] = useState<View>('lessons');
  const [exercise, setExercise] = useState(false);
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState(() => store.get<number[]>(keys.collapsed, []));
  const [menu, setMenu] = useState(false);
  const [editor, setEditor] = useState<{code: string; stdin?: string[]}>();
  const dialog = useRef<HTMLDialogElement>(null);
  const progress = useProgress(store);
  const lesson = lessons[index];
  const groups = GROUPS.map(([title, description], cat) => ({
    title, description,
    entries: lessons.flatMap((item, position) => item.cat === cat ? [{item, position}] : []),
  }));

  function select(position: number) {
    setIndex(position);
    store.set(keys.current, lessons[position].id);
    setView('lessons');
    setExercise(false);
    setMenu(false);
    window.scrollTo(0, 0);
  }

  function toggle(cat: number) {
    const next = collapsed.includes(cat) ? collapsed.filter(group => group !== cat) : [...collapsed, cat];
    store.set(keys.collapsed, next);
    setCollapsed(next);
  }

  function exportProgress() {
    const data = {app: 'PyKwarc', version: 2, exportedAt: new Date().toISOString(), completed: progress.completed, notes: store.get(keys.notes, {})};
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pykwarc_postep.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  useEffect(() => {
    if (editor && !dialog.current?.open) dialog.current?.showModal();
  }, [editor]);

  useEffect(() => {
    function closeMenu(event: KeyboardEvent) {
      if (event.key === 'Escape' && !dialog.current?.open) setMenu(false);
    }
    document.addEventListener('keydown', closeMenu);
    return () => document.removeEventListener('keydown', closeMenu);
  }, []);

  const matching = groups.map(group => group.entries.filter(({item}) =>
    searchText([item.title, item.goal, item.story, item.library].join(' ')).includes(searchText(query.trim()))));

  return <>
    <div className="app">
      <header className="topbar">
        <div className="brand"><div className="brand-icon">Py</div><div><h1>PyKwarc</h1><small>Python od zera • matura • olimpiada</small></div></div>
        <nav className="topnav" aria-label="Nawigacja główna">
          {views.map(([id, label]) => <button key={id} className={`nav-btn ${view === id ? 'active' : ''}`}
            onClick={() => {setView(id); setMenu(false); window.scrollTo(0, 0);}}>{label}</button>)}
        </nav>
        <div className="topbar-actions">
          <button className="play-btn" aria-haspopup="dialog" onClick={() => setEditor({code: ''})}>▶ Edytor Python</button>
          <button className="mobile-menu" aria-controls="sidebar" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰ Menu</button>
        </div>
      </header>
      <div id="menuShade" className={`top-clear ${menu ? '' : 'hidden'}`} onClick={() => setMenu(false)} />
      <aside id="sidebar" className={menu ? 'open' : undefined}>
        <div className="sidebar-title">Spis lekcji</div>
        <div className="search-container">
          <label className="search-label" htmlFor="lessonSearch">Szukaj w kursie</label>
          <input className="search-box" id="lessonSearch" type="search" value={query} onChange={event => setQuery(event.target.value)} />
          <span className="search-count">{query ? matching.reduce((count, items) => count + items.length, 0) + ' z ' : ''}{lessons.length} lekcji</span>
        </div>
        <nav aria-label="Lista lekcji">{groups.map(({title, entries}, cat) => {
          const items = matching[cat];
          if (!items.length) return null;
          const open = Boolean(query) || !collapsed.includes(cat);
          return <div className="chapter-group" key={title}>
            <button className="chapter-button" aria-expanded={open} onClick={() => toggle(cat)}>
              <span>{title} <small>{entries.filter(({item}) => progress.completed.includes(item.id)).length}/{entries.length}</small></span>
              <span>{open ? '▾' : '▸'}</span>
            </button>
            <div className="chapter-list" hidden={!open}>{items.map(({item, position}) => {
              const active = index === position && view === 'lessons';
              const done = progress.completed.includes(item.id);
              return <button key={item.id} className={`lesson-link ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                aria-current={active ? 'page' : undefined} onClick={() => select(position)}><span className="dot">{done ? '✓' : item.id}</span>{item.title}</button>;
            })}</div>
          </div>;
        })}</nav>
        <div className="sidebar-progress"><b>Postęp kursu</b><small>{progress.completed.length} / {lessons.length}</small>
          <div className="progress-track"><div className="progress-value" style={{width: `${progress.completed.length * 100 / lessons.length}%`}} /></div>
        </div>
        <AccountPanel progress={progress} />
        <div className="sidebar-foot">
          <button type="button" disabled={Boolean(progress.account && !progress.ready)} onClick={exportProgress}>Eksportuj postęp i notatki</button>
          <button type="button" disabled={progress.locked} onClick={() => {
            if (confirm('Wyzerować postępy w kursie?')) void progress.change(() => []);
          }}>Wyzeruj postęp</button>
        </div>
      </aside>
      <main id="main">
        {view === 'lessons' && <>
          <section className="hero">
            <div className="hero-bg" style={{backgroundImage: `url("${scenePlaceholder}")`}} /><div className="hero-vignette" />
            <div className="hero-body">
              <div className="breadcrumbs">{GROUPS[lesson.cat][0]} › <strong>Lekcja {lesson.id}</strong></div>
              <h2>{lesson.title}</h2>
            </div>
            <div className="mascot-bubble">
              <div className="mascot-row">
                <svg className="coach-avatar" viewBox="0 0 64 64" aria-hidden="true">
                  <defs>
                    <linearGradient id="kwarc-face" x1="0" y1="0" x2="1" y2="1">
                      <stop stopColor="#d7bbdd" />
                      <stop offset="1" stopColor="#88678b" />
                    </linearGradient>
                  </defs>
                  <path d="M21 12 Q16 3 9 6 M43 12 Q48 3 55 6" stroke="#ad8cbd" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M15 26Q8 41 10 58H54Q58 43 48 25Z" fill="#48374f" stroke="#99779c" strokeWidth="2" />
                  <path d="M11 22Q13 10 32 10Q51 10 53 26Q52 45 33 47Q14 44 11 22Z" fill="url(#kwarc-face)" stroke="#e0bee1" strokeWidth="1.5" />
                  <rect x="20" y="24" width="4" height="13" rx="2" fill="#ffd28b" />
                  <rect x="30" y="24" width="4" height="13" rx="2" fill="#ffd28b" />
                  <rect x="40" y="24" width="4" height="13" rx="2" fill="#ffd28b" />
                </svg>
                <div>
                  <span className="speaker">Kwarc · przewodnik</span>
                  <p>{lesson.goal}</p>
                </div>
              </div>
            </div>
          </section>
          <nav className="tabs" aria-label="Zakładki lekcji">
            <button className={`tab ${!exercise ? 'active' : ''}`} aria-pressed={!exercise} onClick={() => setExercise(false)}>Lekcja i przykład</button>
            <button className={`tab ${exercise ? 'active' : ''}`} aria-pressed={exercise} onClick={() => setExercise(true)}>Ćwiczenia</button>
          </nav>
          {exercise
            ? <Exercise key={lesson.id} lesson={lesson} store={store} progress={progress} />
            : <article className="content-card"><Theory key={lesson.id} lesson={lesson} onOpen={(code, stdin) => setEditor({code, stdin})} /></article>}
          <footer className="action-footer">
            <button className="pager" disabled={index === 0} onClick={() => select(index - 1)}>← Poprzednia lekcja</button>
            <button className="pager next" disabled={index === lessons.length - 1} onClick={() => select(index + 1)}>Następna lekcja →</button>
          </footer>
        </>}
        {view === 'plan' && <div className="plan-view"><h2>Program nauki</h2><p>{lessons.length} lekcje w {groups.length} działach.</p>
          <div className="plan-grid">{groups.map(({title, description, entries}) => <section className="plan-tile" key={title}>
            <h3>{title}</h3><p>{description}</p><p>Ukończone: {entries.filter(({item}) => progress.completed.includes(item.id)).length} / {entries.length}</p>
            <button className="plan-card-button" onClick={() => select(entries[0].position)}>Rozpocznij dział →</button>
          </section>)}</div>
        </div>}
        {view === 'about' && <article className="content-card"><h2>O kursie</h2>
          <p>PyKwarc prowadzi od pierwszego programu do algorytmów maturalnych i olimpijskich. Przykłady i ćwiczenia uruchomisz w przeglądarce.</p>
          <p>Szkice i notatki zapisują się lokalnie. Zaloguj się przez Google, aby zapisywać zaliczenia na koncie.</p>
          <h3>Zbiory zadań</h3><ul>
            <li><a href="https://egzaminy.gov.pl/egzamin-maturalny/materialy-egzaminacyjne">Arkusze CKE</a></li>
            <li><a href="https://oij.edu.pl/zbior_zadan/">Olimpiada Informatyczna Juniorów</a></li>
            <li><a href="https://www.oi.edu.pl/l/oi_zadania/">Archiwum Olimpiady Informatycznej</a></li>
            <li><a href="https://szkopul.edu.pl/">Szkopuł</a></li>
            <li><a href="https://cses.fi/problemset/">CSES Problem Set</a></li>
          </ul>
        </article>}
      </main>
    </div>
    <dialog ref={dialog} id="playgroundDialog" aria-labelledby="playgroundTitle" onClose={() => setEditor(undefined)}>
      <div className="playground-header"><strong id="playgroundTitle">Edytor Python</strong>
        <form method="dialog"><button className="play-btn close-playground" aria-label="Zamknij">×</button></form></div>
      {editor && <Playground embedded {...editor} onClose={() => dialog.current?.close()} />}
    </dialog>
  </>;
}
