import { expect, test, type Page } from '@playwright/test';
import { showPlaybackSettings } from './playback-menu';

const narration = (page: Page) =>
  page.getByRole('dialog').getByRole('button', { name: 'Aussie narration', exact: true });

async function expectNarration(page: Page, enabled: boolean) {
  await showPlaybackSettings(page);
  await expect(narration(page)).toHaveAttribute('aria-pressed', String(enabled));
  await expect(narration(page)).toHaveAttribute('aria-busy', 'false');
  await expect.poll(() => page.locator('video').evaluate(
    (el: HTMLVideoElement) => el.currentSrc.startsWith('blob:'),
  )).toBe(enabled);
  await expect.poll(() => page.locator('video').evaluate((el: HTMLVideoElement) => el.readyState)).toBeGreaterThan(0);
  await expect(page.locator('video')).toHaveJSProperty('seeking', false);
  await expect(page.locator('.viewer .failed')).toHaveCount(0);
}

test('a voice change keeps the same moment, play state, speed and captions', async ({ page }) => {
  await page.goto('./?watch=password-safety');
  const video = page.locator('video');
  const time = () => video.evaluate((el: HTMLVideoElement) => el.currentTime);
  await expectNarration(page, false);
  await page.getByRole('button', { name: 'Play video' }).click();
  await expect.poll(time).toBeGreaterThan(0);
  await video.evaluate((el: HTMLVideoElement) => {
    el.pause();
    el.currentTime = 36.25;
  });
  await expect(video).toHaveJSProperty('seeking', false);
  await showPlaybackSettings(page);
  await page.getByRole('combobox', { name: 'Playback speed' }).selectOption('1.25');
  await page.getByRole('button', { name: 'Captions' }).click();
  await narration(page).press('Space');
  await expectNarration(page, true);
  await expect(video).toHaveJSProperty('paused', true);
  await expect.poll(time).toBeCloseTo(36.25, 1);
  await expect(video).toHaveJSProperty('playbackRate', 1.25);
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.textTracks[0]?.mode)).toBe('showing');

  await video.evaluate((el: HTMLVideoElement) => el.play());
  await expect.poll(time).toBeGreaterThan(36.4);
  const beforeSwitch = await time();
  await showPlaybackSettings(page);
  await narration(page).click();
  await expectNarration(page, false);
  await expect(video).toHaveJSProperty('paused', false);
  await expect.poll(time).toBeGreaterThan(beforeSwitch + 0.1);
  await expect(video).toHaveJSProperty('playbackRate', 1.25);
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.textTracks[0]?.mode)).toBe('showing');
  await expect(page.getByRole('button', { name: 'Mark watched', exact: true })).toHaveAttribute('aria-pressed', 'false');
});

test('the selected take supplies its own captions, timing and transcript', async ({ page }) => {
  await page.goto('./?watch=boat-invoice');
  await expectNarration(page, false);
  await page.getByRole('button', { name: 'Show details' }).click();
  await page.getByRole('button', { name: 'Transcript' }).click();
  const transcript = page.getByRole('region', { name: 'Transcript' });
  await expect(transcript).toContainText('worth over $100,000.');
  await showPlaybackSettings(page);
  await narration(page).click();
  await expectNarration(page, true);
  await expect(transcript).toContainText('that cost over $100,000.');
  await transcript.getByText('that cost over $100,000.').click();
  const video = page.locator('video');
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(10.72);
  await showPlaybackSettings(page);
  await narration(page).click();
  await expectNarration(page, false);
  await expect(transcript).toContainText('worth over $100,000.');
  await expect(video).toHaveJSProperty('paused', false);
});

test('a missing soundtrack keeps the original available and permits another choice', async ({ page }) => {
  const pattern = '**/aussie/*bin';
  await page.route(pattern, route => route.fulfill({ status: 404 }));
  await page.goto('./?watch=boat-invoice');
  await expectNarration(page, false);
  await showPlaybackSettings(page);
  await narration(page).click();
  await expect(narration(page)).toContainText('Aussie unavailable');
  await expectNarration(page, false);
  await expect(page.locator('video')).toHaveJSProperty('paused', true);
  await expect(page.locator('track')).toHaveAttribute('src', './videos/boat-invoice.vtt');
  await page.unroute(pattern);
  await showPlaybackSettings(page);
  await narration(page).click();
  await expectNarration(page, true);
});

test('Aussie narration follows recommendations and visits, then resets with saved progress', async ({ page }) => {
  await page.goto('./?watch=password-safety');
  const video = page.locator('video');
  await expectNarration(page, false);
  await showPlaybackSettings(page);
  await narration(page).click();
  await expectNarration(page, true);
  await expect(video).toHaveJSProperty('paused', true);
  await page.getByRole('link', { name: /^Recommended viewing/ }).click();
  await expect(page).toHaveURL('./?watch=mfa');
  await expectNarration(page, true);
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0);
  await page.reload();
  await expectNarration(page, true);
  await expect(video).toHaveJSProperty('paused', true);
  await page.getByRole('button', { name: 'Close video' }).click();
  await page.getByRole('button', { name: 'Clear my saved progress' }).click();
  await page.getByRole('button', { name: 'Clear progress', exact: true }).click();
  await page.locator('.spotlight').click();
  await expectNarration(page, false);
  await page.reload();
  await expectNarration(page, false);
});

