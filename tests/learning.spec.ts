import { expect, test } from '@playwright/test';

const guides = [
  {
    slug: 'learn-more',
    sectionId: 'creator-links',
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
    sectionId: 'australian-creators',
    label: 'Australian podcasts and videos',
    next: 'footy-tickets',
    resources: [
      ['Girls Talk Cyber', 'https://girlstalkcyber.com/'],
      ['Anatomy of a Scam', 'https://podcasts.apple.com/au/podcast/anatomy-of-a-scam/id1651970109'],
      ['Troy Hunt’s Weekly Update', 'https://www.youtube.com/channel/UCD6MWz4A61JaeGrvyoYl-rQ'],
    ],
  },
];

test('Learn more restores both videos after a checklist filter hides their shelf', async ({ page }) => {
  await page.goto('./');
  const section = page.getByRole('region', { name: 'Learn more' });
  await page.getByRole('button', { name: 'Safety checklist' }).click();
  const learning = page.getByRole('checkbox', { name: /more videos, podcasts or free online safety talks/ });
  await learning.check();
  await expect(section).toHaveCount(0);
  await page.getByRole('navigation').getByRole('link', { name: 'Learn more' }).click();
  await expect(page).toHaveURL('./#learn-more');
  await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(learning).not.toBeChecked();
  await expect(section.getByRole('article')).toHaveCount(guides.length);
  for (const { slug } of guides) {
    await expect(section.locator('article a[href="?watch=' + slug + '"]')).toBeVisible();
  }
});

test('the shared Learn more link reaches the videos and official resources on phones and desktops', async ({ page }) => {
  const section = page.getByRole('region', { name: 'Learn more' });
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('about:blank');
    await page.goto('./#learn-more');
    await page.evaluate(() => document.fonts.ready);
    await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
    const panel = page.locator('details').filter({ has: page.locator('.guide-columns') });
    await expect(panel).toHaveJSProperty('open', false);
    await panel.getByText('Podcasts, talks and more videos').click();
    for (const { slug, sectionId, label, resources } of guides) {
      await expect(section.locator('article a[href="?watch=' + slug + '"]')).toBeVisible();
      const row = panel.locator('#' + sectionId);
      await expect(row.getByRole('heading', { name: label })).toBeVisible();
      await expect(row.getByRole('link')).toHaveCount(resources.length);
      for (const [name, url] of resources) {
        const link = row.getByRole('link', { name: new RegExp('^' + name) });
        await expect(link).toHaveAttribute('href', url);
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', /\bnoreferrer\b/);
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

for (const { slug, sectionId, label, next } of guides) {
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
    await expect(tab).toHaveURL('./#' + sectionId);
    await expect(tab.locator('#' + sectionId).getByRole('heading', { name: label })).toBeInViewport();
    await expect(tab.locator('#guides details[open]')).toHaveCount(1);
    await tab.close();
    await expect(video).toHaveJSProperty('paused', true);
    await expect(dialog.locator('.next-video')).toHaveAttribute('href', '?watch=' + next);
  });
}
