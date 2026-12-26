import { expect, test } from '@playwright/test';
import { getChapters, videos } from '../src/videos';

test('home shows only the nine videos and makes no media or off-site requests', async ({
  page,
  baseURL,
}) => {
  const unexpected: string[] = [];
  page.on('request', (req) => {
    if (!req.url().startsWith(baseURL!) || /\.(vtt|mp4|webm)\b/.test(req.url()))
      unexpected.push(req.url());
  });
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('hacked?');
  await expect(page.locator('article')).toHaveCount(9);
  await expect(page.locator('.feature-picture image')).toHaveAttribute('href', './art/margaret.svg');
  await expect(page.locator('video, form, iframe, input[type=password]')).toHaveCount(0);
  await expect(page.getByText(/start lesson|to be built|planned lessons/i)).toHaveCount(0);
  expect(unexpected).toEqual([]);
  await page.getByRole('button', { name: 'About' }).click();
  await expect(page.getByRole('dialog')).toContainText('Margaret');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Get help' }).click();
  await expect(page.getByRole('dialog')).toContainText('your bank');
  await expect(page.locator('dialog a')).toHaveCount(2);
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('dialog')).toHaveCount(0);
});

test('topic and search work together, including clearing a search with no results', async ({
  page,
}) => {
  await page.goto('./');
  for (const [name, n] of [
    ['Scams', 4],
    ['Privacy & security', 2],
    ['Passwords', 3],
  ] as const) {
    await page.getByRole('button', { name, exact: true }).click();
    await expect(page.getByRole('article')).toHaveCount(n);
  }
  await page.getByRole('button', { name: 'Search videos' }).click();
  const field = page.getByRole('searchbox');
  await expect(field).toBeFocused();
  await field.fill('  MFA ');
  await expect(page.locator('article')).toHaveCount(1);
  await expect(page.locator('article a')).toHaveAttribute('href', '?watch=mfa');
  await field.fill('scam');
  await page.getByRole('button', { name: 'Show all videos' }).click();
  await expect(page.getByRole('article')).toHaveCount(9);
  await field.fill('margaret');
  await expect(page.locator('article a')).toHaveAttribute('href', '?watch=help');
  await field.press('Escape');
  await expect(page.getByRole('article')).toHaveCount(9);
});

for (const episode of videos) {
  test(
    episode.slug + ' opens, plays, seeks and shows its transcript and captions',
    async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('./');
      const card = page.locator('article a[href="?watch=' + episode.slug + '"]');
      await card.click();
      const dialog = page.getByRole('dialog');
      await expect(dialog.getByRole('heading')).toHaveText(episode.title);
      const player = page.locator('video');
      await page.waitForFunction(() => {
        const el = document.querySelector('video')!;
        return (
          el.videoWidth > 0 && el.currentTime > 0.04 && !el.paused && el.textTracks[0]?.cues?.length
        );
      });
      await expect(dialog.locator('.failed')).toHaveCount(0);
      const { duration, total, src, mp4 } = await player.evaluate((v: HTMLVideoElement) => ({
        duration: v.duration,
        total: v.textTracks[0].cues!.length,
        src: v.currentSrc,
        mp4: v.canPlayType(v.querySelector('source')!.type),
      }));
      expect(Math.abs(duration - episode.duration)).toBeLessThan(0.05);
      expect(src.endsWith('/videos/' + episode.slug + (mp4 ? '.mp4' : '.webm'))).toBeTruthy();
      expect(total).toBeGreaterThan(10);
      await expect(dialog.locator('.cue')).toHaveCount(getChapters(episode).length);
      await dialog.getByRole('button', { name: 'Captions' }).click();
      await expect
        .poll(() => player.evaluate((v: HTMLVideoElement) => v.textTracks[0].mode))
        .toBe('showing');
      await dialog.getByRole('combobox').selectOption('0.75');
      await expect(player).toHaveJSProperty('playbackRate', 0.75);
      await dialog.getByRole('button', { name: 'Transcript' }).click();
      await expect(dialog.locator('.cue')).toHaveCount(total);
      await dialog.getByRole('button', { name: 'Chapters' }).click();
      await dialog.locator('.cue').last().click();
      const last = getChapters(episode).at(-1)!.start;
      await expect
        .poll(() => player.evaluate((v: HTMLVideoElement) => v.currentTime))
        .toBeGreaterThanOrEqual(last - 0.03);
      await expect(player).toHaveJSProperty('seeking', false);
      await dialog.getByRole('button', { name: 'Close video' }).click();
      await expect(page.locator('video,dialog')).toHaveCount(0);
      await expect(card).toBeFocused();
      expect(errors).toEqual([]);
    },
  );
}

test('a shared link starts paused and the bank-call transcript jumps to the correct part', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./?watch=help');
  const player = page.locator('video');
  await expect(page.getByRole('button', { name: 'Play video', exact: true })).toBeVisible();
  await expect(player).toHaveJSProperty('paused', true);
  await page.getByRole('button', { name: 'Copy link' }).click();
  await expect(page.getByText('Copied', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toEqual(page.url());
  await page.getByRole('button', { name: 'Transcript' }).click();
  await page.locator('.cue').filter({ hasText: 'explain what happened' }).click();
  await expect
    .poll(() => player.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(127.5);
  await expect(player).toHaveJSProperty('paused', false);
  await page.keyboard.press('Escape');
  await expect(page.locator('video,dialog')).toHaveCount(0);
  expect(new URL(page.url()).search).toBe('');
});

test('legacy bookmarks open a relevant video without playing sound', async ({ page }) => {
  for (const [old, slug] of Object.entries({
    password: 'password-safety',
    email: 'phishing',
    phishing: 'phishing',
    browser: 'browser-safety',
  })) {
    await page.goto('./?' + old);
    await expect(page.locator('video source').first()).toHaveAttribute(
      'src',
      './videos/' + slug + '.mp4',
    );
    await expect(page.locator('video')).toHaveJSProperty('paused', true);
  }
  await page.goto('./?watch=unknown');
  await expect(page.locator('video')).toHaveCount(0);
  await expect(page.locator('article')).toHaveCount(9);
});

test('Back closes the player, Forward returns paused and preserves filters', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Scams' }).click();
  await page.locator('article a').first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('article')).toHaveCount(4);
  await page.goForward();
  await expect(page.locator('video')).toHaveJSProperty('paused', true);
});

test('small screens, rotated phones and tablets fit the library and chapter navigation', async ({
  page,
}) => {
  for (const [width, height] of [
    [320, 600],
    [390, 844],
    [768, 1024],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    await expect(page.locator('article')).toHaveCount(9);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.locator('.feature .watch').click();
    await expect(page.locator('.viewer')).toBeVisible();
    const bounds = await page.locator('video').boundingBox();
    expect(bounds!.height).toBeLessThanOrEqual(height);
    expect(
      await page.locator('dialog').evaluate((el) => el.scrollWidth - el.clientWidth),
    ).toBeLessThanOrEqual(1);
    await page.locator('.cue').last().click();
    await expect(page.locator('video')).toBeInViewport({ ratio: 0.94 });
    await page.getByRole('button', { name: 'Close video' }).click();
    await expect(page.locator('video')).toHaveCount(0);
  }
});
