import { expect, test, type Page } from '@playwright/test';
import { videos } from '../src/videos';

async function expectFullBanner(page: Page, episode: number) {
  const banner = page.locator('.feature');
  const video = videos[episode - 1];
  await expect(banner.locator('.watch')).toHaveAttribute('href', '?watch=' + video.slug);
  await expect(banner.getByRole('heading', { level: 1 })).toHaveAccessibleName(video.title);
  await expect(banner.locator('.feature-picture')).toBeVisible();
  if (episode !== 1) await expect(banner).not.toContainText(/start here/i);
}

async function finishEpisode(page: Page) {
  const video = page.locator('video');
  await page.waitForFunction(() => {
    const media = document.querySelector('video');
    return media && Number.isFinite(media.duration) && media.duration > 0;
  });
  // Let the browser fire the real ended event, including on the WebM fallback.
  await video.evaluate(async (media: HTMLVideoElement) => {
    media.currentTime = media.duration - 0.4;
    await media.play();
  });
  await expect(video).toHaveJSProperty('ended', true);
  await expect(page.getByRole('button', { name: 'Mark watched' })).toHaveAttribute('aria-pressed', 'true');
}

async function closePlayer(page: Page) {
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
}

test('finishing episode one recommends MFA and keeps replay available in the library', async ({ page }) => {
  await page.goto('./');
  await expectFullBanner(page, 1);
  await page.evaluate(() => document.fonts.ready);
  const card = page.locator('article a[href="?watch=password-safety"]');
  await card.evaluate((link) => link.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const initialY = (await card.boundingBox())!.y;
  await card.click();
  await finishEpisode(page);
  await closePlayer(page);
  await expectFullBanner(page, 2);
  await expect(card).toBeFocused();
  await expect(card.locator('.thumbnail .watched-tick')).toBeVisible();
  await expect(card).toHaveAccessibleName(/Watched$/);
  await expect.poll(async () => Math.abs((await card.boundingBox())!.y - initialY)).toBeLessThan(2);

  await page.reload();
  await expectFullBanner(page, 2);
  await card.click();
  await expect(page).toHaveURL('./?watch=password-safety');
  await expect(page.locator('video')).toHaveJSProperty('paused', false);
  await closePlayer(page);
  await expect(card.locator('.watched-tick')).toHaveCount(1);
  await expectFullBanner(page, 2);
});

test('the old password banner size stays separate from each new recommendation', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => {
    localStorage.setItem('cyber-basics.compact-banner.password-safety', 'true');
    localStorage.setItem('cyber-basics.watched.password-safety', 'true');
  });
  await page.reload();
  await expectFullBanner(page, 2);
  const banner = page.locator('.feature');
  await banner.getByRole('button', { name: 'Minimise banner' }).click();
  await page.reload();
  await expect(banner.locator('.feature-picture')).toBeHidden();
  await expect(banner.locator('.watch')).toHaveAttribute('href', '?watch=mfa');
  await banner.getByRole('button', { name: 'Expand banner' }).click();
  await page.reload();
  await expectFullBanner(page, 2);
});

test('finishing the first video in a second tab updates the open library', async ({ page, context }) => {
  await page.goto('./');
  await expectFullBanner(page, 1);
  const other = await context.newPage();
  await other.goto('./?watch=password-safety');
  await other.getByRole('button', { name: 'Play video', exact: true }).click();
  await finishEpisode(other);
  await expectFullBanner(page, 2);
  await expect(page.locator('article a[href="?watch=password-safety"] .watched-tick')).toHaveCount(1);
  await other.close();
});

