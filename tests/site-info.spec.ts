import { expect, test, type Page } from '@playwright/test';
import { videos } from '../src/videos';
import { showPlaybackSettings } from './playback-menu';

const reset = (page: Page) => page.getByRole('button', { name: 'Clear my saved progress', exact: true });
const guided = (page: Page) => page.getByRole('button', { name: 'One at a time', exact: true });
const stored = (page: Page) => page.evaluate(() => ({ ...localStorage }));
const success = 'Your Cyber Basics progress and settings have been cleared in this browser.';
const links = [['About us', 'about'], ['Privacy', 'privacy'], ['Terms of use', 'terms']] as const;

async function confirmReset(page: Page) {
  await reset(page).click();
  const confirmation = page.getByRole('dialog');
  await confirmation.getByRole('button', { name: 'Clear progress', exact: true }).click();
  await expect(confirmation).toBeHidden();
}

test('the footer links to shareable information sections in both library views', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('./');
  const footer = page.getByRole('contentinfo');
  for (const [name, id] of links) {
    await expect(footer.getByRole('link', { name, exact: true })).toHaveAttribute('href', '?info#' + id);
  }
  await guided(page).click();
  for (const [name, id] of links) {
    await footer.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL('./?info#' + id);
    await expect(page.locator('#' + id)).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.goBack();
    await expect(page.getByRole('button', { name: 'Show full library' })).toBeVisible();
  }
});

test('a direct terms link describes educational use and privacy without loading media', async ({ page }) => {
  const media: string[] = [];
  page.on('request', request => {
    if (/\.(mp4|webm|vtt)\b/.test(request.url())) media.push(request.url());
  });
  await page.goto('./?info#terms');
  const terms = page.locator('#terms');
  await expect(terms).toBeInViewport();
  await expect(terms).toContainText(/free/i);
  await expect(terms).toContainText(/educational/i);
  await expect(terms).toContainText(/commercial/i);
  await expect(page.locator('#privacy')).toContainText(/GitHub Pages/);
  await expect(page.locator('#privacy')).toContainText(/IP address/i);
  await expect(page.locator('#about')).toContainText(/AI[- ]generated|artificial intelligence/i);
  await expect(page.locator('audio, video, iframe')).toHaveCount(0);
  expect(media).toEqual([]);
});

