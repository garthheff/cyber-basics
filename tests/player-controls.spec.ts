import { expect, test, type Page } from '@playwright/test';
import { showPlaybackSettings } from './playback-menu';

const settings = (page: Page) => page.locator('.player-column');
const controls = (page: Page) => page.locator('.playback-controls');

async function expectShown(page: Page) {
  await expect(settings(page)).toHaveAttribute('data-settings', 'visible');
  await expect(controls(page)).toHaveCSS('opacity', '1');
  await expect(page.getByRole('button', { name: 'Aussie narration' })).toBeInViewport({ ratio: 1 });
}

async function expectHidden(page: Page) {
  await expect(settings(page)).toHaveAttribute('data-settings', 'hidden');
  await expect(controls(page)).toHaveCSS('opacity', '0');
  await expect(controls(page)).toHaveCSS('pointer-events', 'none');
  // A transparent settings row alone would leave a blank strip below the film.
  await expect.poll(() => settings(page).evaluate(column => {
    const picture = column.querySelector('video')!.getBoundingClientRect();
    return Math.abs(column.getBoundingClientRect().bottom - picture.bottom);
  })).toBeLessThan(2);
}

async function startVideo(page: Page, touch = false) {
  // Advance the interface timer independently of real video decoding and playback.
  await page.clock.install();
  await page.goto('./?watch=password-safety');
  await page.clock.fastForward(3000);
  if (touch) await expectShown(page);
  else await expectHidden(page);
  await page.getByRole('button', { name: 'Play video' }).click();
  await expect.poll(() => page.locator('video').evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0);
}

test('only the bottom edge reveals the desktop menu during playback and pause', async ({ page }) => {
  await startVideo(page);
  const video = page.locator('video');
  for (const y of [40, 250, 460]) {
    await video.hover({ position: { x: 80, y } });
    await expectHidden(page);
  }
  await showPlaybackSettings(page);
  await page.getByRole('button', { name: 'Captions' }).hover();
  await page.clock.fastForward(5000);
  await expectShown(page);
  await video.hover({ position: { x: 40, y: 40 } });
  await page.clock.fastForward(900);
  await expectHidden(page);
  await expect(video).toHaveJSProperty('paused', false);
  await video.evaluate((v: HTMLVideoElement) => v.pause());
  await expectHidden(page);
  await showPlaybackSettings(page);
  await expectShown(page);
  await page.mouse.move(1, 1);
  await page.clock.fastForward(900);
  await expectHidden(page);
});

test('keyboard use reveals the controls and focused settings stay available', async ({ page }) => {
  await startVideo(page);
  await page.clock.fastForward(2700);
  await expectHidden(page);
  await page.getByRole('button', { name: 'Show details' }).press('Tab');
  await expectShown(page);
  await page.getByRole('button', { name: 'Captions' }).press('Tab');
  await expect(page.getByRole('button', { name: 'Mark watched', exact: true })).toBeFocused();
  await page.clock.fastForward(5000);
  await expectShown(page);
  await page.getByRole('button', { name: 'Show details' }).focus();
  await page.clock.fastForward(2700);
  await expectHidden(page);
});

test.describe('touch controls', () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 812 } });

  test('a tap restores settings on a phone and finishing leaves them available', async ({ page }) => {
    await startVideo(page, true);
    const video = page.locator('video');
    await page.clock.fastForward(2700);
    await expectHidden(page);
    await video.tap({ position: { x: 70, y: 70 } });
    await expectShown(page);
    await video.evaluate(async (v: HTMLVideoElement) => {
      v.currentTime = v.duration - 2;
      await v.play();
    });
    await expect(video).toHaveJSProperty('seeking', false);
    await page.clock.fastForward(2700);
    await expectHidden(page);
    await expect(video).toHaveJSProperty('ended', true);
    await expectShown(page);
    await page.clock.fastForward(5000);
    await expectShown(page);
  });
});

test('Copy link and Share use the public episode URL without starting a real share', async ({ page }) => {
  const url = 'https://garthheff.github.io/cyber-basics/?watch=password-safety';
  const copies: string[] = [];
  const shares: ShareData[] = [];
  await page.exposeFunction('recordCopy', (text: string) => { copies.push(text); });
  await page.exposeFunction('recordShare', (data: ShareData) => { shares.push(data); });
  await page.addInitScript(() => {
    Object.defineProperties(navigator, {
      clipboard: { value: { writeText: Reflect.get(window, 'recordCopy') } },
      share: { value: Reflect.get(window, 'recordShare') },
    });
  });
  await page.goto('./?watch=password-safety');
  await page.getByRole('button', { name: 'Play video' }).click();
  const film = page.locator('video');
  await expect(film).toHaveJSProperty('paused', false);
  await showPlaybackSettings(page);
  await controls(page).getByRole('button', { name: 'Copy link' }).click();
  await expect(controls(page).getByRole('button', { name: 'Copied' })).toBeVisible();
  expect(copies).toEqual([url]);
  await expect(film).toHaveJSProperty('paused', false);
  await controls(page).getByRole('button', { name: 'Share', exact: true }).click();
  await expect.poll(() => shares).toEqual([{ title: await page.title(), url }]);
  await expect(film).toHaveJSProperty('paused', true);
  await expect(page.locator('.share-panel')).toHaveCount(0);
});

test('sharing still offers a selectable link and email when phone sharing and copying are unavailable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.addInitScript(() => {
    Object.defineProperties(navigator, {
      share: { value: undefined },
      clipboard: { value: { writeText: async () => { throw new DOMException('Copy blocked', 'NotAllowedError'); } } },
    });
  });
  const url = 'https://garthheff.github.io/cyber-basics/?watch=boat-invoice';
  await page.goto('./?watch=boat-invoice');
  await showPlaybackSettings(page);
  await controls(page).getByRole('button', { name: 'Share', exact: true }).click();
  const panel = page.getByRole('dialog', { name: 'Share this video' });
  const link = panel.getByRole('textbox', { name: 'Video link' });
  await expect(link).toHaveValue(url);
  await expect(panel.getByRole('link', { name: 'Email link' })).toHaveAttribute('href', /^mailto:\?.*&body=https%3A/);
  await panel.getByRole('button', { name: 'Copy link' }).click();
  await expect(panel.getByRole('status')).toContainText('highlighted link');
  await expect(link).toBeFocused();
  expect(await link.evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd])).toEqual([0, url.length]);
  expect(await panel.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(page.locator('.viewer')).toBeVisible();
});
