import { expect, test, type Page } from '@playwright/test';
import { currentStep, sections } from '../src/pathSteps';
import { showPlaybackSettings } from './playback-menu';
import { lessons, videos, type Slug } from '../src/videos';

const enter = (page: Page) => page.getByRole('button', { name: 'One at a time' });
const leave = (page: Page) => page.getByRole('button', { name: 'Show full library' });
const watch = (page: Page) => page.locator('.feature .watch');
async function mark(page: Page) {
  await showPlaybackSettings(page);
  await page.locator('.viewer').getByRole('button', { name: 'Mark watched', exact: true }).click();
}

async function close(page: Page) {
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
}

test('each video is reachable exactly once in small, themed groups', () => {
  const devices = sections.findIndex(({ title }) => title === 'Look after your devices');
  expect(sections[devices - 1]).toEqual({
    title: 'Protect your phone or tablet',
    slugs: ['app-permissions', 'safe-apps', 'device-safety'],
  });
  const order = sections.flatMap(({ slugs }) => slugs);
  expect([...order].sort()).toEqual(videos.map(({ slug }) => slug).sort());
  const watched = new Set<Slug>();
  for (const slug of order) {
    const step = currentStep(videos, watched)!;
    expect(step.video.slug).toBe(slug);
    expect(step.steps.length).toBeLessThanOrEqual(5);
    expect(step.lastInTopic).toBe(step.index === step.steps.length - 1);
    expect(step.lastInPath).toBe(slug === order.at(-1));
    watched.add(slug);
  }
  expect(currentStep(videos, watched)).toBeUndefined();
});

test('the path shows one video and unlocks the next only after watching or marking it', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=password-safety');
  await enter(page).click();
  await expect(page.locator('.feature-picture')).toBeVisible();
  await expect(page.locator('main a[href^="?watch="]')).toHaveCount(1);
  await expect(page.locator('article, #videos, .checklist, .filters')).toHaveCount(0);
  await expect(page.locator('.eyebrow')).toHaveText('Step 1 of 4');
  await expect(page.getByRole('list', { name: 'Steps in this topic' })).toContainText('Step 2, locked');
  await watch(page).click();
  await expect(page.locator('dialog .next-video')).toHaveText('Back to your path');
  await page.getByRole('button', { name: 'Back to your path' }).click();
  await expect(watch(page)).toHaveAttribute('href', '?watch=password-safety');
  await watch(page).click();
  await page.waitForFunction(() => Number.isFinite(document.querySelector('video')?.duration));
  await page.locator('video').evaluate(async (media: HTMLVideoElement) => {
    media.currentTime = media.duration - .3;
    await media.play();
  });
  const next = page.getByRole('link', { name: /Next on your path/ });
  await expect(next).toHaveAttribute('href', '?watch=mfa');
  await expect(page.locator('video')).toHaveJSProperty('ended', true);
  await next.click();
  await expect(page).toHaveURL('./?watch=mfa');
  await expect(page.locator('dialog .next-video')).toHaveText('Back to your path');
  await mark(page);
  await expect(next).toHaveAttribute('href', '?watch=browser-safety');
  await mark(page);
  await expect(next).toHaveCount(0);
  await close(page);
  await expect(watch(page)).toBeFocused();
  await page.reload();
  await expect(page.locator('.eyebrow')).toHaveText('Step 2 of 4');
  await expect(watch(page)).toHaveAttribute('href', '?watch=mfa');
  await page.getByText('Watch again (1)').click();
  await page.locator('.path-replay').click();
  await expect(next).toHaveAttribute('href', '?watch=mfa');
  await mark(page);
  await close(page);
  await expect(watch(page)).toHaveAttribute('href', '?watch=password-safety');
  await expect(page.getByText(/Watch again/)).toHaveCount(0);
  await leave(page).click();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=password-safety');
  await page.reload();
  await expect(page.locator('section.rack')).toHaveCount(4);
  await expect(page.locator('.rack-archive')).toHaveCount(0);
});

