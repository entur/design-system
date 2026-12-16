import { type Page, expect, test } from '@playwright/test';

// An app that renders Template.B2BApp in a shadow root, with Uniformen's bar in the light DOM
test.beforeEach(async ({ page }) => {
  await page.goto('/b2bapp-shadow-root.html');
  await expect(
    page.getByRole('heading', { name: 'Shadow root' }),
  ).toBeVisible();
});

const panelWidth = (page: Page) =>
  page
    .locator('.eds-layout-template-b2bapp__sidebar-panel')
    .evaluate(element => element.getBoundingClientRect().width);

const collapse = (page: Page) =>
  page.getByRole('button', { name: 'Toggle sidebar' }).click();

test('the sidebar collapses and expands with Uniformen’s toggle', async ({
  page,
}) => {
  await expect.poll(() => panelWidth(page)).toBe(320);
  await collapse(page);
  await expect.poll(() => panelWidth(page)).toBe(8);
  await collapse(page);
  await expect.poll(() => panelWidth(page)).toBe(320);
});

test('the collapsed sidebar peeks out on hover', async ({ page }) => {
  await collapse(page);
  await expect.poll(() => panelWidth(page)).toBe(8);
  await page.getByTestId('sidebar').hover({ position: { x: 4, y: 200 } });
  await expect.poll(() => panelWidth(page)).toBe(320);
});

// The collapsed panel is hidden, so the pointer opens the peek before focus moves in
const openPeek = async (page: Page) => {
  await collapse(page);
  await page.getByTestId('sidebar').hover({ position: { x: 4, y: 200 } });
  await expect.poll(() => panelWidth(page)).toBe(320);
};

test('the peek stays open while a dialog opened from it is open', async ({
  page,
}) => {
  await openPeek(page);
  // Safari does not focus a button on click, so the keyboard opens the dialog
  await page.getByRole('button', { name: 'Open dialog' }).press('Enter');
  await expect(page.getByRole('dialog', { name: 'Dialog' })).toBeVisible();
  // The dialog covers the page, so the pointer has left the sidebar
  await page.mouse.move(800, 400);
  await expect(page.getByTestId('sidebar')).toHaveClass(/--peek-held/);

  await page.getByRole('button', { name: 'Close dialog' }).press('Enter');
  await expect(page.getByRole('button', { name: 'Open dialog' })).toBeFocused();
  await expect.poll(() => panelWidth(page)).toBe(320);
});

test('Esc closes the peek and moves focus to Uniformen’s toggle', async ({
  page,
}) => {
  await openPeek(page);
  await page.getByRole('link', { name: 'Oversikt' }).focus();
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('button', { name: 'Toggle sidebar' }),
  ).toBeFocused();
  await expect(page.getByTestId('sidebar')).toHaveClass(/--peek-dismissed/);
});
