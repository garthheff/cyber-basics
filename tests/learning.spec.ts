import { expect, test } from '@playwright/test';
import { videos } from '../src/videos';

const resources = [
  ['Darknet Diaries', 'https://darknetdiaries.com/subscribe/'],
  ['Scammer Payback', 'https://www.youtube.com/@ScammerPayback'],
  ['John Hammond', 'https://www.youtube.com/@_JohnHammond'],
  ['Be Connected', 'https://beconnected.esafety.gov.au/online-safety-presentations'],
];

test('Learn more restores the section after filtering and each creator is searchable', async ({ page }) => {
  await page.goto('./');
  const section = page.getByRole('region', { name: 'Learn more and get more involved' });
  await page.getByRole('button', { name: 'Passwords', exact: true }).click();
  await expect(section).toHaveCount(0);
  await page.getByRole('navigation').getByRole('link', { name: 'Learn more' }).click();
  await expect(page).toHaveURL('./#learn-more');
  await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(page.getByRole('article')).toHaveCount(videos.length);
  await page.getByRole('button', { name: 'Search videos' }).click();
  const search = page.getByRole('searchbox');
  for (const [name] of resources) {
    await search.fill(name);
    await expect(page.locator('article a.tile')).toHaveAttribute('href', '?watch=learn-more');
    await expect(section.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await search.press('Escape');
  await expect(page.getByRole('article')).toHaveCount(videos.length);
  await page.getByRole('button', { name: 'Learn more', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Safety checklist' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('article a.tile')).toHaveAttribute('href', '?watch=learn-more');
});

test('the shared Learn more link reaches the video and official resources on phones and desktops', async ({ page }) => {
  const section = page.getByRole('region', { name: 'Learn more and get more involved' });
  const list = section.getByRole('list', { name: 'Podcasts, videos and webinars' });
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('about:blank');
    await page.goto('./#learn-more');
    await page.evaluate(() => document.fonts.ready);
    await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
    await expect(section.locator('article a.tile')).toHaveAttribute('href', '?watch=learn-more');
    await expect(list.getByRole('link')).toHaveCount(resources.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  for (const [name, url] of resources) {
    const link = list.getByRole('link', { name });
    await expect(link).toHaveAttribute('href', url);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

test('the creator video pauses while viewers explore Learn more in a new tab', async ({ page }) => {
  await page.goto('./#learn-more');
  await page.locator('#learn-more article a.tile').click();
  const dialog = page.getByRole('dialog');
  const video = dialog.locator('video');
  await expect(video).toHaveJSProperty('paused', false);
  await dialog.getByRole('button', { name: 'Show details' }).click();
  await expect(dialog.locator('.video-meta')).toHaveText(/^Learn more\s*·\s*\d+:\d{2}$/);
  const [tab] = await Promise.all([
    page.context().waitForEvent('page'),
    dialog.getByRole('link', { name: /Podcasts, videos and webinars/ }).click(),
  ]);
  await expect(tab).toHaveURL('./#learn-more');
  await expect(tab.locator('#learn-more-title')).toBeInViewport();
  await tab.close();
  await expect(video).toHaveJSProperty('paused', true);
  await expect(dialog.locator('.next-video')).toHaveAttribute('href', '?watch=scams-australia');
});
