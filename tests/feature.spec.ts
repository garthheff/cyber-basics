import { expect, test, type Page } from '@playwright/test';
import { lessons, videos } from '../src/videos';
import { showPlaybackSettings } from './playback-menu';

const checklist = (page: Page) => page.locator('[aria-controls="shelf-checklist"]');
const history = (page: Page) => page.locator('#videos .archive-head');

async function expectSpotlight(page: Page, episode: number) {
  const banner = page.locator('.spotlight');
  const video = videos[episode - 1];
  await expect(banner).toHaveAttribute('href', '?watch=' + video.slug);
  await expect(banner.getByRole('heading', { level: 2 })).toHaveAccessibleName(video.title);
  await expect(banner.locator('.spot-art')).toBeVisible();
  if (episode !== 1) await expect(banner.locator('.spot-meta')).toContainText('Watch next');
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
  await showPlaybackSettings(page);
  await expect(page.locator('.viewer .mark-watched')).toHaveAttribute('aria-pressed', 'true');
}

async function closePlayer(page: Page) {
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
}

test('finishing episode one recommends MFA, keeps focus in place and moves the replay below lessons', async ({ page }) => {
  await page.goto('./');
  await expectSpotlight(page, 1);
  await expect(page.locator('.spot-meta')).toContainText('Start here');
  await page.evaluate(() => document.fonts.ready);
  const card = page.locator('article a[href="?watch=password-safety"]');
  const next = page.locator('article a[href="?watch=mfa"]');
  await card.evaluate((link) => link.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const initialY = (await card.boundingBox())!.y;
  await card.click();
  await finishEpisode(page);
  await closePlayer(page);
  await expectSpotlight(page, 2);
  await expect(next).toBeFocused();
  await expect.poll(async () => Math.abs((await next.boundingBox())!.y - initialY)).toBeLessThan(2);
  await expect(card).toHaveCount(0);
  await expect(history(page)).toHaveAttribute('aria-expanded', 'false');
  await expect(history(page)).toContainText('Watched lessons');
  await expect(history(page)).toContainText('1 of ' + lessons.length);

  await page.reload();
  await expectSpotlight(page, 2);
  await history(page).click();
  await expect(card).toHaveAccessibleName(/^Replay Episode 1,/);
  await card.click();
  await expect(page).toHaveURL('./?watch=password-safety');
  await expect(page.locator('video')).toHaveJSProperty('paused', false);
  await closePlayer(page);
  await expect(card).toBeFocused();
  await expectSpotlight(page, 2);
});

test('old banner preferences do not hide recommendations and watched lessons can be restored', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => {
    localStorage.setItem('cyber-basics.compact-banner.password-safety', 'true');
    localStorage.setItem('cyber-basics.watched.password-safety', 'true');
  });
  await page.reload();
  await expectSpotlight(page, 2);
  await history(page).click();
  const watched = page.locator('#videos-history .rack-tick');
  await expect(watched).toHaveAttribute('aria-pressed', 'true');
  await expect(watched).toHaveAccessibleName(/^Mark unwatched,/);
  await watched.click();
  await expect(history(page)).toHaveCount(0);
  await expectSpotlight(page, 1);
  await page.reload();
  await expectSpotlight(page, 1);
  await expect(page.locator('#videos .rack-link').first()).toHaveAttribute('href', '?watch=password-safety');
});

test('finishing the first video in a second tab updates the open library', async ({ page, context }) => {
  await page.goto('./');
  await expectSpotlight(page, 1);
  const other = await context.newPage();
  await other.goto('./?watch=password-safety');
  await other.getByRole('button', { name: 'Play video', exact: true }).click();
  await finishEpisode(other);
  await expectSpotlight(page, 2);
  await history(page).click();
  await expect(page.locator('#videos-history .rack-link')).toHaveAttribute('href', '?watch=password-safety');
  await other.close();
});