test('the voice control fits a small phone and works for this visit with storage blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage blocked', 'SecurityError'); },
    });
  });
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto('./?watch=boat-invoice');
  await expectNarration(page, false);
  await expect(narration(page)).toBeInViewport({ ratio: 1 });
  await showPlaybackSettings(page);
  await narration(page).click();
  await expectNarration(page, true);
  const dialog = page.getByRole('dialog');
  expect(await dialog.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await page.getByRole('button', { name: 'Close video' }).click();
  await page.locator('article a[href="?watch=australian-creators"]').click();
  await expectNarration(page, true);
  await expect(narration(page)).toBeInViewport({ ratio: 1 });
  await page.reload();
  await expectNarration(page, false);
});

test('teaching downloads prepare the selected voice and matching captions only on request', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', request => {
    if (/\.(mp4|webm|bin|vtt)$/.test(request.url())) requests.push(request.url());
  });
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto('./?info#terms');
  await page.getByText('Download a video for teaching').click();
  await page.getByLabel('Choose a video').selectOption('boat-invoice');
  await page.getByLabel('Use Aussie narration for this download').check();
  expect(requests).toEqual([]);
  const captions = page.getByRole('link', { name: 'English captions (VTT)' });
  await expect(captions).toHaveAttribute('href', './aussie/boat-invoice.vtt');
  await expect(captions).toHaveAttribute('download', 'Cyber-Basics-boat-invoice-aussie.vtt');
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Aussie video (MP4)' }).click(),
  ]);
  expect(file.suggestedFilename()).toBe('Cyber-Basics-boat-invoice-aussie.mp4');
  expect(await file.failure()).toBeNull();
  expect(requests.some(url => url.endsWith('/aussie/boat-invoice.mp4.bin'))).toBeTruthy();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('cancelling while the new audio loads never restarts an old episode', async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/aussie/*.bin', async route => {
    await pending;
    await route.continue();
  });
  await page.goto('./?watch=password-safety');
  await expectNarration(page, false);
  await page.locator('video').evaluate((v: HTMLVideoElement) => { v.currentTime = 42; });
  await expect(page.locator('video')).toHaveJSProperty('seeking', false);
  await showPlaybackSettings(page);
  await narration(page).click();
  await expect(narration(page)).toHaveAttribute('aria-busy', 'true');
  await showPlaybackSettings(page);
  await narration(page).click();
  release();
  await expectNarration(page, false);
  await expect(page.locator('video')).toHaveJSProperty('paused', true);
  await expect.poll(() => page.locator('video').evaluate((v: HTMLVideoElement) => v.currentTime)).toBeCloseTo(42, 1);
});

const builtInEpisodes = [
  'app-permissions', 'safe-apps', 'device-safety',
  'youth-robux', 'youth-gaming', 'youth-group-chat',
];

test('built-in Australian voices play directly and keep the saved voice choice for other videos', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.goto('./?watch=boat-invoice');
  await expectNarration(page, false);
  await narration(page).click();
  await expectNarration(page, true);

  const alternateRequests: string[] = [];
  page.on('request', request => {
    if (request.url().includes('/aussie/')) alternateRequests.push(request.url());
  });
  for (const slug of builtInEpisodes) {
    await page.goto('./?watch=' + slug);
    await showPlaybackSettings(page);
    await expect(narration(page)).toHaveCount(0);
    await expect(page.getByText('Aussie narration only')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.playback-controls .share-episode')).toBeInViewport({ ratio: 1 });
    const film = page.locator('video');
    await expect.poll(() => film.evaluate((v: HTMLVideoElement) => v.currentSrc)).toContain('/videos/' + slug + '.');
    await expect(film).toHaveJSProperty('paused', true);
    await expect(page.locator('track')).toHaveAttribute('src', './videos/' + slug + '.vtt');
  }
  expect(alternateRequests).toEqual([]);
  await page.goto('./?watch=boat-invoice');
  await expectNarration(page, true);
});

test('teaching downloads use the built-in Australian track for mobile safety and youth videos', async ({ page }) => {
  await page.goto('./?info#terms');
  await page.getByText('Download a video for teaching').click();
  const picker = page.getByLabel('Choose a video');
  const checkbox = page.getByLabel('Use Aussie narration for this download');
  await picker.selectOption('boat-invoice');
  await checkbox.check();
  for (const slug of builtInEpisodes) {
    await picker.selectOption(slug);
    await expect(checkbox).toHaveCount(0);
    await expect(page.getByText('This video is available with Australian narration only.')).toBeVisible();
    for (const ext of ['mp4', 'vtt']) {
      await expect(page.locator('[download$=".' + ext + '"]')).toHaveAttribute('href', './videos/' + slug + '.' + ext);
    }
  }
  await picker.selectOption('boat-invoice');
  await expect(checkbox).not.toBeChecked();
});
