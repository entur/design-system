import { type Locator, type Page, expect, test } from '@playwright/test';
import { pressTab } from './keyboard';

// The fixture uses delay={1500}
const pastDelay = 2500;

test.skip(
  ({ browserName }) => browserName === 'webkit' && process.platform === 'linux',
  'Linux WebKit leaves the hidden close button out of the tab order; macOS WebKit and Safari do not',
);

// The toast container comes before the page content in the DOM
async function tabBackToClose(page: Page, close: Locator) {
  // Wait for the slide-in animation, which a slow runner can still be in
  await close.evaluate(element =>
    Promise.all(
      element
        .closest('[role="status"]')!
        .getAnimations({ subtree: true })
        .map(animation => animation.finished),
    ),
  );
  await page.getByRole('button', { name: 'Show toast' }).focus();
  await pressTab(page, 'Shift+Tab');
  await expect(close).toBeFocused();
}

test('keyboard focus shows the close button and pauses the toast', async ({
  page,
}) => {
  await page.goto('/toast.html');
  await page.getByRole('button', { name: 'Show toast' }).click();
  const toast = page.getByRole('status').filter({ hasText: 'Toast 1' });
  const close = toast.getByRole('button');

  await tabBackToClose(page, close);
  await expect(close).toHaveCSS('opacity', '1');
  await page.waitForTimeout(pastDelay);
  await expect(toast).toBeVisible();

  await page.keyboard.press('Enter');
  await expect(toast).toBeHidden();
  await expect(page.getByRole('button', { name: 'Show toast' })).toBeFocused();
});

test('closing one of two toasts with the keyboard moves focus to the other', async ({
  page,
}) => {
  await page.goto('/toast.html');
  const trigger = page.getByRole('button', { name: 'Show toast' });
  await trigger.click();
  await trigger.click();
  const first = page.getByRole('status').filter({ hasText: 'Toast 1' });
  const second = page.getByRole('status').filter({ hasText: 'Toast 2' });

  await tabBackToClose(page, first.getByRole('button'));
  await page.keyboard.press('Enter');
  await expect(first).toBeHidden();
  await expect(second.getByRole('button')).toBeFocused();
});

test('a hovered toast stays when another toast is closed with the keyboard', async ({
  page,
}) => {
  await page.goto('/toast.html');
  const trigger = page.getByRole('button', { name: 'Show toast' });
  await trigger.click();
  await trigger.click();
  const first = page.getByRole('status').filter({ hasText: 'Toast 1' });
  const second = page.getByRole('status').filter({ hasText: 'Toast 2' });

  // The toasts sit at the bottom, so Toast 1 does not move when Toast 2 closes
  await first.hover();
  await tabBackToClose(page, first.getByRole('button'));
  await pressTab(page, 'Shift+Tab');
  await expect(second.getByRole('button')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(second).toBeHidden();

  // Leaving the toasts with the keyboard must not restart the countdown while
  // the pointer is still over Toast 1
  await trigger.focus();
  await page.waitForTimeout(pastDelay);
  await expect(first).toBeVisible();

  await page.mouse.move(0, 0);
  await expect(first).toBeHidden({ timeout: pastDelay * 2 });
});

test('close button is hidden without hover or focus, and the toast resumes after blur', async ({
  page,
}) => {
  await page.goto('/toast.html');
  const trigger = page.getByRole('button', { name: 'Show toast' });
  await trigger.click();
  const toast = page.getByRole('status').filter({ hasText: 'Toast 1' });
  const close = toast.getByRole('button');
  await page.mouse.move(0, 0);
  await expect(close).toHaveCSS('opacity', '0');

  await tabBackToClose(page, close);
  await trigger.focus();
  await expect(toast).toBeHidden({ timeout: pastDelay * 2 });
});

test('closing a toast with the mouse leaves focus alone', async ({ page }) => {
  await page.goto('/toast.html');
  const trigger = page.getByRole('button', { name: 'Show toast' });
  await trigger.click();
  const toast = page.getByRole('status').filter({ hasText: 'Toast 1' });

  await toast.hover();
  await toast.getByRole('button').click();
  await expect(toast).toBeHidden();
  await expect(trigger).not.toBeFocused();
});

test('announces nested blocks in a toast as separate words', async ({
  page,
}) => {
  await page.goto('/toast.html');
  await page.getByRole('button', { name: 'Show rich toast' }).click();
  await expect(page.locator('.eds-toast-announcer')).toHaveText(
    'Lagret Første Andre',
  );
});
