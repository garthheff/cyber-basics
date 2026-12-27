import { expect, type Page } from '@playwright/test';

// The extra settings are revealed at the native controls along the bottom edge.
export async function showPlaybackSettings(page: Page) {
  const video = page.locator('.viewer video');
  await expect(video).toBeVisible();
  const box = await video.boundingBox();
  if (!box) throw new Error('Missing video bounds');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height - 30);
  await expect(page.locator('.player-column')).toHaveAttribute('data-settings', 'visible');
  await expect(page.locator('.playback-controls')).toHaveCSS('opacity', '1');
}
