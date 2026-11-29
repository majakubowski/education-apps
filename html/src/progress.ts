import type { Draft, Progress } from './types';

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

export function normalizeImportedState(value: unknown, lessonIds: number[]): Progress {
  if (!isRecord(value)) throw new Error('Nieprawidłowy format pliku.');
  const payload =
    value.format === 'html-academy-progress' && value.version === 1 ? value.progress : value;
  if (!isRecord(payload) || !Array.isArray(payload.completed) || !isRecord(payload.drafts)) {
    throw new Error('Plik nie zawiera prawidłowych postępów kursu.');
  }

  const validIds = new Set(lessonIds);
  const isLessonId = (id: unknown): id is number => typeof id === 'number' && validIds.has(id);
  const completed = [...new Set(payload.completed.filter(isLessonId))];
  const drafts: Record<string, Draft> = {};
  for (const [id, draft] of Object.entries(payload.drafts)) {
    if (id !== String(Number(id)) || !isLessonId(Number(id)) || !isRecord(draft)) continue;
    const clean: Draft = {};
    if (typeof draft.html === 'string') clean.html = draft.html;
    if (typeof draft.css === 'string') clean.css = draft.css;
    if (typeof draft.javascript === 'string') clean.javascript = draft.javascript;
    else if (typeof draft.js === 'string') clean.javascript = draft.js;
    if (Object.keys(clean).length) drafts[id] = clean;
  }
  return { completed, drafts, lastId: isLessonId(payload.lastId) ? payload.lastId : 1 };
}
