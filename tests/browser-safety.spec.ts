import { expect, test } from '@playwright/test';

test('a fictional session follows the shopper without setting cookies', async ({ page, context }) => {
  await page.goto('./');
  await page.getByRole('link', { name: /Browser Safety/ }).click();
  await expect(page).toHaveTitle('Browser Safety · Cyber Basics');
  await expect(page.getByText('No sign-in cookie', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByText('Password accepted', { exact: true })).toBeVisible();
  await expect(page.getByText('Sign-in cookie saved')).toHaveCount(0);
  const cookie = page.locator('.sample-ticket code');
  await expect(cookie).toHaveCount(0);
  await page.getByRole('button', { name: 'Approve my sign-in' }).click();
  const ticketPattern = /^session_id=[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
  await expect(cookie).toHaveText(ticketPattern);
  const firstTicket = (await cookie.textContent()) ?? '';
  await expect(page.locator('.cookie-direction')).toHaveText(/shop\.example\s*Browser/);
  await page.getByText('How does the browser protect it?').click();
  await expect(page.locator('.sample-ticket details')).toContainText('HttpOnly');
  await page.getByText('How does the browser protect it?').click();
  await expect(page.getByText('Sign-in cookie saved')).toBeVisible();
  await page.getByRole('button', { name: 'Basket' }).click();
  await expect(page.getByText(/request for your basket/)).toBeVisible();
  await expect(page.locator('.cookie-direction')).toHaveText(/Browser\s*shop\.example/);
  await expect(cookie).toHaveText(firstTicket);
  await page.getByRole('button', { name: 'Orders' }).click();
  await expect(page.getByText(/same cookie/)).toBeVisible();
  await expect(cookie).toHaveText(firstTicket);
  await page.getByText('Next · Tickets').click();
  await expect(page.getByText(/Alex installs the fake update/)).toBeVisible();
  await expect(page.getByText('The gate accepts a valid ticket')).toBeVisible();
  await expect(page.getByText(/The original cookie is still/)).toBeVisible();
  await page.getByText('How can I protect my sign-in cookie?').click();
  await expect(page.getByText(/Check for updates in the browser/)).toBeVisible();
  await expect(page.getByText('Check browser extensions too.')).toBeVisible();
  await page.getByRole('button', { name: 'Plane ticket' }).click();
  await expect(page.getByText(/The airline checks/)).toBeVisible();
  await expect(page.getByText(/copied cookie alone/)).toBeVisible();
  await expect(page.getByText('Why not ask every time?')).toBeVisible();
  await page.getByText('Back', { exact: true }).click();
  await expect(page.getByText('Your orders', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(page.getByText('Cookie removed')).toBeVisible();
  await expect(cookie).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Orders' })).toHaveCount(0);
  await page.getByText('Sign in again', { exact: true }).click();
  await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByRole('button', { name: 'Approve my sign-in' }).click();
  await expect(cookie).toHaveText(ticketPattern);
  await expect(cookie).not.toHaveText(firstTicket);
  expect(await context.cookies()).toEqual([]);
});

test('compares closing a tab, clearing local data and ending sessions', async ({ page }) => {
  await page.goto('./?browser');
  await page.getByLabel('Jump to step').selectOption('2');
  await expect(page.getByText('Cookie may remain')).toBeVisible();
  await page.getByText('Clear cookies', { exact: true }).click();
  await expect(page.getByText('Local cookie removed')).toBeVisible();
  await expect(page.getByText('Session may stay active')).toBeVisible();
  await page.getByText('Sign out', { exact: true }).click();
  await expect(page.getByText('Current session cancelled')).toBeVisible();
  await page.getByText('Sign out everywhere', { exact: true }).click();
  await expect(page.getByText('All shop sessions cancelled')).toBeVisible();
  await page.getByText(/Clear cookies automatically/).click();
  await expect(page.getByText(/On-device site data/)).toBeVisible();
});

test('safety choices give feedback and fit a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('./?browser');
  const jump = page.getByLabel('Jump to step');
  const fits = async () =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  for (let i = 0; i < 9; i++) {
    await jump.selectOption(String(i));
    await expect(page.locator('.browser-lesson:visible')).toHaveCount(1);
    await fits();
  }
  await jump.selectOption('3');
  await page.getByRole('checkbox', { name: 'Verify you are human' }).check();
  await expect(page.getByText('Additional verification required')).toBeVisible();
  await fits();
  await page.getByText('Trust the check because it looks familiar').click();
  await expect(page.locator('.feedback.warning:visible')).toContainText('harmful software');
  await page.getByText('Close the page without running anything').click();
  await expect(page.locator('.feedback.safe:visible')).toContainText('shop’s official app');
  await page.getByText('Next · Permissions').click();
  for (const label of ['Extension', 'Phone app', 'Video call']) {
    await page.getByRole('button', { name: label, exact: true }).click();
    await page
      .getByRole('button', {
        name: label === 'Video call' ? 'Yes, it fits the job' : 'No, it asks for too much',
      })
      .click();
    await expect(page.locator('.feedback.safe:visible')).toBeVisible();
    await fits();
  }
  await page.getByText('Next · HTTP vs HTTPS').click();
  await expect(page.getByText('Step 6 of 9')).toBeVisible();
  await page.getByRole('button', { name: 'HTTPS', exact: true }).click();
  await fits();
  await page.getByText('Next · Public Wi-Fi').click();
  await page.getByText(/strongest signal/).click();
  await expect(page.locator('.feedback.warning:visible')).toContainText('signal');
  await page.getByText(/Switch to mobile data/).click();
  await expect(page.locator('.feedback.safe:visible')).toBeVisible();
  await page.getByText('Next · Action plan').click();
  await expect(page.getByText('Cancel the tickets.')).toBeVisible();
  await page.getByText('Next · Recap').click();
  await expect(page.getByText('Step 9 of 9')).toBeVisible();
  const recap = page.locator('.browser-lesson:visible');
  await expect(recap.getByRole('heading')).toHaveText('What we’ve learnt and why it matters');
  await expect(recap.getByRole('listitem')).toHaveCount(7);
  await expect(recap).toContainText('a session you’ve already approved');
  await expect(recap).toContainText('Close the tab if a check asks you to run a command.');
  await expect(recap).toContainText('Check the address as well as HTTPS.');
  await fits();
  await page.locator('.lesson-controls').getByRole('link').click();
  await expect(page.getByRole('heading', { name: 'Email Security' })).toBeVisible();
  await page.getByRole('link', { name: 'All lessons' }).click();
  await expect(page.getByRole('heading', { name: 'Learn cyber security' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Browser Safety/ })).toContainText('9 steps');
});

test('HTTP and HTTPS compare fictional data without sending it anywhere', async ({ page, context }) => {
  await page.goto('./?browser');
  await page.getByLabel('Jump to step').selectOption({ label: '6. HTTP vs HTTPS' });
  const http = page.getByRole('button', { name: 'HTTP', exact: true });
  const https = page.getByRole('button', { name: 'HTTPS', exact: true });
  const cells = page.getByRole('table', { name: 'What’s visible on the way' }).getByRole('cell');
  const readable = ['Alex', 'Mango train 42!', '9b26fa…80a2'];
  await expect(http).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('HTTP is like a postcard')).toBeVisible();
  await expect(cells).toHaveText(readable);
  await page.evaluate(() => document.fonts.ready);
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await https.click();
  await expect(https).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('HTTPS is like a sealed envelope')).toBeVisible();
  await expect(page.getByText('https://shop.example', { exact: true })).toBeVisible();
  await expect(cells).toHaveText(['Encrypted', 'Encrypted', 'Encrypted']);
  await expect(page.getByText(/A fake shop using HTTPS/)).toBeVisible();
  await expect(page.getByText(/checks the site’s certificate first/)).toBeVisible();
  await page.getByText('Next · Public Wi-Fi').click();
  await expect(page.getByText('Banking on café Wi-Fi?')).toBeVisible();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(https).toHaveAttribute('aria-pressed', 'true');
  await http.click();
  await expect(cells).toHaveText(readable);
  expect(requests).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});

test('a certificate warning lets the learner back out safely inside the demo', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('./?browser');
  await page.getByLabel('Jump to step').selectOption('5');
  await page.getByRole('button', { name: 'Certificate warning' }).click();
  const example = page.locator('.certificate-scene');
  await expect(example.getByText('Your connection is not private')).toBeVisible();
  await expect(example.getByText(/has expired/)).toBeVisible();
  await expect(example.getByText(/Go back or close the tab/)).toBeVisible();
  await expect(example.getByRole('button')).toHaveCount(1);
  await expect(example.getByRole('link')).toHaveCount(0);
  await example.getByRole('button', { name: 'Back to safety' }).click();
  await expect(example.getByText('You left the site safely')).toBeVisible();
  await expect(page).toHaveURL('./?browser');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await example.getByRole('button', { name: 'Show the warning again' }).click();
  await expect(example.getByText('Your connection is not private')).toBeVisible();
  await page.getByRole('button', { name: 'HTTPS', exact: true }).click();
  await expect(example).toHaveCount(0);
  await expect(page.getByText('HTTPS is like a sealed envelope')).toBeVisible();
});