test('educational downloads pair the selected public episode with its English captions', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('./?info#terms');
  await page.getByText('Download a video for teaching').click();
  const picker = page.getByLabel('Choose a video');
  await expect(picker.locator('option')).toHaveCount(videos.length + 1);
  await expect(page.locator('[download]')).toHaveCount(0);
  for (const slug of ['real-vote', 'australian-creators']) {
    await picker.selectOption(slug);
    for (const ext of ['mp4', 'vtt']) {
      const file = page.locator('[download$=".' + ext + '"]');
      await expect(file).toHaveAttribute('href', './videos/' + slug + '.' + ext);
      const [download] = await Promise.all([page.waitForEvent('download'), file.click()]);
      expect(download.suggestedFilename()).toBe('Cyber-Basics-' + slug + '.' + ext);
      expect(await download.failure()).toBeNull();
    }
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('cancel keeps progress, then confirmation clears only Cyber Basics progress and settings', async ({ page }) => {
  await page.goto('./');
  const unrelated = { 'other-site.progress': '42', 'cyber-basics.review.v1.notes': 'keep' };
  const initial = {
    ...unrelated,
    'cyber-basics.watched.password-safety': 'true',
    'cyber-basics.watched.retired-video': 'true',
    'cyber-basics.compact-banner.password-safety': 'true',
    'cyber-basics.compact-banner.mfa': 'true',
    'cyber-basics.playback': JSON.stringify({ speed: 1.5, captions: true }),
  };
  await page.evaluate(data => {
    for (const [key, value] of Object.entries(data)) localStorage.setItem(key, value);
  }, initial);
  await page.reload();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=mfa');
  await reset(page).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel' }).click();
  expect(await stored(page)).toEqual(initial);
  await page.getByRole('button', { name: /Watched lessons/ }).click();
  await expect(page.locator('#videos-history .rack-link')).toHaveAttribute('href', '?watch=password-safety');

  const checklist = page.getByRole('button', { name: 'Safety checklist', exact: true });
  await checklist.click();
  const passwords = page.getByRole('checkbox', { name: /each password unique/ });
  await passwords.check();
  await expect(passwords).toBeChecked();
  await confirmReset(page);
  await expect(page.getByText(success)).toBeVisible();
  await expect(checklist).toHaveAttribute('aria-expanded', 'false');
  await checklist.click();
  await expect(passwords).not.toBeChecked();
  await page.locator('#videos .rack-toggle').click();
  await page.locator('#real-stories .rack-toggle').click();
  await expect(page.locator('.rack-card')).toHaveCount(videos.length);
  await expect(page.locator('.rack-archive')).toHaveCount(0);
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=password-safety');
  await page.locator('.spotlight').click();
  await showPlaybackSettings(page);
  await expect(page.getByRole('combobox', { name: 'Playback speed' })).toHaveValue('1');
  await expect(page.getByRole('button', { name: 'Captions' })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.reload();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=password-safety');
  expect(await stored(page)).toEqual(unrelated);
});

test('guided viewers can reset from the footer or a separate Privacy tab', async ({ page, context }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  await guided(page).click();
  await confirmReset(page);
  await expect(guided(page)).toBeVisible();
  await guided(page).click();
  await page.locator('.feature .watch').click();
  await showPlaybackSettings(page);
  await page.getByRole('dialog').getByRole('button', { name: 'Mark watched' }).click();
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(page.locator('.feature .watch')).toHaveAttribute('href', '?watch=mfa');
  const privacy = await context.newPage();
  await privacy.goto('./?info#privacy');
  await privacy.locator('#privacy').getByRole('button', { name: 'Clear my saved progress' }).click();
  await privacy.keyboard.press('Escape');
  await expect(privacy.getByRole('dialog')).toBeHidden();
  expect((await stored(page))['cyber-basics.one-at-a-time']).toBe('true');
  await confirmReset(privacy);
  await expect(privacy.getByText(success)).toBeVisible();
  await privacy.close();
  await expect(guided(page)).toBeVisible();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=password-safety');
  await expect(page.locator('.rack-archive')).toHaveCount(0);
  expect(await stored(page)).toEqual({});
});

test('going back after a privacy reset does not restore the old viewing path', async ({ page }) => {
  await page.goto('./');
  await page.locator('#videos .rack-tick').first().click();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=mfa');
  await guided(page).click();
  await page.getByRole('contentinfo').getByRole('link', { name: 'Privacy', exact: true }).click();
  await expect(page).toHaveURL('./?info#privacy');
  await confirmReset(page);
  await page.goBack();
  await expect(guided(page)).toBeVisible();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=password-safety');
  await page.goForward();
  await expect(page).toHaveURL('./?info#privacy');
  await expect(page.locator('#privacy')).toBeInViewport();
  await expect(page.getByRole('dialog')).toBeHidden();
  expect(await stored(page)).toEqual({});
});

test('blocked storage still allows a reset of the current visit and explains its limits', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage is blocked', 'SecurityError'); },
    });
  });
  await page.goto('./?watch=password-safety');
  await showPlaybackSettings(page);
  await page.getByRole('dialog').getByRole('button', { name: 'Mark watched' }).click();
  await page.getByRole('button', { name: 'Close video' }).click();
  await guided(page).click();
  await expect(page.locator('.feature .watch')).toHaveAttribute('href', '?watch=mfa');
  await confirmReset(page);
  await expect(page.getByText(/Progress reset for this visit.*blocked access/i)).toBeVisible();
  await expect(guided(page)).toBeVisible();
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=password-safety');
  await expect(page.locator('.rack-archive')).toHaveCount(0);
});
