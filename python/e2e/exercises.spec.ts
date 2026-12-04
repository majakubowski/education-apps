import { expect, test, type Page } from '@playwright/test';
import { lessons } from '../src/course';
import { mockFirebase } from './firebase';

async function openExercise(page: Page, id: string) {
  await page.goto(`/?lesson=${id}`);
  await page.getByRole('button', {name: 'Ćwiczenia', exact: true}).click();
  return page.frameLocator('iframe[title="Edytor i konsola Pythona"]');
}

async function enterCode(page: Page, editor: ReturnType<Page['frameLocator']>, code: string) {
  await expect(editor.locator('#editor')).toHaveAttribute('data-ready', 'monaco');
  await editor.locator('.monaco-editor .view-lines').click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.evaluate(value => navigator.clipboard.writeText(value), code);
  await page.keyboard.press('ControlOrMeta+v');
}

test.beforeEach(async ({page}) => {
  await mockFirebase(page);
});

for (const {id, task} of lessons) {
  test(`Exercise ${id} passes with its sample solution in Pyodide`, async ({page}) => {
    const editor = await openExercise(page, id);
    await enterCode(page, editor, task.solution);
    await editor.getByRole('button', {name: 'Uruchom', exact: true}).click();
    await expect(page.getByTestId('exercise-result')).toHaveText('✓ Ćwiczenie zaliczone');
    await expect(page.getByTestId('lesson-progress')).toHaveText('✓ Ukończono');
  });
}

test('A draft and a local completion survive a reload', async ({page}) => {
  const editor = await openExercise(page, '001');
  const draft = '# Saved draft\n' + lessons[0].task.solution;
  await enterCode(page, editor, draft);
  await editor.getByRole('button', {name: 'Uruchom', exact: true}).click();
  await expect(page.getByTestId('exercise-result')).toHaveText('✓ Ćwiczenie zaliczone');
  await page.reload();
  await page.getByRole('button', {name: 'Ćwiczenia', exact: true}).click();
  await expect(editor.locator('.view-lines')).toContainText('Saved draft');
  await expect(page.getByTestId('lesson-progress')).toHaveText('✓ Ukończono');
});

test('An authenticated account loads progress and a passing run writes it to Firebase', async ({page}) => {
  await page.addInitScript(() => {
    const key = 'mock-firestore:users/temporary-user/courses/python';
    if (!localStorage.getItem(key)) {
      sessionStorage.signedIn = 'true';
      localStorage.setItem(key, JSON.stringify({completed: ['002'], existingField: 'preserved'}));
    }
  });
  const editor = await openExercise(page, '001');
  await expect(page.locator('#accountStatus')).toHaveText('Postęp jest zapisywany na koncie.');
  await expect(page.locator('.lesson-link.done').filter({hasText: lessons[1].title})).toHaveCount(1);
  await enterCode(page, editor, lessons[0].task.solution);
  await editor.getByRole('button', {name: 'Uruchom', exact: true}).click();
  await expect(page.getByTestId('exercise-result')).toHaveText('✓ Ćwiczenie zaliczone');

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('mock-firestore:users/temporary-user/courses/python')!));
  expect(stored).toEqual({completed: ['002', '001'], existingField: 'preserved'});
  await page.reload();
  await page.getByRole('button', {name: 'Ćwiczenia', exact: true}).click();
  await expect(page.getByTestId('lesson-progress')).toHaveText('✓ Ukończono');
  await page.getByText('Test Student', {exact: true}).click();
  await page.getByRole('button', {name: 'Wyloguj się'}).click();
  await expect(page.getByTestId('lesson-progress')).toHaveText('Lekcja w toku');
  await expect(page.locator('#accountStatus')).toHaveText('Postęp jest zapisywany w tej przeglądarce.');
});
