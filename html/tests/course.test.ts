// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { chapters, courseOrder, lessonPosition, lessons } from '../src/course';
import { C, signupChecks } from '../src/lessons/checks';
import type { JavaScriptPreview } from '../src/types';

describe('course registry', () => {
  it('keeps stable, unique IDs aligned with the registry indexes', () => {
    expect(lessons.map(({ id }) => id)).toEqual(Array.from(lessons, (_, i) => i + 1));
    expect([...courseOrder].sort((a, b) => a - b)).toEqual(lessons.map(({ id }) => id));
    expect(lessons[0].title).toBe('Pierwszy dokument HTML');
    expect(lessons[75].title).toBe('Selektory CSS — znacznik, klasa i id');
  });

  it('groups lessons by chapter and preserves their order within each chapter', () => {
    const grouped = chapters.flatMap((_, chapter) =>
      lessons.filter((lesson) => lesson.chapter === chapter).map(({ id }) => id),
    );
    expect(courseOrder).toEqual(grouped);
    expect(lessonPosition(66)).toBe(7);
    for (const lesson of lessons) {
      expect(lesson.theory.what.trim()).not.toBe('');
      expect(lesson.checks.length).toBeGreaterThan(0);
      expect(lessonPosition(lesson.id)).toBeGreaterThan(0);
    }
  });
});

describe('grading rules', () => {
  it('distinguishes the first solution from its starter code', () => {
    const lesson = lessons[0];
    if (lesson.mode === 'javascript') throw new Error('Expected an HTML lesson');
    const parser = new DOMParser();
    const answer = parser.parseFromString(lesson.answerHTML, 'text/html');
    const starter = parser.parseFromString(lesson.starterHTML, 'text/html');
    expect(lesson.checks.every((check) => check.run(answer, {}))).toBe(true);
    expect(lesson.checks.every((check) => check.run(starter, {}))).toBe(false);
  });

  it('recognizes the embedded image after its URL is replaced', () => {
    const doc = new DOMParser().parseFromString(
      '<img src="data:image/svg+xml,test" data-course-original-src="krajobraz.svg">',
      'text/html',
    );
    expect(C.courseImage('Image').run(doc, {})).toBe(true);
    doc.querySelector('img')?.removeAttribute('data-course-original-src');
    expect(C.courseImage('Image').run(doc, {})).toBe(false);
  });

  it('recognizes a CSS rule nested in a media query', () => {
    const doc = document.implementation.createHTMLDocument();
    const style = document.createElement('style');
    style.id = 'student-css';
    style.textContent = '@media (max-width: 600px) { main { display: grid; } }';
    document.head.append(style);
    try {
      expect(C.cssMedia('Media query').run(document, {})).toBe(true);
      expect(C.cssRule(/display:\s*grid/, 'Grid').run(document, {})).toBe(true);
      expect(C.cssMedia('Media query').run(doc, {})).toBe(false);
    } finally {
      style.remove();
    }
  });

  it('checks that the form script prevents default submission', () => {
    const preview: JavaScriptPreview = {
      start: { output: '', logs: [] },
      runs: ['Ala', 'Ola', 'Iga'].map((name) => ({
        fields: { imie: name, zajecia: 'HTML' },
        output: name + ' — HTML',
        submitted: true,
        prevented: true,
      })),
      errors: [],
      namedClickHandler: false,
      localGroupName: false,
    };
    expect(signupChecks.every((check) => check.run(preview, {}))).toBe(true);
    preview.runs[0].prevented = false;
    expect(signupChecks.every((check) => check.run(preview, {}))).toBe(false);
  });
});
