import { expect, test } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

test.skip(!process.env.TEST_BUILT_HTML, 'Tests the single-file build with real CDN assets');

for (const viewport of [{ width: 1440, height: 900 }, { width: 430, height: 932 }]) {
  test(`Built HTML completion glyphs are readable at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.addInitScript(() => {
      if (window.top !== window) return;
      localStorage.setItem('html-academy-progress-v1',
        JSON.stringify({ lastId: 1, completed: [], drafts: {} }));
    });
    await page.goto(pathToFileURL(resolve('dist/index.html')).href);
    await page.locator('#theory-next').click();
    await expect(page.locator('#monaco-host .monaco-editor')).toBeVisible({ timeout: 30_000 });
    await page.locator('#monaco-host .view-lines').click();
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.insertText('<inp');
    await page.keyboard.press('Control+Space');
    const widget = page.locator('#monaco-host .suggest-widget.visible');
    const label = widget.getByText('input', { exact: true }).first();
    await expect(label).toBeVisible({ timeout: 30_000 });
    const textState = await label.evaluate(node => {
      const range = document.createRange();
      range.selectNodeContents(node);
      const rect = range.getBoundingClientRect();
      const style = getComputedStyle(node);
      return {
        width: rect.width,
        height: rect.height,
        color: style.color,
        fill: style.webkitTextFillColor,
        opacity: style.opacity,
        visibility: style.visibility
      };
    });
    console.log(JSON.stringify(textState));
    expect(textState.width).toBeGreaterThan(0);
    expect(textState.height).toBeGreaterThan(0);
    expect(['transparent', 'rgba(0, 0, 0, 0)']).not.toContain(textState.fill);
    expect(['transparent', 'rgba(0, 0, 0, 0)']).not.toContain(textState.color);
    expect(Number(textState.opacity)).toBeGreaterThan(0);
    expect(textState.visibility).toBe('visible');
    await page.screenshot({path: test.info().outputPath('completion.png')});
  });
}
