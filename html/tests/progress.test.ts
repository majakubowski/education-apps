import { describe, expect, it } from 'vitest';
import { normalizeImportedState } from '../src/progress';

const lessonIds = [1, 3, 49];

describe('progress import', () => {
  it('restores a versioned export with a JavaScript draft', () => {
    const progress = {
      completed: [1, 49],
      drafts: { '49': { javascript: 'console.log("Cześć")' } },
      lastId: 49,
    };
    expect(normalizeImportedState({ format: 'html-academy-progress', version: 1, progress }, lessonIds))
      .toEqual(progress);
  });

  it('migrates drafts saved under the older js key', () => {
    const imported = normalizeImportedState({
      completed: [49, 49, 999, '1'],
      drafts: { '49': { js: 'kod', css: false }, '999': { html: '<p>Test</p>' } },
      lastId: 999,
    }, lessonIds);
    expect(imported).toEqual({ completed: [49], drafts: { '49': { javascript: 'kod' } }, lastId: 1 });
  });

  it('rejects files without a valid progress structure', () => {
    for (const invalid of [null, [], {}, { completed: [], drafts: [] }]) {
      expect(() => normalizeImportedState(invalid, lessonIds)).toThrow();
    }
  });
});
