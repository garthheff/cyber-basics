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
  await expect(card.locator('.thumbnail .watched-tick')).toBeVisible();
  await expect(card).toHaveAccessibleName(/Watched$/);
  await expect.poll(async () => Math.abs((await card.boundingBox())!.y - initialY)).toBeLessThan(2);
  expect((await banner.boundingBox())!.height).toBeLessThan(initialHeight);

  await page.reload();
  await expect(banner.getByRole('button', { name: 'Expand banner' })).toBeVisible();
  await expect(picture).toBeHidden();
  await banner.locator('.watch').click();
  await expect(page).toHaveURL('./?watch=password-safety');
  await expect(page.locator('video')).toHaveJSProperty('paused', false);
  await closePlayer(page);
  await expect(card.locator('.watched-tick')).toHaveCount(1);
  await banner.getByRole('button', { name: 'Expand banner' }).click();
  await expect(picture).toBeVisible();
  await banner.getByRole('button', { name: 'Minimise banner' }).click();
  await expect(picture).toBeHidden();
});

test('only finished videos get a watched tick, independent of the banner and checklist', async ({ page }) => {
  await page.goto('./');
  const ticks = page.locator('article .watched-tick');
  const mfa = page.locator('article a[href="?watch=mfa"]');
  await page.locator('.feature .watch').click();
  await page.waitForFunction(() => document.querySelector('video')!.currentTime > 0);
  await closePlayer(page);
  await expect(page.locator('.feature-picture')).toBeVisible();
  await expect(ticks).toHaveCount(0);
  await mfa.click();
  await finishEpisode(page);
  await closePlayer(page);
  await page.reload();
  await expect(page.locator('.feature-picture')).toBeVisible();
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
  await expect(ticks).toHaveCount(2);
  await expect(mfa.locator('.watched-tick')).toBeVisible();
  await expect(page.locator('article a[href="?watch=password-safety"] .watched-tick')).toBeVisible();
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
  await expect(page.locator('article a[href="?watch=password-safety"] .watched-tick')).toBeVisible();
  await page.reload();
  await expect(page.locator('.feature-picture')).toBeVisible();
  await expect(page.locator('article .watched-tick')).toHaveCount(0);
});
