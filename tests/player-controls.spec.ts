import { expect, test, type Page } from '@playwright/test';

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

async function startVideo(page: Page) {
  // Advance the interface timer independently of real video decoding and playback.
  await page.clock.install();
  await page.goto('./?watch=password-safety');
  await page.clock.fastForward(3000);
  await expectShown(page);
  await page.getByRole('button', { name: 'Play video' }).click();
  await expect.poll(() => page.locator('video').evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0);
}

test('the video fills the idle settings row until pointer activity or pause', async ({ page }) => {
  await startVideo(page);
  const video = page.locator('video');
  await video.hover({ position: { x: 40, y: 40 } });
  await page.clock.fastForward(1800);
  await expectShown(page);
  await page.clock.fastForward(900);
  await expectHidden(page);
  await expect(video).toHaveJSProperty('paused', false);

  await video.hover({ position: { x: 80, y: 80 } });
  await expectShown(page);
  await page.getByRole('button', { name: 'Captions' }).hover();
  await page.clock.fastForward(5000);
  await expectShown(page);
  await video.hover({ position: { x: 40, y: 40 } });
  await page.clock.fastForward(2700);
  await expectHidden(page);
  await video.evaluate((v: HTMLVideoElement) => v.pause());
  await expectShown(page);
  await page.clock.fastForward(5000);
  await expectShown(page);
});

test('keyboard use reveals the controls and focused settings stay available', async ({ page }) => {
  await startVideo(page);
  await page.clock.fastForward(2700);
  await expectHidden(page);
  await page.getByRole('button', { name: 'Show details' }).press('Tab');
  await expectShown(page);
  await page.getByRole('button', { name: 'Captions' }).press('Tab');
  await expect(page.getByRole('button', { name: 'Mark watched' })).toBeFocused();
  await page.clock.fastForward(5000);
  await expectShown(page);
  await page.getByRole('button', { name: 'Show details' }).focus();
  await page.clock.fastForward(2700);
  await expectHidden(page);
});

test.describe('touch controls', () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 812 } });

  test('a tap restores settings on a phone and finishing leaves them available', async ({ page }) => {
    await startVideo(page);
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
