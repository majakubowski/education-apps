// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { chapters, courseOrder, lessonPosition, lessons } from '../src/course';
import { applyPaletteColors, readPaletteColors, wireframePalettes } from '../src/lessons/od-wireframe-do-strony/palety';
import { wireframeCSSSteps } from '../src/lessons/od-wireframe-do-strony/kroki-css';
import { C, signupChecks } from '../src/lessons/checks';
import type { JavaScriptPreview } from '../src/types';

describe('course registry', () => {
  it('keeps stable, unique IDs aligned with the registry indexes', () => {
    expect(lessons.map(({ id }) => id)).toEqual(Array.from(lessons, (_, i) => i + 1));
    expect([...courseOrder].sort((a, b) => a - b)).toEqual(lessons.map(({ id }) => id));
    expect(lessons[0].title).toBe('Pierwszy dokument HTML');
    expect(lessons[75].title).toBe('Selektory CSS — znacznik, klasa i id');
  });

  it('registers the independent wireframe lesson without a model solution', () => {
    const lesson = lessons.find(({ id }) => id === 81);
    expect(lesson).toMatchObject({
      chapter: 10, mode: 'both', hasSolution: false, starterHTML: '', starterCSS: '',
      answerHTML: '', answerCSS: '', checkWidths: [390, 768, 1100],
    });
    expect(lesson.theory.example).toBe('');
    expect(lesson.checks.length).toBeGreaterThan(0);
    const diagram = new DOMParser().parseFromString(lesson.wireframe, 'text/html');
    expect(diagram.querySelectorAll('svg.wireframe')).toHaveLength(2);
    expect(diagram.querySelectorAll('input[name="wireframe-mode"]')).toHaveLength(3);
  });

  it('groups lessons by chapter and preserves their order within each chapter', () => {
    const grouped = chapters.flatMap((_, chapter) =>
      lessons.filter((lesson) => lesson.chapter === chapter).map(({ id }) => id),
    );
    expect(courseOrder).toEqual(grouped);
    expect(lessonPosition(66)).toBe(7);
    for (const lesson of lessons) {
      expect(lesson.theory.what.trim()).not.toBe('');
      if (lesson.livePreview) expect(lesson.checks).toEqual([]);
      else expect(lesson.checks.length).toBeGreaterThan(0);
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

describe('wireframe CSS steps', () => {
  const stage = (number: number) => readFileSync(
    resolve(dirname(fileURLToPath(import.meta.url)), `../src/lessons/od-wireframe-do-strony/etap-${number}.css`), 'utf8',
  );
  it('uses the same markup for every example, exercise and walkthrough highlight', () => {
    const html = lessons[76].answerHTML;
    const doc = new DOMParser().parseFromString(html, 'text/html');
    for (const lesson of lessons.slice(76, 80)) {
      expect(lesson.starterHTML).toBe(html);
      expect(lesson.answerHTML).toBe(html);
      expect(lesson.starterCSS).toBe(lesson.answerCSS);
      const stageNumber = lesson.id - 77;
      if (stageNumber === 0) continue;
      const steps = wireframeCSSSteps(lesson.id, stage(stageNumber), stageNumber > 1 ? stage(stageNumber - 1) : '');
      for (const step of steps) {
        expect(doc.querySelector(step.highlight), step.title).not.toBeNull();
        expect(step.observation, step.title).toBeTruthy();
      }
    }
  });

  it('keeps the dark overrides separate from the editable base palette', () => {
    const css = stage(3);
    const final = wireframeCSSSteps(80, css, stage(2)).at(-1);
    expect(final.code).toContain('@media (prefers-color-scheme: dark)');
    expect(final.without).not.toContain('prefers-color-scheme');
    const changed = applyPaletteColors(css, { '--background': '#fafafa' });
    expect(readPaletteColors(changed)['--background']).toBe('#fafafa');
    expect(changed.slice(changed.indexOf('@media (prefers-color-scheme')))
      .toBe(css.slice(css.indexOf('@media (prefers-color-scheme')));
  });

  it('builds the first stylesheet in step order and finishes with the editor stylesheet', () => {
    const css = stage(1);
    const steps = wireframeCSSSteps(78, css);
    expect(steps[0].preview).toContain('--secondary');
    expect(steps[0].preview).not.toContain('header nav ul');
    expect(steps[2].preview).toContain('flex-wrap: wrap');
    expect(steps[2].preview).not.toContain('main');
    expect(steps[3].without).toBe(steps[2].preview);
    expect(steps.at(-1).preview).toBe(css);
  });

  it('keeps the existing grid and restores changed values in the comparison preview', () => {
    const step = wireframeCSSSteps(79, stage(2), stage(1)).find(step => step.highlight === 'main');
    expect(step.code).toContain('grid-template-areas: "hero hero" "news sidebar";');
    expect(step.code).toContain('grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);');
    expect(step.code).toContain('display: grid');
    expect(step.code).toContain('grid-area: hero;');
    expect(step.code).toContain('grid-area: news;');
    expect(step.code).toContain('grid-area: sidebar;');
    expect(step.preview).not.toContain('grid-column: 1 / -1;');
    expect(step.without).toContain('main {\n  display: grid;');
    expect(step.without).toContain('grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);');
    expect(step.without).toContain('gap: 16px;');
    expect(step.without).not.toContain('grid-template-areas: "hero hero" "news sidebar";');
  });

  it('turns off balanced text while keeping the menu wrapped', () => {
    const steps = wireframeCSSSteps(80, stage(3), stage(2));
    const menu = steps.find(step => step.highlight === 'header nav');
    expect(menu.code).toContain('text-wrap: balance');
    expect(menu.code).toContain('flex-wrap: wrap balance;');
    expect(menu.without).not.toContain('flex-wrap: wrap balance;');
    expect(menu.without).not.toContain('text-wrap: balance');
    expect(menu.without).toContain('flex-wrap: wrap');
    expect(menu.without).toContain('header nav a {\n  display: block;');
    expect(menu.preview).toContain('text-wrap: balance');
    expect(menu.preview).not.toContain('clamp(26px, 4.5vw, 46px)');
    expect(menu.preview).not.toContain('prefers-reduced-motion');
    expect(steps.at(-1).preview).toBe(stage(3));
    expect(steps.find(step => step.highlight === 'article, aside').code).toContain('border-radius: 14px;');
    const newsChanges = steps.find(step => step.highlight === '#news').code;
    expect(newsChanges).toContain('& > h2');
    expect(newsChanges).toContain('font-size: 23px;');
  });

  it.each([1, 2, 3])('uses excerpts from the complete stage %i stylesheet', number => {
    const css = stage(number);
    const steps = wireframeCSSSteps(77 + number, css, number === 1 ? '' : stage(number - 1));
    const withoutComments = (source: string) => source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();

    expect(withoutComments(steps.map(step => step.code).join('\n'))).toBe(withoutComments(css));
    expect(steps.at(-1).preview).toBe(css);
  });

  it('lets clamp replace the old mobile heading sizes in the relevant steps', () => {
    const steps = wireframeCSSSteps(80, stage(3), stage(2));
    const logo = steps.find(step => step.title.includes('gradient na litery'));
    const welcome = steps.find(step => step.highlight === '#home');

    expect(logo.without).toContain('font-size: 24px;');
    expect(logo.preview).not.toContain('font-size: 24px;');
    expect(welcome.without).toContain('font-size: 26px;');
    expect(welcome.preview).not.toContain('font-size: 26px;');
  });
});

describe('wireframe exercise palettes', () => {
  it('updates palette colors while preserving other rules and variables', () => {
    const css = ':root { --other: 1rem; /* tło */ --background: #fff; }\nbody { padding: var(--other); }';
    const palette = wireframePalettes[3].colors;
    const updated = applyPaletteColors(css, { '--background': palette['--background'], '--text': palette['--text'] });
    expect(readPaletteColors(updated)).toEqual({ '--background': palette['--background'], '--text': palette['--text'] });
    expect(updated).toContain('--other: 1rem;');
    expect(updated).toContain('body { padding: var(--other); }');
  });
});
