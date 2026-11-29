import { describe, expect, test } from 'vitest';
import { lessons } from '../src/course';
import { passes } from '../src/lesson';
import { keys, markCompleted, progressStore } from '../src/progress';

describe('Course data', () => {
  test('preserves all lesson identifiers in course order and includes exercise checks', () => {
    expect(lessons.map(lesson => lesson.id)).toEqual(
      Array.from({length: 162}, (_, index) => String(index + 1).padStart(3, '0')),
    );
    for (const {task, story} of lessons) {
      expect(story).not.toBe('');
      expect(task.instruction).not.toBe('');
      expect(task.hint).not.toBe('');
      expect(task.starter).not.toBe(task.solution);
      expect(task.check.stdout).toBe(task.output);
    }
  });
});

describe('Exercise grading', () => {
  test('normalizes newlines and trailing whitespace while preserving the output format', () => {
    expect(passes({stdout: '7\n2'}, {stdout: '7 \r\n2\r\n'})).toBe(true);
    expect(passes({stdout: '7\n2'}, {stdout: '7 2'})).toBe(false);
  });

  test('requires successful execution and the expected file contents', () => {
    const check = {stdout: 'OK', files: {'wynik.txt': 'OK'}};
    expect(passes(check, {stdout: 'OK', error: 'NameError'})).toBe(false);
    expect(passes(check, {stdout: 'OK', files: {'wynik.txt': 'other'}})).toBe(false);
    expect(passes(check, {stdout: 'OK', files: {'wynik.txt': 'OK'}})).toBe(true);
  });
});

describe('Local progress', () => {
  function createStorage(initial: Record<string, unknown>) {
    const values = new Map(Object.entries(initial).map(([key, value]) => [key, JSON.stringify(value)]));
    const storage = {getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => values.set(key, value)};
    return {storage, ids: new Set(lessons.map(lesson => lesson.id))};
  }

  test('migrates old numbering once for completions, notes, drafts and the selected lesson', () => {
    const input = createStorage({
      [keys.completed]: ['035', '035', 'invalid'],
      [keys.notes]: {'035': 'Keep this note'},
      [keys.drafts]: {'035': 'print(42)'},
      [keys.current]: '035',
    });
    const store = progressStore(input.storage, input.ids);
    expect(store.loadCompleted()).toEqual(['042']);
    expect(store.get(keys.current, '')).toBe('042');
    expect(store.get(keys.notes, {})).toEqual({'042': 'Keep this note'});
    expect(store.get(keys.drafts, {})).toEqual({'042': 'print(42)'});
    expect(progressStore(input.storage, input.ids).loadCompleted()).toEqual(['042']);
  });

  test('retains current IDs and empty drafts and updates completions idempotently', () => {
    const input = createStorage({
      pykwarc_v3_numbering_migrated: true,
      pykwarc_v4_ids_migrated: true,
      [keys.completed]: ['035'],
      [keys.drafts]: {'035': 'old draft', '038': 'another draft'},
    });
    const store = progressStore(input.storage, input.ids);
    store.saveDraft('035', '');
    expect(store.get(keys.drafts, {})).toEqual({'035': '', '038': 'another draft'});
    expect(markCompleted(store.loadCompleted(), '035')).toEqual(['035']);
  });
});