test('early exits keep episode one and recommendations skip episodes finished out of order', async ({ page }) => {
  await page.goto('./');
  const ticks = page.locator('article .watched-tick');
  const mfa = page.locator('article a[href="?watch=mfa"]');
  await page.locator('.feature .watch').click();
  await page.waitForFunction(() => document.querySelector('video')!.currentTime > 0);
  await closePlayer(page);
  await expectFullBanner(page, 1);
  await expect(ticks).toHaveCount(0);
  await mfa.click();
  await finishEpisode(page);
  await closePlayer(page);
  await page.reload();
  await expectFullBanner(page, 1);
  await expect(ticks).toHaveCount(1);
  await expect(mfa).toHaveAccessibleName(/Watched$/);
  const mfaQuestion = page.getByRole('checkbox', { name: /MFA/ });
  await expect(mfaQuestion).not.toBeChecked();
  await mfaQuestion.check();
  await expect(mfa).toHaveCount(0);
  await mfaQuestion.uncheck();
  await expect(mfa.locator('.thumbnail .watched-tick')).toBeVisible();

  await page.locator('.feature .watch').click();
  await finishEpisode(page);
  await closePlayer(page);
  await page.reload();
  await expectFullBanner(page, 3);
  await expect(ticks).toHaveCount(2);
  await expect(mfa.locator('.watched-tick')).toBeVisible();
  await expect(page.locator('article a[href="?watch=password-safety"] .watched-tick')).toBeVisible();
});

test('Watch next follows checklist ticks even while searching or browsing a topic', async ({ page }) => {
  await page.goto('./');
  const passwords = page.getByRole('checkbox', { name: /each password unique/ });
  const mfa = page.getByRole('checkbox', { name: /MFA/ });
  await passwords.check();
  await expectFullBanner(page, 2);
  await mfa.check();
  await expectFullBanner(page, 3);
  await page.getByRole('button', { name: 'Passwords', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Apply checklist' })).toBeVisible();
  await expectFullBanner(page, 3);
  await page.getByRole('button', { name: 'Search videos' }).click();
  await page.getByRole('searchbox').fill('MFA');
  await expectFullBanner(page, 3);
  await mfa.uncheck();
  await expectFullBanner(page, 2);
  await passwords.uncheck();
  await expectFullBanner(page, 1);
  await expect(page.locator('article .watched-tick')).toHaveCount(0);
});

test('finishing the checklist is distinct from watching the whole series', async ({ page }) => {
  await page.goto('./');
  const boxes = page.getByRole('checkbox');
  await expect(boxes.first()).toBeVisible();
  for (const box of (await boxes.all()).slice(1)) await box.check();
  await expectFullBanner(page, 1);
  await page.locator('.feature .watch').click();
  await finishEpisode(page);
  await closePlayer(page);
  const banner = page.locator('.feature');
  const done = banner.getByRole('heading', { name: 'You’re up to date with your checklist' });
  await expect(done).toBeVisible();
  await expect(banner.getByRole('link', { name: 'Review checklist' })).toHaveAttribute('href', '#videos');
  await boxes.first().check();
  await expect(done).toBeVisible();
  const toggle = page.getByRole('button', { name: 'Safety checklist' });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await banner.getByRole('link', { name: 'Review checklist' }).click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('button', { name: 'Clear ticks' }).click();
  await expectFullBanner(page, 2);
  await expect(page.locator('article .watched-tick')).toHaveCount(1);
});

test('the last unwatched episode leads to a completion message even after reload', async ({ page }) => {
  await page.goto('./');
  await page.evaluate((slugs) => {
    for (const slug of slugs) localStorage.setItem('cyber-basics.watched.' + slug, 'true');
  }, videos.slice(0, -1).map(({ slug }) => slug));
  await page.reload();
  await expectFullBanner(page, videos.length);
  await page.locator('.feature .watch').click();
  await finishEpisode(page);
  await closePlayer(page);
  const completion = page.getByRole('heading', { name: 'You’ve watched all ' + videos.length + ' videos' });
  await expect(completion).toBeVisible();
  await page.reload();
  await expect(completion).toBeVisible();
  await expect(page.locator('.feature a[href="?watch=password-safety"]')).toHaveCount(0);
  await expect(page.locator('article .watched-tick')).toHaveCount(videos.length);
  await page.getByRole('checkbox', { name: /MFA/ }).check();
  await expect(completion).toBeVisible();
});

test('the recommendation advances for this visit when browser storage is blocked', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage blocked', 'SecurityError'); },
    });
  });
  await page.goto('./?watch=password-safety');
  await page.getByRole('button', { name: 'Play video', exact: true }).click();
  await finishEpisode(page);
  await closePlayer(page);
  await expectFullBanner(page, 2);
  await expect(page.locator('article a[href="?watch=password-safety"] .watched-tick')).toBeVisible();
  await page.reload();
  await expectFullBanner(page, 1);
  await expect(page.locator('article .watched-tick')).toHaveCount(0);
});
