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

test('completion popup on the first line has readable text and is not clipped', async ({ page }) => {
  await openMonaco(page, 1);
  await page.keyboard.insertText('<');
  await page.keyboard.press('Control+Space');
  const widget = page.locator('#monaco-host .suggest-widget.visible');
  const label = widget.locator('.monaco-list-row.focused .monaco-icon-label').first();
  await expect(label).toBeVisible({ timeout: 20_000 });
  await expect(label).not.toHaveText('');
  await expect.poll(() => label.evaluate(node => {
    const rect = node.getBoundingClientRect();
    const x = rect.left + Math.min(rect.width / 2, 35);
    const y = rect.top + rect.height / 2;
    const hit = document.elementFromPoint(x, y);
    const style = getComputedStyle(node);
    return {
      reachable: !!hit?.closest('.suggest-widget'),
      textVisible: style.color !== 'transparent' &&
        style.color !== 'rgba(0, 0, 0, 0)' &&
        style.webkitTextFillColor !== 'transparent' &&
        style.webkitTextFillColor !== 'rgba(0, 0, 0, 0)' &&
        Number(style.opacity) > 0,
      visibility: style.visibility,
    };
  })).toEqual({ reachable: true, textVisible: true, visibility: 'visible' });
});

test('course layout CSS does not leak into Monaco suggestion rows on Android-sized screens', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 });
  await openMonaco(page, 1);
  await page.keyboard.insertText('<inp');
  await page.keyboard.press('Control+Space');
  const widget = page.locator('#monaco-host .suggest-widget.visible');
  const label = widget.getByText('input', { exact: true }).first();
  await expect(label).toBeVisible({ timeout: 20_000 });
  const result = await label.evaluate(node => {
    const row = node.closest('.monaco-list-row')!;
    const main = row.querySelector('.contents > .main')!;
    const range = document.createRange();
    range.selectNodeContents(node);
    const text = range.getBoundingClientRect();
    const bounds = row.getBoundingClientRect();
    const style = getComputedStyle(main);
    return {
      verticalPadding: parseFloat(style.paddingTop) + parseFloat(style.paddingBottom),
      horizontalPadding: parseFloat(style.paddingLeft) + parseFloat(style.paddingRight),
      textInsideRow: text.top >= bounds.top - 1 && text.bottom <= bounds.bottom + 1,
      textWidth: text.width,
      textHeight: text.height,
    };
  });
  expect(result.verticalPadding).toBeLessThan(5);
  expect(result.horizontalPadding).toBeLessThan(10);
  expect(result.textInsideRow).toBe(true);
  expect(result.textWidth).toBeGreaterThan(0);
  expect(result.textHeight).toBeGreaterThan(0);
});

test.describe('Status bar IntelliSense shortcut', () => {
  test.use({ viewport: { width: 430, height: 932 }, hasTouch: true });
  test('tapping Ctrl+Spacja opens suggestions at the current cursor', async ({ page }) => {
    await openMonaco(page, 1);
    await page.keyboard.insertText('<sect');
    await page.keyboard.press('Escape');
    const before = await page.evaluate(() => window.monaco.editor.getEditors()[0].getPosition());
    const widget = page.locator('#monaco-host .suggest-widget.visible');
    await expect(widget).toBeHidden();
    await page.locator('#trigger-suggest').tap();
    await expect(widget.getByText('section', { exact: true }).first())
      .toBeVisible({ timeout: 20_000 });
    expect(await page.evaluate(() => window.monaco.editor.getEditors()[0].getPosition())).toEqual(before);
  });
});

test('desktop status bar keeps Tab as a text hint', async ({ page }) => {
  await openMonaco(page, 1);
  await expect(page.locator('#trigger-tab')).toBeHidden();
  await expect(page.locator('#emmet-editor-shortcut')).toBeVisible();
});

test.describe('Mobile Tab shortcut', () => {
  test.use({ viewport: { width: 430, height: 932 }, hasTouch: true });
  test('Tab accepts a visible suggestion', async ({ page }) => {
    await openMonaco(page, 1);
    await page.keyboard.insertText('<sect');
    await page.keyboard.press('Control+Space');
    await expect(page.locator('#monaco-host .suggest-widget.visible').getByText('section', { exact: true }).first()).toBeVisible();
    await expect(page.locator('#emmet-editor-shortcut')).toBeHidden();
    await page.locator('#trigger-tab').tap();
    const value = await page.evaluate(() => window.monaco.editor.getEditors()[0].getValue());
    expect(value).toContain('<section');
  });
  test('Tab inserts an indent in JavaScript', async ({ page }) => {
    await openMonaco(page, 49);
    await page.keyboard.press('Escape');
    await page.locator('#trigger-tab').tap();
    const value = await page.evaluate(() => window.monaco.editor.getEditors()[0].getValue());
    expect(value).toBe('  ');
  });
});
