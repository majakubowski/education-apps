import { expect, test, type Page } from '@playwright/test';
import { createServer } from 'vite';
import type { Lesson } from '../src/types';

// Load the registry through Vite so lesson assets imported with ?raw are available.
const vite = await createServer({ configFile: false, cacheDir: 'node_modules/.vite-exercises', server: { middlewareMode: true, watch: null, ws: false } });
let exercises: Lesson[];
try {
  const { lessons } = await vite.ssrLoadModule('/src/course.ts') as typeof import('../src/course');
  exercises = lessons.filter(lesson => !lesson.livePreview);
} finally {
  await vite.close();
}

async function openExercise(page: Page, lesson: Lesson) {
  // Test grading independently of optional CDN resources.
  await page.route('https://cdn.jsdelivr.net/**', (route) => route.abort());
  await page.addInitScript((id) => {
    if (window.top !== window) return;
    localStorage.setItem(
      'html-academy-progress-v1',
      JSON.stringify({ lastId: id, completed: [], drafts: {} }),
    );
  }, lesson.id);

  await page.goto('/');
  await expect(page.locator('#lesson-title')).toHaveText(lesson.title);
  await page.locator('#theory-next').click();
}

for (const lesson of exercises.filter(lesson => lesson.hasSolution !== false)) {
  test(`Exercise ${lesson.id} accepts its provided solution`, async ({ page }) => {
    await openExercise(page, lesson);
    await page.locator('#solution-btn').click();
    await page.locator('#check-btn').click();

    const result = page.locator('#feedback.success, #feedback.failure');
    await expect(result).toBeVisible();
    expect(await result.getAttribute('class'), await result.innerText()).toMatch(/\bsuccess\b/);
    await expect(page.locator('.lesson-button.selected')).toHaveClass(/\bdone\b/);
  });
}

for (const { name, tag, check } of [
  { name: 'charset', tag: /<meta charset=[^>]+>/, check: 'Kodowanie ustawione na UTF-8' },
  { name: 'viewport', tag: /<meta name="viewport"[^>]+>/, check: 'Strona dopasowuje się do szerokości ekranu' },
]) {
  test(`Exercise 66 rejects a solution that omits the ${name} tag`, async ({ page }) => {
    const lesson = exercises.find(({ id }) => id === 66);
    await openExercise(page, lesson);
    await page.locator('#editor').fill(lesson.answerHTML.replace(tag, ''));
    await page.locator('#check-btn').click();

    const result = page.locator('#feedback.failure');
    await expect(result.locator('.check:has(.fail)')).toHaveText([`✕${check}`]);
    await expect(page.locator('.lesson-button.selected')).not.toHaveClass(/\bdone\b/);
  });
}

test('Exercise 81 offers an independent HTML/CSS exercise without a solution', async ({ page }) => {
  const lesson = exercises.find(({ id }) => id === 81);
  await openExercise(page, lesson);
  await expect(page.locator('#solution-btn')).toBeHidden();
  await expect(page.locator('#editor')).toHaveValue(/<body>\s*<\/body>/);
  await page.locator('#tab-css').click();
  await expect(page.locator('#editor')).toHaveValue('');
  await page.locator('#check-btn').click();
  await expect(page.locator('#feedback.failure')).toBeVisible();
  await expect(page.locator('.lesson-button.selected')).not.toHaveClass(/\bdone\b/);
  await page.locator('#open-theory').click();
  const diagram = page.locator('#wireframe-diagram');
  await expect(diagram).toBeVisible();
  await expect(diagram.locator('.wireframe-desktop')).toBeVisible();
  await expect(page.locator('#theory-code')).toBeHidden();
  await diagram.locator('input[value="phone"]').check();
  await expect(diagram.locator('.wireframe-mobile')).toBeVisible();
  await expect(diagram.locator('.wireframe-desktop')).toBeHidden();
  await diagram.locator('input[value="blocks"]').check();
  await expect(diagram.locator('.wireframe-mobile .wireframe-blocks')).toBeVisible();
  await diagram.locator('input[value="tags"]').check();
  await expect(diagram.locator('.wireframe-mobile .wireframe-tags')).toBeVisible();
});