test('the practice check reveals a warning without accessing the clipboard', async ({ page }) => {
  await page.addInitScript(() => {
    const recordAccess = () => document.documentElement.setAttribute('data-clipboard-access', 'yes');
    Object.defineProperty(navigator, 'clipboard', { get: recordAccess });
    for (const event of ['copy', 'paste', 'cut']) document.addEventListener(event, recordAccess);
  });
  await page.goto('./?browser');
  await page.getByLabel('Jump to step').selectOption('3');
  const checkbox = page.getByRole('checkbox', { name: 'Verify you are human' });
  const question = page.getByRole('group', { name: 'What would you do?' });
  const prompt = page.locator('#verification-message');
  await expect(page.getByText('Practice only. Nothing is copied or run.')).toBeVisible();
  await expect(question).toBeHidden();
  await expect(prompt).not.toContainText('Windows Run');
  await checkbox.press('Space');
  await expect(checkbox).toBeChecked();
  await expect(prompt.getByText('Windows Run')).toBeVisible();
  await expect(page.getByText(/can start programs on your computer/)).toBeVisible();
  await expect(question).toBeVisible();
  await question.getByRole('button', { name: /Close the page/ }).click();
  await expect(page.locator('.feedback.safe:visible')).toContainText('stays in your browser');
  await page.getByText('What if I’ve seen this on a real website?').click();
  await expect(page.getByText(/Only ticked the box/)).toBeVisible();
  await expect(page.getByText(/Already ran something/)).toBeVisible();
  await checkbox.uncheck();
  await expect(question).toBeHidden();
  await checkbox.check();
  await expect(page.locator('.feedback:visible')).toHaveCount(0);
  await expect(page.locator('html')).not.toHaveAttribute('data-clipboard-access');
  await expect(page).toHaveURL('./?browser');
});

