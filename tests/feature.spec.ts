import { expect, test, type Page } from '@playwright/test';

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
}

async function closePlayer(page: Page) {
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
}

test('finishing episode one from the library minimises the banner and keeps replay available', async ({ page }) => {
  await page.goto('./');
  const banner = page.locator('.feature');
  const picture = banner.locator('.feature-picture');
  await expect(picture).toBeVisible();
  const initialHeight = (await banner.boundingBox())!.height;
  const card = page.locator('article a[href="?watch=password-safety"]');
  await card.evaluate((link) => link.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const initialY = (await card.boundingBox())!.y;
  await card.click();
  await finishEpisode(page);
  await closePlayer(page);
  await expect(picture).toBeHidden();
  await expect(card).toBeFocused();
  await expect.poll(async () => Math.abs((await card.boundingBox())!.y - initialY)).toBeLessThan(2);
  expect((await banner.boundingBox())!.height).toBeLessThan(initialHeight);

  await page.reload();
  await expect(banner.getByRole('button', { name: 'Expand banner' })).toBeVisible();
  await expect(picture).toBeHidden();
  await banner.locator('.watch').click();
  await expect(page).toHaveURL('./?watch=password-safety');
  await expect(page.locator('video')).toHaveJSProperty('paused', false);
  await closePlayer(page);
  await banner.getByRole('button', { name: 'Expand banner' }).click();
  await expect(picture).toBeVisible();
  await banner.getByRole('button', { name: 'Minimise banner' }).click();
  await expect(picture).toBeHidden();
});

test('closing episode one early or finishing another episode leaves the full banner', async ({ page }) => {
  await page.goto('./');
  await page.locator('.feature .watch').click();
  await page.waitForFunction(() => document.querySelector('video')!.currentTime > 0);
  await closePlayer(page);
  await expect(page.locator('.feature-picture')).toBeVisible();
  await page.locator('article a[href="?watch=mfa"]').click();
  await finishEpisode(page);
  await closePlayer(page);
  await page.reload();
  await expect(page.locator('.feature-picture')).toBeVisible();
});

test('completing a shared password video still minimises the banner if storage is blocked', async ({ page }) => {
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
  await expect(page.locator('.feature-picture')).toBeHidden();
  await expect(page.locator('.feature .watch')).toBeVisible();
  await page.reload();
  await expect(page.locator('.feature-picture')).toBeVisible();
});
