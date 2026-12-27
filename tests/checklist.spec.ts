import { expect, test, type Page } from '@playwright/test';
import { videos } from '../src/videos';

const basics = ['password-safety', 'mfa', 'password-vaults', 'data-breach', 'scam-help'];

async function expectVideos(page: Page, slugs: string[]) {
  await expect
    .poll(() =>
      page.locator('article a').evaluateAll((links) => links.map((a) => a.getAttribute('href'))),
    )
    .toEqual(slugs.map((slug) => '?watch=' + slug));
}

test('the checklist suggests each missing topic once, in episode order', async ({ page }) => {
  await page.goto('./');
  const checklist = page.getByRole('complementary', { name: 'Safety checklist' });
  const boxes = checklist.getByRole('checkbox');
  await expect(boxes).toHaveCount(6);
  await expect(page.getByRole('article')).toHaveCount(videos.length);
  await checklist.getByRole('button', { name: 'View 5 suggested videos' }).click();
  await expectVideos(page, basics);

  const [unique, strong, mfa, vault, help, breach] = await boxes.all();
  await unique.check();
  await expectVideos(page, basics);
  await strong.check();
  await expectVideos(page, basics.slice(1));
  await unique.uncheck();
  await expectVideos(page, basics);
  await unique.check();
  await mfa.check();
  await expectVideos(page, ['password-vaults', 'data-breach', 'scam-help']);
  await vault.check();
  await expectVideos(page, ['data-breach', 'scam-help']);
  await help.check();
  await expectVideos(page, ['data-breach']);
  await breach.check();
  await expect(checklist.getByRole('button', { name: 'Explore more videos' })).toBeVisible();
  const otherVideos = videos.filter(({ slug }) => !basics.includes(slug));
  await expectVideos(page, otherVideos.map(({ slug }) => slug));
  await checklist.getByRole('button', { name: 'Clear ticks' }).click();
  await expect(checklist.getByRole('checkbox', { checked: true })).toHaveCount(0);
  await expect(page.getByRole('article')).toHaveCount(videos.length);
});

test('the checklist replaces a search and keeps answers while browsing topics', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Scams', exact: true }).click();
  await page.getByRole('button', { name: 'Search videos' }).click();
  await page.getByRole('searchbox').fill('phishing');
  await expectVideos(page, ['phishing']);
  const mfa = page.getByRole('checkbox', { name: /MFA/i });
  await mfa.check();
  await expectVideos(page, ['password-safety', 'password-vaults', 'data-breach', 'scam-help']);
  await page.getByRole('button', { name: 'Passwords', exact: true }).click();
  await expectVideos(page, ['password-safety', 'mfa', 'password-vaults']);
  await expect(mfa).toBeChecked();
});

test('the player follows the checklist and returns to the list after its last video', async ({ page }) => {
  await page.goto('./');
  const boxes = page.getByRole('checkbox');
  for (const index of [0, 1, 3, 4]) await boxes.nth(index).check();
  await expectVideos(page, ['mfa', 'data-breach']);
  await page.locator('article a').first().click();
  const next = page.getByRole('link', { name: /^Next on your list/ });
  await expect(next).toHaveAttribute('href', '?watch=data-breach');
  await next.click();
  await expect(page).toHaveURL('./?watch=data-breach');
  await page.getByRole('button', { name: 'Back to your list' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expectVideos(page, ['mfa', 'data-breach']);
  await page.getByRole('button', { name: 'Show all videos' }).click();
  await expect(page.getByRole('article')).toHaveCount(videos.length);
  await page.reload();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
});

test('on a phone the checklist folds away and keeps the answers after watching', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto('./');
  const toggle = page.getByRole('button', { name: 'Safety checklist' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  const boxes = page.getByRole('checkbox');
  await expect(boxes).toHaveCount(6);
  for (let i = 0; i < 5; i++) await boxes.nth(i).check();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.getByRole('button', { name: 'View 1 suggested video' }).click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expectVideos(page, ['data-breach']);
  const video = page.locator('article a');
  await expect(video).toBeInViewport();
  await video.click();
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expectVideos(page, ['data-breach']);
  await toggle.click();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(5);
  await expect(boxes.last()).not.toBeChecked();
});
