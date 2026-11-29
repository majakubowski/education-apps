import { describe, expect, it } from 'vitest';
import { normalizeImportedState } from '../src/progress';

const lessonIds = [1, 3, 49];

describe('import postępów', () => {
  it('odtwarza wersjonowany eksport wraz ze szkicem JavaScript', () => {
    const progress = {
      completed: [1, 49],
      drafts: { '49': { javascript: 'console.log("Cześć")' } },
      lastId: 49,
    };
    expect(normalizeImportedState({ format: 'html-academy-progress', version: 1, progress }, lessonIds))
      .toEqual(progress);
  });

  it('przenosi szkice z zapisu używającego starszego klucza js', () => {
    const imported = normalizeImportedState({
      completed: [49, 49, 999, '1'],
      drafts: { '49': { js: 'kod', css: false }, '999': { html: '<p>Test</p>' } },
      lastId: 999,
    }, lessonIds);
    expect(imported).toEqual({ completed: [49], drafts: { '49': { javascript: 'kod' } }, lastId: 1 });
  });

  it('odrzuca pliki bez prawidłowej struktury postępów', () => {
    for (const invalid of [null, [], {}, { completed: [], drafts: [] }]) {
      expect(() => normalizeImportedState(invalid, lessonIds)).toThrow();
    }
  });
});
