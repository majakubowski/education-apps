import { expect, test, type Page } from '@playwright/test';

async function openTheory(page: Page, id: number) {
  await page.route('https://cdn.jsdelivr.net/**', route => route.abort());
  await page.addInitScript(lastId => {
    if (window === window.top) localStorage.setItem('html-academy-progress-v1',
      JSON.stringify({ lastId, completed: [], drafts: {} }));
  }, id);
  await page.goto('/');
  await expect(page.locator('#theory-questions summary').first()).toBeVisible();
}

test('both wireframes show the HTML hierarchy without overlapping labels', async ({page}) => {
  await openTheory(page, 77);
  for (const device of ['desktop', 'phone']) {
    await page.locator(`input[value="${device}"]`).check();
    const drawing = page.locator('.wireframe:visible');
    await page.locator('input[value="raw"]').check();
    await expect(drawing.locator('.wireframe-blocks')).toBeHidden();
    await page.locator('input[value="blocks"]').check();
    await expect(drawing.locator('.wireframe-blocks')).toBeVisible();
    await expect(drawing.locator('.wireframe-tags')).toBeHidden();
    await page.locator('input[value="tags"]').check();
    await expect(drawing.locator('.wireframe-tags')).toBeVisible();
    await expect(drawing.locator('.wireframe-tags')).toContainText('<small> → <a>');
    const collisions = await drawing.evaluate(svg => {
      const labels = Array.from(svg.querySelectorAll('text'));
      return labels.flatMap((label, index) => labels.slice(index + 1).filter(other => {
        const a = label.getBoundingClientRect();
        const b = other.getBoundingClientRect();
        return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      }).map(other => [label.textContent, other.textContent]));
    });
    expect(collisions).toEqual([]);
  }
});

for (const id of [78, 79, 80]) {
  test(`lesson ${id} keeps the layout and menu in sync with its HTML`, async ({page}) => {
    await openTheory(page, id);
    const step = page.locator('#css-step');
    await step.selectOption({index: await step.locator('option').count() - 1});
    const frame = page.frameLocator('#css-step-preview');
    await expect(frame.locator('header nav ul')).toHaveCSS('display', 'flex');
    const main = frame.locator('main');
    await expect(main).toHaveCSS('grid-template-columns', /^\S+px \S+px$/);
    await page.locator('#css-step-width').fill('320');
    await expect(main).toHaveCSS('grid-template-columns', /^\S+px$/);
    if (id > 78) {
      await expect(frame.locator('a[aria-current="page"]')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    }
  });
}

test('lesson 80 follows the system and supports preview overrides in theory and exercise', async ({page}) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await openTheory(page, 80);
  const step = page.locator('#css-step');
  await step.selectOption({index: await step.locator('option').count() - 1});
  for (const [controls, preview] of [['step-scheme', 'css-step-preview'], ['exercise-scheme', 'preview-frame']]) {
    if (controls === 'exercise-scheme') await page.locator('#theory-next').click();
    const body = page.frameLocator('#' + preview).locator('body');
    const scheme = page.locator('#' + controls + ' select');
    await expect(body).toHaveCSS('background-color', 'rgb(16, 25, 23)');
    await scheme.selectOption('light');
    await expect(body).toHaveCSS('background-color', 'rgb(245, 246, 242)');
    await scheme.selectOption('dark');
    await expect(body).toHaveCSS('background-color', 'rgb(16, 25, 23)');
  }
});