test('early exits keep episode one and recommendations skip episodes finished out of order', async ({ page }) => {
  await page.goto('./');
  const mfa = page.locator('article a[href="?watch=mfa"]');
  await page.locator('.spotlight').click();
  await page.waitForFunction(() => document.querySelector('video')!.currentTime > 0);
  await closePlayer(page);
  await expectSpotlight(page, 1);
  await expect(history(page)).toHaveCount(0);
  await mfa.click();
  await finishEpisode(page);
  await closePlayer(page);
  await page.reload();
  await expectSpotlight(page, 1);
  await history(page).click();
  await expect(mfa).toHaveAccessibleName(/^Replay Episode 2,/);
  await checklist(page).click();
  const mfaQuestion = page.getByRole('checkbox', { name: /MFA/ });
  await expect(mfaQuestion).not.toBeChecked();
  await mfaQuestion.check();
  await expect(history(page)).toHaveCount(0);
  await mfaQuestion.uncheck();
  await history(page).click();
  await expect(mfa).toHaveAccessibleName(/^Replay Episode 2,/);

  await page.locator('.spotlight').click();
  await finishEpisode(page);
  await closePlayer(page);
  await page.reload();
  await expectSpotlight(page, 3);
  await history(page).click();
  await expect(page.locator('#videos-history .rack-link')).toHaveCount(2);
  await expect(page.locator('#videos-history .rack-link').first()).toHaveAttribute('href', '?watch=password-safety');
  await expect(mfa).toBeVisible();
});

test('Watch next follows checklist ticks while paging and expanding shelves', async ({ page }) => {
  await page.goto('./');
  await checklist(page).click();
  const passwords = page.getByRole('checkbox', { name: /each password unique/ });
  const mfa = page.getByRole('checkbox', { name: /MFA/ });
  await passwords.check();
  await expectSpotlight(page, 2);
  await mfa.check();
  await expectSpotlight(page, 3);
  await page.getByRole('button', { name: 'Next lessons' }).click();
  await expectSpotlight(page, 3);
  await page.locator('#real-stories .rack-toggle').click();
  await expectSpotlight(page, 3);
  await mfa.uncheck();
  await expectSpotlight(page, 2);
  await passwords.uncheck();
  await expectSpotlight(page, 1);
  await expect(page.locator('.rack-archive')).toHaveCount(0);
});

test('finishing the checklist is distinct from watching the whole series', async ({ page }) => {
  await page.goto('./');
  await checklist(page).click();
  const boxes = page.getByRole('checkbox');
  await expect(boxes.first()).toBeVisible();
  for (const box of (await boxes.all()).slice(1)) await box.check();
  await expectSpotlight(page, 1);
  await page.locator('.spotlight').click();
  await finishEpisode(page);
  await closePlayer(page);
  const done = page.locator('.shelf-all-done');
  await expect(done).toContainText('You’re up to date with your checklist');
  await expect(history(page)).toContainText('1 of 1');
  await boxes.first().check();
  await expect(done).toBeVisible();
  await expect(page.locator('.rack')).toHaveCount(0);
  await page.getByRole('button', { name: 'Close checklist' }).click();
  await expect(checklist(page)).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Clear ticks' }).click();
  await expectSpotlight(page, 2);
  await expect(history(page)).toContainText('1 of ' + lessons.length);
});

test('the last unwatched episode leads to a completion message even after reload', async ({ page }) => {
  await page.goto('./');
  await page.evaluate((slugs) => {
    for (const slug of slugs) localStorage.setItem('cyber-basics.watched.' + slug, 'true');
  }, videos.slice(0, -1).map(({ slug }) => slug));
  await page.reload();
  await expectSpotlight(page, videos.length);
  await page.locator('.spotlight').click();
  await finishEpisode(page);
  await closePlayer(page);
  const completion = page.locator('.shelf-all-done');
  await expect(completion).toContainText('You’ve watched every video.');
  await page.reload();
  await expect(completion).toContainText('You’ve watched every video.');
  await expect(page.locator('.spotlight')).toHaveCount(0);
  await expect(page.locator('.archive-head')).toHaveCount(4);
  for (const toggle of await page.locator('.archive-head').all()) await toggle.click();
  await expect(page.locator('article .rack-tick[aria-pressed="true"]')).toHaveCount(videos.length);
  await checklist(page).click();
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
  await expectSpotlight(page, 2);
  await history(page).click();
  await expect(page.locator('#videos-history .rack-link')).toHaveAttribute('href', '?watch=password-safety');
  await page.reload();
  await expectSpotlight(page, 1);
  await expect(history(page)).toHaveCount(0);
});
