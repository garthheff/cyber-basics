import { expect, test } from '@playwright/test';
import { videos } from '../src/videos';

const guides = [
  {
    slug: 'learn-more',
    label: 'Podcasts, videos and webinars',
    next: 'australian-creators',
    resources: [
      ['Darknet Diaries', 'https://darknetdiaries.com/subscribe/'],
      ['Scammer Payback', 'https://www.youtube.com/@ScammerPayback'],
      ['John Hammond', 'https://www.youtube.com/@_JohnHammond'],
      ['Be Connected', 'https://beconnected.esafety.gov.au/online-safety-presentations'],
    ],
  },
  {
    slug: 'australian-creators',
    label: 'Australian podcasts and videos',
    next: 'footy-tickets',
    resources: [
      ['Girls Talk Cyber', 'https://girlstalkcyber.com/'],
      ['Anatomy of a Scam', 'https://podcasts.apple.com/au/podcast/anatomy-of-a-scam/id1651970109'],
      ['Troy Hunt’s Weekly Update', 'https://www.youtube.com/channel/UCD6MWz4A61JaeGrvyoYl-rQ'],
    ],
  },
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
  for (const { slug, resources } of guides) {
    for (const [name] of resources) {
      await search.fill(name);
      await expect(page.locator('article a.tile')).toHaveAttribute('href', '?watch=' + slug);
      await expect(section.getByRole('heading', { name, exact: true })).toBeVisible();
      await expect(section.locator('.learning-links a')).toHaveCount(resources.length);
    }
  }
  await search.fill("Troy Hunt's Weekly Update");
  await expect(page.locator('article a.tile')).toHaveAttribute('href', '?watch=australian-creators');
  await search.press('Escape');
  await expect(page.getByRole('article')).toHaveCount(videos.length);
  await page.getByRole('button', { name: 'Learn more', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Safety checklist' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('article a.tile')).toHaveCount(guides.length);
});

test('the shared Learn more link reaches the video and official resources on phones and desktops', async ({ page }) => {
  const section = page.getByRole('region', { name: 'Learn more and get more involved' });
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('about:blank');
    await page.goto('./#learn-more');
    await page.evaluate(() => document.fonts.ready);
    await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
    for (const { slug, label, resources } of guides) {
      const row = section.locator('.learning-content').filter({ has: page.getByRole('list', { name: label }) });
      await expect(row.locator('article a.tile')).toHaveAttribute('href', '?watch=' + slug);
      await expect(row.getByRole('list').getByRole('link')).toHaveCount(resources.length);
      for (const [name, url] of resources) {
        const link = row.getByRole('link', { name: new RegExp('^' + name) });
        await expect(link).toHaveAttribute('href', url);
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      }
    }
    await section.getByRole('link', { name: 'Australian shows', exact: true }).click();
    await expect(page).toHaveURL('./#australian-creators');
    await expect(page.locator('#australian-creators article a.tile')).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

for (const { slug, label, next } of guides) {
  test(slug + ' pauses while viewers explore the matching resources in a new tab', async ({ page }) => {
    await page.goto('./#learn-more');
    const selector = '#learn-more article a[href="?watch=' + slug + '"]';
    await page.locator(selector).click();
    const dialog = page.getByRole('dialog');
    const video = dialog.locator('video');
    await expect(video).toHaveJSProperty('paused', false);
    await dialog.getByRole('button', { name: 'Show details' }).click();
    await expect(dialog.locator('.video-meta')).toHaveText(/^Learn more\s*·\s*\d+:\d{2}$/);
    const [tab] = await Promise.all([
      page.context().waitForEvent('page'),
      dialog.getByRole('link', { name: new RegExp(label) }).click(),
    ]);
    await expect(tab).toHaveURL('./#' + slug);
    await expect(tab.locator(selector)).toBeInViewport();
    await tab.close();
    await expect(video).toHaveJSProperty('paused', true);
    await expect(dialog.locator('.next-video')).toHaveAttribute('href', '?watch=' + next);
  });
}
