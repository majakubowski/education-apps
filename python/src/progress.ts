import { OLD_TO_NEW, V4_IDS } from './numbering';

export const keys = {
  completed: 'pykwarc_v2_done',
  notes: 'pykwarc_v2_notes',
  current: 'pykwarc_v2_current',
  collapsed: 'pykwarc_v2_collapsed',
  drafts: 'pykwarc_v2_drafts',
};

export interface ProgressStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function progressStore(storage: ProgressStorage, ids: ReadonlySet<string>) {
  function get<T>(key: string, fallback: T): T {
    try {
      return JSON.parse(storage.getItem(key) ?? 'null') ?? fallback;
    } catch {
      return fallback;
    }
  }

  function set(key: string, value: unknown) {
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch {
      // The course remains usable when storage is unavailable.
    }
  }

  function validCompleted(value: unknown): string[] {
    return Array.isArray(value) ? [...new Set(value.filter(id => ids.has(id)))] : [];
  }

  function migrate(map: Record<string, string>, flag: string) {
    if (get(flag, false)) return;
    const remap = (id: string) => Object.hasOwn(map, id) ? map[id] : id;
    const completed = get<string[]>(keys.completed, []);
    set(keys.completed, validCompleted(Array.isArray(completed) ? completed.map(remap) : []));
    for (const key of [keys.notes, keys.drafts]) {
      const entries = get<Record<string, string>>(key, {});
      set(key, Object.fromEntries(Object.entries(entries).map(([id, value]) => [remap(id), value])));
    }
    set(keys.current, remap(get(keys.current, '001')));
    set(flag, true);
  }

  function loadCompleted() {
    return validCompleted(get(keys.completed, []));
  }

  function saveDraft(id: string, code: string) {
    set(keys.drafts, {...get<Record<string, string>>(keys.drafts, {}), [id]: code});
  }

  migrate(OLD_TO_NEW, 'pykwarc_v3_numbering_migrated');
  migrate(V4_IDS, 'pykwarc_v4_ids_migrated');
  return {get, set, validCompleted, loadCompleted, saveDraft};
}

export const markCompleted = (ids: string[], id: string) => [...new Set([...ids, id])];
