import { test, expect } from '@playwright/test';

test('the homepage explains the lessons and expands the author’s introduction', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('./');
  await expect(page.getByText('why this advice matters?')).toBeVisible();
  const handbook = page.getByRole('link', { name: /Australian Government’s Cyber Security Handbook/ });
  await expect(handbook).toHaveAttribute(
    'href',
    /^https:\/\/www\.cyber\.gov\.au\/publication\/personal-cyber-security-handbook\//,
  );
  await expect(handbook).toHaveAttribute('target', '_blank');
  const summary = page.getByText('Why I created this site');
  const purpose = page.getByText(/I created Cyber Basics to help answer/);
  await expect(purpose).toBeHidden();
  await summary.press('Enter');
  await expect(purpose).toBeVisible();
  await expect(page.getByText(/You don’t need to be a technical person/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await summary.click();
  await expect(purpose).toBeHidden();
  await expect(page.getByRole('link', { name: /Start lesson/ })).toHaveCount(4);
  const planned = page.getByRole('region', { name: 'Planned lessons' });
  await expect(planned.getByRole('listitem')).toHaveCount(15);
  await expect(planned.getByText('To be built', { exact: true })).toHaveCount(15);
  await expect(planned.locator('a, button')).toHaveCount(0);
  await expect(planned.getByText('Home Wi-Fi & Smart Devices')).toBeVisible();
  await expect(planned.getByText('Reporting Cybercrime')).toBeVisible();
});

test('navigation and assets stay inside the site directory', async ({ page, baseURL }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.goto('./');
  await page.getByRole('link', { name: /Password Security/ }).click();
  await expect(page).toHaveURL('./?password');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByLabel('Jump to step').selectOption('10');
  await page.getByRole('link', { name: 'Next lesson' }).click();
  await expect(page).toHaveURL('./?phishing');
  await page.getByRole('button', { name: 'Open my usual banking app' }).click();
  await page.getByText('Next scenario').click();
  await page.getByRole('button', { name: /Check my original order/ }).click();
  await page.getByText('Next scenario').click();
  await page.getByRole('button', { name: /Keep the code private/ }).click();
  await page.getByText('See my results').click();
  await page.getByRole('link', { name: 'Browser Safety' }).click();
  await expect(page).toHaveURL('./?browser');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Browser Safety' })).toBeVisible();
  await page.getByRole('link', { name: 'All lessons' }).click();
  await expect(page).toHaveURL('./');
  await page.getByRole('link', { name: /Browser Safety/ }).click();
  await page.getByLabel('Jump to step').selectOption({ label: '9. Recap' });
  await page.getByRole('link', { name: 'Next lesson' }).click();
  await expect(page).toHaveURL('./?email');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Email Security' })).toBeVisible();
  await page.getByLabel('Jump to step').selectOption({ label: '6. Recap' });
  await page.locator('.lesson-controls').getByRole('link').click();
  await expect(page).toHaveURL('./');
  await page.getByRole('link', { name: /Spotting Phishing/ }).click();
  await page.getByRole('link', { name: 'Cyber Basics' }).click();
  await expect(page).toHaveURL('./');
  expect(requests.filter((url) => /^https?:/.test(url) && !url.startsWith(baseURL!))).toEqual([]);
});

test('practice account stays in memory and verifies the exact password', async ({ page }) => {
  await page.goto('./');
  await page.getByText('Password Security').click();
  await page.getByText('Register', { exact: true }).click();
  await expect(page.locator('code').nth(1)).toHaveText(/^[a-f0-9]{64}$/);
  await page.getByText('Next · Try hashing').click();
  await page.getByText('Next · Log in').click();
  for (const [password, message] of [
    ['mango train 42!', 'failed'],
    ['Mango train 42!', 'signed in'],
  ]) {
    await page.getByLabel('Fake password').fill(password);
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    await expect(page.getByRole('status')).toContainText(message);
    await expect(page.getByRole('status')).toHaveCSS(
      'background-color',
      message === 'failed' ? 'rgb(255, 228, 228)' : 'rgb(196, 239, 223)',
    );
  }
  await page.setViewportSize({ width: 375, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();
});
test('leak impact and independent MFA', async ({ page }) => {
  await page.goto('./?password');
  await page.getByText('Register', { exact: true }).click();
  const jump = page.getByLabel('Jump to step');
  await jump.selectOption('3');
  await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();
  await page.getByLabel('Fake password').fill('Mango train 42!');
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  await expect(page.getByText('Exact match')).toBeVisible();
  await page.getByText('Next · Password theft').click();
  await expect(page.getByText('Offline guessing can be much faster.')).toBeVisible();
  await page.getByText('Next · Password reuse').click();
  await expect(page.getByRole('button', { name: /Simulate a shop leak|Reset the leak/ })).toHaveCount(0);
  await expect(page.getByText('3 of 3 accounts at risk')).toBeVisible();
  await page.getByRole('button', { name: 'Different passwords' }).click();
  await expect(page.getByText('1 of 3 accounts at risk')).toBeVisible();
  await page.getByRole('button', { name: 'Reuse one password' }).click();
  await expect(page.getByText('3 of 3 accounts at risk')).toBeVisible();
  await page.getByRole('button', { name: 'Different passwords' }).click();
  await expect(page.getByText('Leaked password fails')).toHaveCount(2);
  await page.setViewportSize({ width: 375, height: 800 });
  await page.getByText('Next · MFA').click();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByText('Leaked password fails')).toHaveCount(2);
  await page.getByText('Next · MFA').click();
  await expect(page.getByLabel('Shop username')).toHaveValue('SunnyFox');
  const masked = page.getByLabel('Shop password');
  await expect(masked).toHaveValue('Mango train 42!');
  await expect(masked).toHaveAttribute('type', 'password');
  await page.getByRole('button', { name: 'Show', exact: true }).click();
  await expect(masked).toHaveAttribute('type', 'text');
  await page.getByRole('button', { name: 'Log in again' }).click();
  await expect(page.getByLabel('6-digit code')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  await expect(page.getByText('Password accepted', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'I don’t have the code' }).click();
  await expect(page.getByText(/Sign-in blocked/)).toBeVisible();
  await page.getByText('Reset this example').click();
  await expect(page.getByRole('button', { name: 'Log in again' })).toBeVisible();
  await jump.selectOption('7');
  await expect(page.getByText(/Google Password Manager/).first()).toBeVisible();
  await jump.selectOption('8');
  await expect(page.getByText('Both sign-in steps are exposed')).toBeVisible();
  await page.getByRole('button', { name: 'Separate authenticator' }).click();
  await expect(page.getByText(/Email still asks/)).toBeVisible();
  await jump.selectOption('10');
  await page.getByText('Reveal first finding').click();
  await expect(page.getByText('120,000 of 1,000,000 hashes cracked')).toBeVisible();
  await page.getByText('Reveal next finding').click();
  await expect(page.getByText('Sam Taylor')).toBeVisible();
  await expect(page.getByText('SamT1988', { exact: true })).toBeVisible();
  await expect(page.getByText('150,000 of 1,000,000 hashes cracked')).toBeVisible();
  await page.getByText('Reveal password reuse').click();
  await expect(page.getByText('200,000 of 1,000,000 passwords exposed')).toBeVisible();
  await expect(page.getByText(/Different password · No new exposure/)).toBeVisible();
  await page.getByText('Check MFA coverage').click();
  await expect(page.locator('.impact b')).toHaveText(['120,000', '80,000']);
  await page.getByText('What if everyone used MFA?').click();
  await expect(page.locator('.impact b')).toHaveText(['0', '200,000']);
  await page.getByText('Replay report').click();
  await expect(page.getByText('Reveal first finding')).toBeVisible();
});
test('one extra letter changes the fingerprint and removing it restores the match', async ({ page }) => {
  await page.goto('./?password');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByText('Next · Try hashing').click();
  const demo = page.locator('.experiment');
  const saved = demo.locator('code').nth(1);
  const practice = demo.locator('code').last();
  await expect(saved).toHaveText(/^[a-f0-9]{64}$/);
  const original = await saved.innerText();
  await expect(practice).toHaveText(original);
  await demo.getByText('Add an x').click();
  await expect(demo.getByText('Different fingerprints')).toBeVisible();
  await expect(practice).not.toHaveText(original);
  await demo.getByRole('button', { name: 'Remove the x' }).click();
  await expect(practice).toHaveText(original);
});

test('phishing scenarios explain choices, tally first answers and reset', async ({ page }) => {
  await page.goto('./');
  await page.getByText('Spotting Phishing').click();
  await expect(page.getByText('Scenario 1 of 3')).toBeVisible();
  await page.getByRole('button', { name: 'Show clues' }).click();
  await expect(page.getByText(/The address doesn’t match/)).toBeVisible();
  await page.getByRole('button', { name: 'Choose the simulated email link' }).click();
  await expect(page.locator('.feedback.warning')).toContainText('bank’s sign-in page');
  await expect(page.getByRole('button', { name: 'Open my usual banking app' })).toBeDisabled();
  await page.getByText('Next scenario').click();
  await expect(page.getByRole('button', { name: 'Show clues' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await page.getByRole('button', { name: /Check my original order/ }).click();
  await expect(page.locator('.feedback.safe')).toContainText('tracking');
  await page.getByText('Next scenario').click();
  await page.getByRole('button', { name: /Keep the code private/ }).click();
  await page.getByText('See my results').click();
  await expect(page.getByText(/safest response in 2 of 3/)).toBeVisible();
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByText('Scenario 1 of 3')).toBeVisible();
  await page.getByRole('button', { name: 'Open my usual banking app' }).click();
  await expect(page.locator('.feedback.safe')).toBeVisible();
});

test('help can be opened and dismissed without losing the lesson', async ({ page }) => {
  await page.goto('./?phishing');
  await page.getByRole('button', { name: /Reply to check/ }).click();
  await page.getByRole('button', { name: 'Get help' }).click();
  await expect(page.getByRole('dialog')).toContainText('Call your bank');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.locator('.feedback.warning')).toContainText('reply goes to the sender');
});

test('all lesson screens fit a narrow phone without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  const fits = async () =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.goto('./');
  await page.getByText('Password Security').waitFor();
  await fits();
  await page.getByText('Spotting Phishing').click();
  await page.getByRole('button', { name: 'Show clues' }).click();
  await fits();
  await page.getByRole('link', { name: 'All lessons' }).click();
  await page.getByText('Password Security').click();
  await page.getByText('Register', { exact: true }).waitFor();
  await fits();
  await page.getByText('Register', { exact: true }).click();
  for (let n = 1; n < 11; n++) {
    await page.getByLabel('Jump to step').selectOption(String(n));
    await expect(page.locator('.lesson section:visible')).toHaveCount(1);
    await fits();
  }
});

test('the practice login can restore edited details without keeping an old result', async ({ page }) => {
  await page.goto('./?password');
  await page.getByLabel('Fake username').fill('Pretend Panda');
  await page.getByLabel('Fake password').fill('Made up example');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByLabel('Jump to step').selectOption('3');
  await page.getByLabel('Fake username').fill('Other name');
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('No account');
  await page.getByText('Restore original details').click();
  await expect(page.getByLabel('Fake username')).toHaveValue('Pretend Panda');
  await expect(page.getByRole('status')).toHaveCount(0);
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('signed in');
  await page.getByLabel('Fake password').fill('Different example');
  await expect(page.getByRole('status')).toHaveCount(0);
});
