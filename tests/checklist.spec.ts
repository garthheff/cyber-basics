import { expect, test, type Page } from '@playwright/test';
import { videos } from '../src/videos';

const all = videos.map(({ slug }) => slug);
const groups = [
  ['password-safety'],
  ['mfa'],
  ['browser-safety'],
  ['password-vaults'],
  ['data-breach', 'breach-response'],
  ['phishing', 'help'],
  ['ai', 'how-ai-works'],
  ['caller'],
  ['scam-help'],
  ['social-safety'],
  ['boat-invoice', 'adelaide-atm', 'real-julian'],
  ['footy-tickets', 'mattress-sale'],
  ['sim-swap', 'louise-facebook', 'real-vote'],
  ['maggie-romance', 'real-concert'],
  ['wallet-payments'],
  ['website-check', 'real-booking', 'real-caravan', 'real-rental'],
  ['scams-australia'],
  ['bank-callback', 'family-message'],
  ['mygov-warning', 'real-footscray', 'real-rewards'],
  ['payid-upgrade', 'unexpected-deposit'],
  ['app-permissions'],
  ['safe-apps'],
  ['device-safety'],
  ['real-broome', 'real-sylvie'],
  ['real-payday', 'real-recovery'],
  ['real-tipsy', 'real-flood', 'real-family', 'real-appeal', 'real-canberra'],
  ['youth-robux'],
  ['youth-gaming'],
  ['youth-group-chat'],
  ['learn-more', 'australian-creators'],
];

const checklistToggle = (page: Page) => page.locator('[aria-controls="shelf-checklist"]');

async function expectVideos(page: Page, slugs: string[]) {
  // Each changed answer resets the shelves to their first page.
  await expect(page.locator('.shelf-intro')).toBeVisible();
  for (const toggle of await page.locator('.rack-toggle').all()) {
    if (await toggle.getAttribute('aria-expanded') === 'false') await toggle.click();
  }
  await expect
    .poll(() =>
      page.locator('article a.rack-link').evaluateAll((links) => links.map((a) => a.getAttribute('href'))),
    )
    .toEqual(slugs.map((slug) => '?watch=' + slug));
}

test('the checklist spans three columns above the videos on desktop', async ({ page }) => {
  await page.goto('./');
  await expect(checklistToggle(page)).toHaveAttribute('aria-expanded', 'false');
  await checklistToggle(page).click();
  const checklist = page.getByRole('complementary', { name: 'Safety checklist' });
  const boxes = checklist.getByRole('checkbox');
  await expect(boxes).toHaveCount(groups.length);
  await page.evaluate(() => document.fonts.ready);
  const columns = await boxes.evaluateAll((items) =>
    items.map((el) => Math.round(el.getBoundingClientRect().left)),
  );
  expect(new Set(columns).size).toBe(3);
  expect(columns.slice(0, 3)).toEqual([...new Set(columns)].sort((a, b) => a - b));
  const panel = (await checklist.boundingBox())!;
  const firstVideo = (await page.getByRole('article').first().boundingBox())!;
  expect(panel.y + panel.height).toBeLessThanOrEqual(firstVideo.y);
});

test('ticking and unticking only hides and restores the linked episodes in order', async ({ page }) => {
  test.setTimeout(60_000);
  expect(groups.flat().sort()).toEqual([...all].sort());
  await page.goto('./');
  await checklistToggle(page).click();
  const boxes = page.getByRole('checkbox');
  await expectVideos(page, all);
  for (const [index, group] of groups.entries()) {
    await boxes.nth(index).check();
    await expectVideos(page, all.filter((slug) => !group.includes(slug)));
    await boxes.nth(index).uncheck();
    await expectVideos(page, all);
  }

  for (const box of await boxes.all()) await box.check();
  await expectVideos(page, []);
  await expect(page.locator('.shelf-all-done')).toContainText('up to date with your checklist');
  await expect(page.locator('.checklist-actions')).toContainText('0 videos left');
  await boxes.nth(4).uncheck();
  await expectVideos(page, ['data-breach', 'breach-response']);
  await boxes.nth(5).uncheck();
  await expectVideos(page, ['data-breach', 'phishing', 'help', 'breach-response']);
  await page.getByRole('button', { name: 'Clear ticks' }).click();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
  await expectVideos(page, all);
});

test('a folded checklist keeps its filter when browsing shelves and can be cleared in place', async ({ page }) => {
  await page.goto('./');
  await checklistToggle(page).click();
  const mfa = page.getByRole('checkbox').nth(1);
  await mfa.check();
  await page.getByRole('button', { name: `View ${all.length - 1} videos` }).click();
  await expect(checklistToggle(page)).toBeFocused();
  await expect(checklistToggle(page)).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.shelf-filter')).toContainText(`Showing ${all.length - 1} videos`);
  await page.locator('#shelf-jumps a[href="#real-stories"]').click();
  await expect(page.locator('#real-stories-heading')).toBeInViewport();
  await expectVideos(page, all.filter((slug) => slug !== 'mfa'));
  await checklistToggle(page).click();
  await expect(mfa).toBeChecked();
  await checklistToggle(page).click();
  await page.getByRole('button', { name: 'Clear ticks' }).click();
  await expect(page.locator('.shelf-filter')).toHaveCount(0);
  await expectVideos(page, all);
});

test('the player follows the checklist and returns to the list after its last video', async ({ page }) => {
  await page.goto('./');
  await checklistToggle(page).click();
  const boxes = page.getByRole('checkbox');
  for (const index of groups.keys()) {
    if (index !== 1 && index !== 3) await boxes.nth(index).check();
  }
  await expectVideos(page, ['mfa', 'password-vaults']);
  await page.locator('article a.rack-link').first().click();
  const next = page.getByRole('link', { name: /^Next on your list/ });
  await expect(next).toHaveAttribute('href', '?watch=password-vaults');
  await next.click();
  await expect(page).toHaveURL('./?watch=password-vaults');
  await page.getByRole('button', { name: 'Back to your list' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expectVideos(page, ['mfa', 'password-vaults']);
  await page.reload();
  await checklistToggle(page).click();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
  await expectVideos(page, all);
});

test('on a phone the checklist folds away and keeps the answers after watching', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto('./');
  const toggle = checklistToggle(page);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  const boxes = page.getByRole('checkbox');
  await expect(boxes).toHaveCount(groups.length);
  await boxes.nth(4).check();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  const remaining = all.filter((slug) => !groups[4].includes(slug));
  await expectVideos(page, remaining);
  await page.locator('article a.rack-link').first().click();
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expectVideos(page, remaining);
  await toggle.click();
  await expect(boxes.nth(4)).toBeChecked();
  await boxes.nth(4).uncheck();
  await expectVideos(page, all);
});
