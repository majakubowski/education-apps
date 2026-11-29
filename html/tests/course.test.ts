// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { chapters, courseOrder, lessonPosition, lessons } from '../src/course';
import { C, signupChecks } from '../src/lessons/checks';
import type { JavaScriptPreview } from '../src/types';

describe('program kursu', () => {
  it('ma trwałe, unikalne identyfikatory odpowiadające indeksom w rejestrze', () => {
    expect(lessons.map(({ id }) => id)).toEqual(Array.from(lessons, (_, i) => i + 1));
    expect([...courseOrder].sort((a, b) => a - b)).toEqual(lessons.map(({ id }) => id));
    expect(lessons[0].title).toBe('Pierwszy dokument HTML');
    expect(lessons[75].title).toBe('Selektory CSS — znacznik, klasa i id');
  });

  it('wyświetla lekcje działami z zachowaniem kolejności w obrębie działu', () => {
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

describe('reguły zaliczania', () => {
  it('odróżnia rozwiązanie pierwszej lekcji od kodu startowego', () => {
    const lesson = lessons[0];
    if (lesson.mode === 'javascript') throw new Error('Oczekiwano lekcji HTML');
    const parser = new DOMParser();
    const answer = parser.parseFromString(lesson.answerHTML, 'text/html');
    const starter = parser.parseFromString(lesson.starterHTML, 'text/html');
    expect(lesson.checks.every((check) => check.run(answer, {}))).toBe(true);
    expect(lesson.checks.every((check) => check.run(starter, {}))).toBe(false);
  });

  it('sprawdza osadzony obraz po podmianie adresu', () => {
    const doc = new DOMParser().parseFromString(
      '<img src="data:image/svg+xml,test" data-course-original-src="krajobraz.svg">',
      'text/html',
    );
    expect(C.courseImage('Grafika').run(doc, {})).toBe(true);
    doc.querySelector('img')?.removeAttribute('data-course-original-src');
    expect(C.courseImage('Grafika').run(doc, {})).toBe(false);
  });

  it('rozpoznaje regułę CSS umieszczoną wewnątrz media query', () => {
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

  it('sprawdza, czy skrypt formularza zatrzymuje domyślne wysłanie', () => {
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
