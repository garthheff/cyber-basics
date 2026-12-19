import { expect, test } from '@playwright/test';

test('the practice inbox and reset stay on the page and survive step changes', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: /Email Security/ }).click();
  await expect(page).toHaveTitle('Email Security · Cyber Basics');
  await expect(page.getByText('Step 1 of 6')).toBeVisible();
  const requests: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() !== 'font') requests.push(request.url());
  });
  const inbox = page.getByRole('group', { name: 'Inbox messages' });
  await expect(inbox.getByRole('button')).toHaveCount(4);
  await expect(page.getByText(/12 Wattle Street/)).toBeVisible();
  await inbox.getByRole('button', { name: /Circle Chat/ }).click();
  await expect(page.getByText(/message preview can reveal/)).toBeVisible();
  await inbox.getByRole('button', { name: /Movie Club/ }).click();
  await expect(page.getByText(/subscription receipt tells/)).toBeVisible();
  const photos = inbox.getByRole('button', { name: /Lark Photos/ });
  await photos.press('Enter');
  await expect(photos).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText(/84 new photos/)).toBeVisible();
  await page.getByRole('button', { name: 'Next · Reset email' }).click();
  await expect(page.getByText('No new mail')).toBeVisible();
  await page.getByRole('button', { name: 'Send reset email' }).click();
  await expect(page.getByRole('button', { name: 'Reset email sent' })).toBeDisabled();
  await expect(page.getByText('1 new message')).toBeVisible();
  await expect(page.getByText(/Anyone reading the inbox/)).toBeVisible();
  await expect(page.locator('.email-demo a')).toHaveCount(0);
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(photos).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Next · Reset email' }).click();
  await expect(page.getByText('1 new message')).toBeVisible();
  expect(requests).toEqual([]);
  await page.reload();
  await page.getByLabel('Jump to step').selectOption('1');
  await expect(page.getByText('No new mail')).toBeVisible();
});

test('the recovery comparison shows the effect of losing email with and without backups', async ({ page }) => {
  await page.goto('./?email');
  await page.getByLabel('Jump to step').selectOption('2');
  const summary = page.locator('.email-bar:visible');
  await expect(summary).toContainText('4 of 4');
  await page.getByRole('button', { name: 'Lose inbox access' }).click();
  await expect(summary).toContainText('0 of 4');
  await expect(page.getByText('No reset available')).toHaveCount(4);
  await page.getByRole('button', { name: 'Compare with backups' }).click();
  await expect(summary).toContainText('2 of 4');
  await expect(page.getByText('No reset available')).toHaveCount(2);
  await expect(page.getByText('Saved recovery code', { exact: true })).toBeVisible();
  await expect(page.getByText('Verified mobile number', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Restore inbox access' }).click();
  await expect(summary).toContainText('4 of 4');
  await expect(page.getByText('Email or saved recovery code')).toBeVisible();
  await page.getByRole('button', { name: 'Compare without backups' }).click();
  await expect(page.getByText('Email reset', { exact: true })).toHaveCount(4);
});

test('practice settings, feedback and recap fit a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  const fits = async () =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.goto('./?email');
  await page.getByRole('button', { name: /Lark Photos/ }).click();
  await fits();
  await page.getByRole('button', { name: 'Next · Reset email' }).click();
  await page.getByRole('button', { name: 'Send reset email' }).click();
  await fits();
  await page.getByRole('button', { name: 'Next · Lost access' }).click();
  await page.getByRole('button', { name: 'Compare with backups' }).click();
  await fits();
  await page.getByRole('button', { name: 'Next · Protection' }).click();
  const switches = page.getByRole('switch');
  await expect(switches).toHaveCount(3);
  for (const setting of await switches.all()) {
    await expect(setting).not.toBeChecked();
    await setting.press('Space');
    await expect(setting).toBeChecked();
  }
  await expect(page.getByText(/leaked shop password won’t work/)).toBeVisible();
  await expect(page.getByText(/Only approve a sign-in/)).toBeVisible();
  await expect(page.getByText(/locked drawer/)).toBeVisible();
  await fits();
  await page.getByRole('button', { name: 'Next · Warning signs' }).click();
  await page.getByRole('button', { name: 'Just delete the email' }).click();
  await expect(page.getByRole('status')).toHaveClass(/failure/);
  await expect(page.getByText(/forwarding rules/)).toBeVisible();
  await page.getByRole('button', { name: 'Warn Jess and secure the account' }).click();
  await expect(page.getByRole('status')).toContainText('Good call');
  await fits();
  await page.getByRole('button', { name: 'Next · Recap' }).click();
  await expect(page.getByRole('heading', { name: 'What we’ve learnt and why it matters' })).toBeVisible();
  await expect(page.getByRole('link', { name: /recovery guide/ })).toHaveAttribute(
    'href',
    'https://www.cyber.gov.au/guidance/recover-from-email-and-online-account-compromise',
  );
  await fits();
});