test('practice sign-in checks both fields before offering MFA', async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('./?browser');
  const login = page.getByRole('form', { name: 'Practice Shop sign-in' });
  const username = login.getByLabel('Username');
  const password = login.getByLabel('Password', { exact: true });
  await expect(username).toHaveValue('Alex');
  await expect(password).toHaveAttribute('type', 'password');
  await login.getByRole('button', { name: 'Show password' }).click();
  await expect(password).toHaveAttribute('type', 'text');
  const original = await password.inputValue();
  await password.fill(original + 'x');
  await password.press('Enter');
  await expect(login.getByRole('alert')).toContainText('Sign-in failed');
  await expect(page.getByText('No sign-in cookie', { exact: true })).toBeVisible();
  await expect(page.getByText('Approve my sign-in')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await login.getByText('Restore sample details').click();
  await expect(password).toHaveAttribute('type', 'password');
  await expect(password).toHaveValue(original);
  await username.fill('Other user');
  await login.getByText('Sign in', { exact: true }).click();
  await expect(login.getByRole('alert')).toBeVisible();
  await username.fill('Alex');
  await expect(login.getByRole('alert')).toHaveCount(0);
  await password.press('Enter');
  await expect(page.getByText('Approve my sign-in')).toBeVisible();
  await expect(page.getByText('No sign-in cookie', { exact: true })).toBeVisible();
  expect(await context.cookies()).toEqual([]);
});

test('the cookie introduction connects familiar sign-ins to the risk of theft', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./?browser');
  await expect(page.getByRole('heading', { name: 'Why am I still signed in?' })).toBeVisible();
  await expect(page.getByText(/closed a tab or restarted your browser/)).toBeVisible();
  await expect(page.getByText(/previous guest still signed in/)).toBeVisible();
  await expect(page.getByText(/A sign-in cookie works like a ticket/)).toBeVisible();
  await expect(page.getByText(/A TV app can save a similar ticket/)).toBeVisible();
  const warning = page.locator('p').filter({ hasText: 'What if someone steals your sign-in cookie?' });
  await expect(warning).toContainText(
    'without asking for your password or a code from your phone (MFA)',
  );
  await expect(warning).toBeInViewport({ ratio: 1 });
  await page.getByLabel('Jump to step').selectOption('2');
  await page.getByText('Forgot to sign out of a hotel TV?').click();
  await expect(page.getByRole('link', { name: /sign out a device remotely/ })).toHaveAttribute(
    'href',
    'https://help.netflix.com/en/node/128180',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});
