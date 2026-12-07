import { expect, test, type Page } from '@playwright/test';
import { resolve } from 'node:path';

const monacoCdn = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/';

async function openMonaco(page: Page, lessonId: number) {
  // Use the installed, pinned Monaco build, including its language workers.
  // Keep the tests independent of the public CDN.
  await page.context().route('https://cdn.jsdelivr.net/**', async route => {
    const url = route.request().url();
    if (!url.startsWith(monacoCdn)) return route.abort();
    const relative = new URL(url).pathname.split('/min/')[1];
    await route.fulfill({
      path: resolve('node_modules/monaco-editor/min', relative),
      headers: { 'access-control-allow-origin': '*' },
    });
  });
  await page.addInitScript(id => {
    if (window.top !== window) return;
    localStorage.setItem('html-academy-progress-v1',
      JSON.stringify({ lastId: id, completed: [], drafts: {} }));
  }, lessonId);
  await page.goto('/');
  await page.locator('#theory-next').click();
  await expect(page.locator('#monaco-host .monaco-editor')).toBeVisible();
  await expect(page.locator('#fallback-editor')).toBeHidden();
  await page.locator('#monaco-host .view-lines').click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Backspace');
}

const cases = [
  { language: 'HTML tag', lesson: 1, prefix: '<', typed: 'inp', expected: 'input' },
  { language: 'HTML attribute value', lesson: 1, prefix: '<input type="', typed: 'em', expected: 'email' },
  { language: 'CSS value', lesson: 31, prefix: 'h1 { display: ', typed: 'fl', expected: 'flex' },
  { language: 'JavaScript DOM API', lesson: 49, prefix: 'document.', typed: 'getElementByI', expected: 'getElementById' },
];

for (const example of cases) {
  test(`IntelliSense suggests ${example.language} while typing`, async ({ page }) => {
    await openMonaco(page, example.lesson);
    await page.keyboard.insertText(example.prefix);
    await page.keyboard.type(example.typed);
    const widget = page.locator('#monaco-host .suggest-widget.visible');
    await expect(widget.getByText(example.expected, { exact: true }).first())
      .toBeVisible({ timeout: 20_000 });
  });
}

test('Ctrl+Space opens completions and Tab accepts a visible suggestion', async ({ page }) => {
  await openMonaco(page, 1);
  await page.keyboard.insertText('<sect');
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+Space');
  const widget = page.locator('#monaco-host .suggest-widget.visible');
  await expect(widget.getByText('section', { exact: true }).first())
    .toBeVisible({ timeout: 20_000 });
  await page.keyboard.press('Tab');
  const value = await page.evaluate(() => window.monaco.editor.getModels()
    .find(model => model.getLanguageId() === 'html')?.getValue());
  expect(value).toContain('<section');
});
