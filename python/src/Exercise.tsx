import { useState } from 'react';
import { passes, type Lesson, type RunResult } from './lesson';
import { Playground } from './playground/Playground';
import { keys, markCompleted, type progressStore } from './progress';
import type { Progress } from './useProgress';

type Store = ReturnType<typeof progressStore>;

export function Exercise({lesson, store, progress}: {lesson: Lesson; store: Store; progress: Progress}) {
  const {task, id} = lesson;
  const [initialCode] = useState(() => store.get<Record<string, string>>(keys.drafts, {})[id] ?? task.starter);
  const [notes, setNotes] = useState(() => store.get<Record<string, string>>(keys.notes, {})[id] ?? '');
  const [verdict, setVerdict] = useState('');
  const done = progress.completed.includes(id);

  async function check(result: RunResult) {
    if (!passes(task.check, result)) {
      setVerdict(result.error ? 'Uruchomienie zakończyło się błędem.' : 'Porównaj wynik z oczekiwanym i spróbuj ponownie.');
      return;
    }
    if (done || await progress.change(ids => markCompleted(ids, id))) {
      setVerdict('✓ Ćwiczenie zaliczone');
    } else {
      setVerdict('Wynik poprawny. Uruchom program ponownie, aby zapisać zaliczenie.');
    }
  }

  return <div className="lesson-layout practice-mode">
    <article className="content-card">
      <div className="practice-scenario">
        <h2>{task.title}</h2>
        <p>{task.instruction}</p>
        <div className="task-label">Dane do zadania</div>
        <pre className="task-io input">{task.input}</pre>
        {task.stdin && <p>Dane wejściowe są podawane automatycznie podczas uruchomienia ćwiczenia.</p>}
        {task.files && <p>Pliki wejściowe czekają w edytorze.</p>}
        <details className="exercise-tip"><summary>Podpowiedź</summary><p>{task.hint}</p></details>
        <details className="lesson-answer"><summary>Oczekiwany wynik głównego zadania</summary><pre className="task-io">{task.output}</pre></details>
        <details className="example-solution"><summary>Przykładowe rozwiązanie</summary><pre className="python"><code>{task.solution}</code></pre></details>
        <Playground embedded code={initialCode} stdin={task.stdin} files={task.files}
          onDraft={code => store.saveDraft(id, code)} onResult={check} onRun={() => setVerdict('')} />
        <p role="status" data-testid="exercise-result">{verdict}</p>
      </div>
      <details className="practice-scenario"><summary>Wynik przykładu z teorii</summary><pre className="task-io">{lesson.output}</pre></details>
      {task.challenge && <div className="practice-scenario">
        <h3>Trudniejszy wariant</h3><p>{task.challenge.instruction}</p><pre className="task-io">{task.challenge.input}</pre>
        <details className="lesson-answer"><summary>Porównaj wynik</summary><pre className="task-io">{task.challenge.output}</pre></details>
      </div>}
    </article>
    <section className="task-card lesson-notes" aria-label="Moje notatki i postęp">
      <h3>Twoja praca</h3>
      <p data-testid="lesson-progress">{done ? '✓ Ukończono' : 'Lekcja w toku'}</p>
      {done && <button className="done-btn done" type="button" disabled={progress.locked}
        onClick={() => void progress.change(ids => ids.filter(item => item !== id))}>Cofnij zaliczenie</button>}
      <div className="notes-wrap">
        <label htmlFor="notesArea">Moje notatki</label>
        <textarea className="notes-area" id="notesArea" value={notes} onChange={event => {
          const value = event.target.value;
          setNotes(value);
          store.set(keys.notes, {...store.get<Record<string, string>>(keys.notes, {}), [id]: value});
        }} />
      </div>
    </section>
  </div>;
}
