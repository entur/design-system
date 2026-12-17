import { expect, test } from '@playwright/test';

const textFile = (name: string) => ({
  name,
  mimeType: 'text/plain',
  buffer: Buffer.from(name),
});

test('announces every upload and keeps focus when files are removed by click', async ({
  page,
}) => {
  await page.goto('/file-upload.html');
  const input = page.locator('input[type="file"]');
  const status = page.getByRole('status');

  await input.setInputFiles(textFile('first.txt'));
  await expect(status).toHaveText('Opplasting fullført: first.txt');
  await input.setInputFiles(textFile('second.txt'));
  await expect(status).toHaveText('Opplasting fullført: second.txt');

  // Clicks, since Safari does not focus a clicked button
  await page.getByRole('button', { name: /first\.txt/ }).click();
  await expect(page.getByRole('button', { name: /second\.txt/ })).toBeFocused();
  await page.getByRole('button', { name: /second\.txt/ }).click();
  await expect(page.getByRole('button', { name: /^Attachment/ })).toBeFocused();
});
