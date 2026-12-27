import { expect, test } from '@playwright/test';
import { lessons, stories } from '../src/videos';
import { showPlaybackSettings } from './playback-menu';

const reports = [
  ['boat-invoice', 'ABC South East SA', 'www.abc.net.au', '102454318'],
  ['footy-tickets', 'ABC News', 'www.abc.net.au', '102932774'],
  ['sim-swap', 'ABC North Queensland', 'www.abc.net.au', '103676088'],
  ['mattress-sale', 'Scamwatch', 'www.scamwatch.gov.au', 'scam-stories'],
  ['louise-facebook', 'ABC News', 'www.abc.net.au', '104626278'],
  ['adelaide-atm', 'South Australia Police', 'www.police.sa.gov.au', 'police-officer-dave-saves-the-day-through-scam-intervention'],
  ['maggie-romance', 'ABC News', 'www.abc.net.au', '104279902'],
  ['real-booking', 'ABC News', 'www.abc.net.au', '107428556'],
  ['real-broome', 'ABC News', 'www.abc.net.au', '8722618'],
  ['real-footscray', 'ABC Investigations', 'www.abc.net.au', '101781656'],
  ['real-concert', 'Scamwatch', 'www.scamwatch.gov.au', 'scam-stories'],
  ['real-caravan', 'WA ScamNet', 'www.scamnet.wa.gov.au', '2025-WA-Scamnet-Year-in-Review.pdf#page=10'],
  ['real-payday', 'Scamwatch', 'www.scamwatch.gov.au', 'scam-stories'],
  ['real-vote', 'ABC Central Victoria', 'www.abc.net.au', '102630236'],
  ['real-rental', 'WA ScamNet', 'www.scamnet.wa.gov.au', '2023%2BWA%2BScamNet%2BYear%2Bin%2BReview_WEB.pdf#page=11'],
  ['real-recovery', 'WA ScamNet', 'www.scamnet.wa.gov.au', '2025-WA-Scamnet-Year-in-Review.pdf#page=9'],
  ['real-julian', 'Scamwatch', 'www.scamwatch.gov.au', 'scam-stories'],
  ['real-rewards', 'ABC News', 'www.abc.net.au', '107473208'],
  ['real-sylvie', 'Scamwatch', 'www.scamwatch.gov.au', 'scam-stories'],
  ['real-tipsy', 'ABC News', 'www.abc.net.au', '12239660'],
  ['real-flood', 'WA Consumer Protection', 'www.wa.gov.au', 'scammers-pose-real-charity-raising-funds-flood-victims'],
  ['real-family', 'ABC News', 'www.abc.net.au', '104412986'],
  ['real-appeal', 'ABC News', 'www.abc.net.au', '12523136'],
  ['real-canberra', 'ABC News', 'www.abc.net.au', '105436962'],
];

test('every Real Story credits the same original report on its card and in its player', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('./#real-stories');
  const section = page.getByRole('region', { name: 'Real Stories' });
  await expect(section.getByRole('heading', { name: 'Real Stories' })).toBeInViewport();
  await section.getByRole('button', { name: 'See all' }).click();
  await expect(section.getByRole('article')).toHaveCount(reports.length);
  for (const [index, [slug, publisher, host, end]] of reports.entries()) {
    const card = section.getByRole('article').nth(index);
    const watch = card.locator('a.rack-link');
    await expect(watch).toHaveAttribute('href', '?watch=' + slug);
    const credit = card.getByRole('link', { name: /^Source/ });
    await expect(credit).toContainText(publisher);
    const url = new URL((await credit.getAttribute('href'))!);
    expect(url.protocol).toBe('https:');
    expect(url.hostname).toBe(host);
    expect(url.pathname.split('/').at(-1) + url.hash).toBe(end);
    await watch.click();
    const player = page.getByRole('dialog');
    await player.getByRole('button', { name: 'Show details' }).click();
    await expect(player).toContainText('Real Story ' + (index + 1) + ' of ' + reports.length);
    const source = player.getByRole('link', { name: /^Source/ });
    await expect(source).toHaveAttribute('href', url.href);
    for (const link of [credit, source]) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /\bnoreferrer\b/);
    }
    const next = player.locator('.next-video');
    await expect(next).toHaveAttribute('href', '?watch=' + (reports[index + 1]?.[0] ?? 'scam-help'));
    await player.getByRole('button', { name: 'Close video' }).click();
    await expect(watch).toBeFocused();
  }
});

test('story links work when paging through the shelf or showing all stories on a small phone', async ({ page }) => {
  await page.goto('./');
  const section = page.getByRole('region', { name: 'Real Stories' });
  await page.getByRole('navigation').getByRole('link', { name: 'Real Stories' }).click();
  await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
  await section.getByRole('button', { name: 'Next real stories' }).click();
  const watch = section.locator('a[href="?watch=adelaide-atm"]');
  await expect(watch).toBeVisible();
  await page.setViewportSize({ width: 320, height: 600 });
  await page.reload();
  await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(watch).toHaveCount(0);
  await section.getByRole('button', { name: 'See all' }).click();
  await expect(section.getByRole('article')).toHaveCount(stories.length);
  await expect(page.getByRole('button', { name: 'Safety checklist' })).toHaveAttribute('aria-expanded', 'false');
  await expect(section.getByRole('link', { name: /South Australia Police/ })).toHaveCount(1);
  await watch.click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Show details' }).click();
  const source = dialog.getByRole('link', { name: /^Source/ });
  await expect(source).toContainText('South Australia Police');
  await expect(dialog.locator('video')).toHaveJSProperty('paused', false);
  // Exercise the link without sending a request to the publisher in CI.
  await source.evaluate((a) => a.addEventListener('click', (event) => event.preventDefault(), { once: true }));
  await source.click();
  await expect(dialog.locator('video')).toHaveJSProperty('paused', true);
  expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('returning viewers move from lessons into Real Stories in order', async ({ page }) => {
  await page.goto('./');
  await page.evaluate((slugs) => {
    for (const slug of slugs) localStorage.setItem('cyber-basics.watched.' + slug, 'true');
  }, lessons.map((lesson) => lesson.slug));
  await page.reload();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=boat-invoice');
  await page.getByRole('button', { name: 'Safety checklist' }).click();
  await page.getByRole('checkbox', { name: /check a payment request/i }).check();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=footy-tickets');
  await page.locator('.spotlight').click();
  await showPlaybackSettings(page);
  await page.getByRole('dialog').getByRole('button', { name: 'Mark watched' }).click();
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=sim-swap');
  await page.getByRole('button', { name: /Watched lessons/ }).click();
  await page.getByRole('button', { name: /Watched stories/ }).click();
  await expect(page.locator('[data-items="watched"] .rack-tick[aria-pressed="true"]')).toHaveCount(lessons.length + 1);
  await expect(page.locator('#real-stories-history .rack-link')).toHaveAttribute('href', '?watch=footy-tickets');
});