test('guided steps honour the checklist and watched videos without changing either', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => localStorage.setItem('cyber-basics.watched.browser-safety', 'true'));
  await page.reload();
  await page.locator('[aria-controls="shelf-checklist"]').click();
  await page.getByRole('checkbox', { name: /each password unique/ }).check();
  await enter(page).click();
  await expect(watch(page)).toHaveAttribute('href', '?watch=mfa');
  await expect(page.locator('.eyebrow')).toHaveText('Step 1 of 3');
  await watch(page).click();
  await mark(page);
  await close(page);
  await expect(watch(page)).toHaveAttribute('href', '?watch=password-vaults');
  await expect(page.locator('.path-progress')).toContainText('unlock the next topic');
  await watch(page).click();
  await mark(page);
  await close(page);
  await expect(page.locator('#path-title')).toHaveText('Spot a scam and get help');
  await expect(watch(page)).toHaveAttribute('href', '?watch=phishing');
  await leave(page).click();
  await expect(page.getByRole('checkbox', { name: /each password unique/ })).toBeChecked();
  await expect(page.locator('#videos .archive-count')).toHaveText('3 of ' + (lessons.length - 1));
  await page.locator('#videos .archive-head').click();
  await expect(page.locator('#videos-history .rack-tick[aria-pressed="true"]')).toHaveCount(3);
});

test('small screens keep help, replays and shared links available from the path', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto('./');
  await enter(page).click();
  await page.getByRole('button', { name: 'Get help' }).click();
  await expect(page.getByRole('dialog')).toContainText('Call your bank');
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  for (const id of ['resources', 'password-managers', 'mfa-apps']) {
    const panel = page.locator('#' + id);
    await panel.locator('summary').click();
    await expect(panel.locator('.guide-body')).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.goto('./?watch=real-vote');
  await expect(page.locator('video')).toHaveJSProperty('paused', true);
  await expect(page.locator('dialog .next-video')).toHaveAttribute('href', '?watch=password-safety');
  await mark(page);
  await close(page);
  await expect(page.getByText('Watch again (1)')).toBeVisible();
  await expect(watch(page)).toHaveAttribute('href', '?watch=password-safety');
  await page.goto('./#learn-more');
  await expect(page.locator('#learn-more-heading')).toBeInViewport();
  await page.goto('about:blank');
  await page.goto('./#mfa-apps');
  await expect(page.locator('#mfa-apps summary')).toBeInViewport();
  await page.goto('about:blank');
  await page.goto('./');
  await expect(leave(page)).toBeVisible();
  await watch(page).click();
  await expect(page.locator('dialog .next-video')).toBeInViewport({ ratio: 1 });
  expect(await page.locator('dialog').evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});

test('the last step signals completion and keeps the full library a click away', async ({ page }) => {
  await page.goto('./');
  const final = videos.at(-1)!;
  await page.evaluate((slugs) => {
    for (const slug of slugs) localStorage.setItem('cyber-basics.watched.' + slug, 'true');
  }, videos.slice(0, -1).map(({ slug }) => slug));
  await page.reload();
  await enter(page).click();
  await expect(watch(page)).toHaveAttribute('href', '?watch=' + final.slug);
  await expect(page.locator('.path-progress')).toContainText('complete your path');
  await watch(page).click();
  await mark(page);
  await close(page);
  await expect(page.getByRole('heading', { name: /You’ve watched all/ })).toBeVisible();
  await page.getByRole('link', { name: 'Browse videos' }).click();
  await expect(page.locator('#videos-heading')).toBeInViewport();
  await expect(page.locator('.rack-archive')).toHaveCount(4);
  for (const toggle of await page.locator('.archive-head').all()) await toggle.click();
  await expect(page.locator('[data-items="watched"] article')).toHaveCount(videos.length);
});

test('the viewing path works for this visit with browser storage blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
  });
  await page.goto('./');
  await enter(page).click();
  await watch(page).click();
  await mark(page);
  await close(page);
  await expect(watch(page)).toHaveAttribute('href', '?watch=mfa');
  await page.reload();
  await expect(enter(page)).toBeVisible();
});
