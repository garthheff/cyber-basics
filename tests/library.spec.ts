import { expect, test, type Locator } from '@playwright/test';
import { getChapters, isLearnMore, isYouth, lessons, videos } from '../src/videos';
import { showPlaybackSettings } from './playback-menu';

const mobileLessons = [
  { slug: 'app-permissions', title: 'What happens when you tap Allow?', length: '2:15' },
  { slug: 'safe-apps', title: 'Is that app safe to install?', length: '2:20' },
  { slug: 'device-safety', title: 'How safe is your phone or tablet?', length: '2:25' },
];

async function expectDetailsClosed(dialog: Locator) {
  const show = dialog.getByRole('button', { name: 'Show details', exact: true });
  await expect(show).toBeVisible();
  await expect(show).toHaveAttribute('aria-expanded', 'false');
  await expect(dialog.locator('.viewer-details')).toBeHidden();
  await expect(dialog.getByRole('button', { name: /^(Chapters|Transcript)$/ })).toHaveCount(0);
}

async function openDetails(dialog: Locator) {
  await expectDetailsClosed(dialog);
  await dialog.getByRole('button', { name: 'Show details', exact: true }).click();
  const hide = dialog.getByRole('button', { name: 'Hide details', exact: true });
  await expect(hide).toBeVisible();
  await expect(hide).toHaveAttribute('aria-expanded', 'true');
  await expect(dialog.locator('.viewer-details')).toBeVisible();
}

async function expectCentredVideo(dialog: Locator) {
  await expect
    .poll(() =>
      dialog.locator('video').evaluate((video) => {
        const box = video.getBoundingClientRect();
        return Math.abs(box.left + box.width / 2 - window.innerWidth / 2);
      }),
    )
    .toBeLessThanOrEqual(2);
}

async function expectPanel(dialog: Locator, expanded?: 'Chapters' | 'Transcript') {
  for (const name of ['Chapters', 'Transcript']) {
    await expect(dialog.getByRole('button', { name, exact: true })).toHaveAttribute(
      'aria-expanded',
      String(expanded === name),
    );
  }
  if (!expanded) await expect(dialog.locator('.cue')).toHaveCount(0);
}

test('home shows a preview of each shelf and makes no media or off-site requests', async ({
  page,
  baseURL,
}) => {
  const unexpected: string[] = [];
  page.on('request', (req) => {
    if (!req.url().startsWith(baseURL!) || /\.(vtt|mp4|webm)\b/.test(req.url()))
      unexpected.push(req.url());
  });
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Video library');
  await expect(page.locator('.spotlight h2')).toHaveText(videos[0].title);
  await expect(page.locator('#videos article')).toHaveCount(4);
  await expect(page.locator('#real-stories article')).toHaveCount(4);
  await expect(page.locator('#kids-teens article')).toHaveCount(3);
  await expect(page.locator('#learn-more article')).toHaveCount(2);
  await expect(page.locator('.spot-art image')).toHaveAttribute(
    'href',
    './art/sam-laptop.svg',
  );
  await expect(page.locator('.spotlight')).toHaveAttribute('href', '?watch=password-safety');
  await expect(page.locator('video, form, iframe, input[type=password]')).toHaveCount(0);
  await expect(page.getByText(/start lesson|to be built|planned lessons/i)).toHaveCount(0);
  expect(unexpected).toEqual([]);
  await page.getByRole('button', { name: 'About', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Margaret');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Get help', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('your bank');
  await expect(page.getByRole('dialog').getByRole('link', { name: 'Save contact card' })).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('dialog')).toHaveCount(0);
});

test('See all expands each shelf in place and keeps every video in creation order', async ({ page }) => {
  await page.goto('./');
  const lessonOrder = [
    'password-safety',
    'mfa',
    'browser-safety',
    'password-vaults',
    'data-breach',
    'phishing',
    'ai',
    'caller',
    'help',
    'how-ai-works',
    'scam-help',
    'breach-response',
    'social-safety',
    'wallet-payments',
    'website-check',
    'scams-australia',
    'bank-callback',
    'family-message',
    'mygov-warning',
    'payid-upgrade',
    'unexpected-deposit',
    ...mobileLessons.map(({ slug }) => slug),
  ];
  const storyOrder = [
    'boat-invoice',
    'footy-tickets',
    'sim-swap',
    'mattress-sale',
    'louise-facebook',
    'adelaide-atm',
    'maggie-romance',
    'real-booking',
    'real-broome',
    'real-footscray',
    'real-concert',
    'real-caravan',
    'real-payday',
    'real-vote',
    'real-rental',
    'real-recovery',
    'real-julian',
    'real-rewards',
    'real-sylvie',
    'real-tipsy',
    'real-flood',
    'real-family',
    'real-appeal',
    'real-canberra',
  ];
  const youthOrder = ['youth-robux', 'youth-gaming', 'youth-group-chat'];
  const creationOrder = [...lessonOrder, ...storyOrder, ...youthOrder, 'learn-more', 'australian-creators'];
  const lessons = page.locator('#videos');
  const stories = page.locator('#real-stories');
  await lessons.getByRole('button', { name: 'See all' }).click();
  await expect(lessons.locator('article')).toHaveCount(lessonOrder.length);
  await expect(stories.locator('article')).toHaveCount(4);
  await stories.getByRole('button', { name: 'See all' }).click();
  await expect(stories.locator('article')).toHaveCount(storyOrder.length);
  await expect(page.locator('article')).toHaveCount(videos.length);
  expect(await page.locator('article a.rack-link').evaluateAll((links) =>
    links.map((link) => new URL((link as HTMLAnchorElement).href).searchParams.get('watch')),
  )).toEqual(creationOrder);
  await lessons.locator('.rack-fold').click();
  await expect(lessons.getByRole('heading', { level: 2 })).toBeFocused();
  await expect(lessons.locator('article')).toHaveCount(4);
  await expect(stories.locator('article')).toHaveCount(storyOrder.length);
  await stories.locator('.rack-toggle').click();
  await expect(stories.locator('article')).toHaveCount(4);
  await expect(page).toHaveURL('./');
});

test('shelf arrows page independently and stop at the first and last videos', async ({ page }) => {
  await page.goto('./');
  const lessons = page.locator('#videos');
  const previous = lessons.getByRole('button', { name: 'Previous lessons' });
  const next = lessons.getByRole('button', { name: 'Next lessons' });
  const cards = lessons.locator('article a.rack-link');
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(cards.first()).toHaveAttribute('href', '?watch=data-breach');
  await expect(lessons.getByRole('status')).toContainText('Showing 5 to 8 of 24');
  await expect(page.locator('#real-stories a.rack-link').first()).toHaveAttribute('href', '?watch=boat-invoice');
  for (let i = 0; i < 4; i++) await next.click();
  await expect(next).toBeDisabled();
  await expect(cards).toHaveCount(4);
  await expect(cards.first()).toHaveAttribute('href', '?watch=unexpected-deposit');
  for (const [index, { title, length }] of mobileLessons.entries()) {
    await expect(cards.nth(index + 1)).toHaveAccessibleName(`Watch Episode ${index + 22}, ${title} (${length})`);
  }
  await previous.click();
  await expect(cards.first()).toHaveAttribute('href', '?watch=bank-callback');
  await expect(cards).toHaveCount(4);
});

test('mobile safety links open paused and share the public title and URL', async ({ page }) => {
  const shares: ShareData[] = [];
  await page.exposeFunction('recordShare', (data: ShareData) => { shares.push(data); });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { value: Reflect.get(window, 'recordShare') });
  });
  for (const { slug, title } of mobileLessons) {
    await page.goto('./?watch=' + slug);
    await expect(page).toHaveTitle(title + ' · Cyber Basics');
    await expect(page.locator('video')).toHaveJSProperty('paused', true);
    await showPlaybackSettings(page);
    await page.getByRole('button', { name: 'Share', exact: true }).click();
    await expect.poll(() => shares.at(-1)).toEqual({
      title: title + ' · Cyber Basics',
      url: 'https://garthheff.github.io/cyber-basics/?watch=' + slug,
    });
  }
});

for (const episode of videos) {
  test(
    episode.slug + ' opens, plays, seeks and shows its transcript and captions',
    async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('./');
      if (!isLearnMore(episode) && !isYouth(episode)) {
        const shelf = page.locator(episode.source ? '#real-stories' : '#videos');
        await shelf.getByRole('button', { name: 'See all' }).click();
      }
      const card = page.locator('article a[href="?watch=' + episode.slug + '"]');
      await card.click();
      const dialog = page.getByRole('dialog');
      const player = page.locator('video');
      await page.waitForFunction(() => {
        const el = document.querySelector('video')!;
        return (
          el.videoWidth > 0 && el.currentTime > 0.04 && !el.paused && el.textTracks[0]?.cues?.length
        );
      });
      await expect(dialog.locator('.failed')).toHaveCount(0);
      const { duration, total, src, mp4 } = await player.evaluate((v: HTMLVideoElement) => ({
        duration: v.duration,
        total: v.textTracks[0].cues!.length,
        src: v.currentSrc,
        mp4: v.canPlayType(v.querySelector('source')!.type),
      }));
      expect(Math.abs(duration - episode.duration)).toBeLessThan(0.05);
      expect(src.endsWith('/videos/' + episode.slug + (mp4 ? '.mp4' : '.webm'))).toBeTruthy();
      expect(total).toBeGreaterThan(10);
      await openDetails(dialog);
      await expect(dialog.getByRole('heading', { name: episode.title, exact: true })).toBeVisible();
      await expectPanel(dialog);
      await showPlaybackSettings(page);
      await dialog.getByRole('button', { name: 'Captions' }).click();
      await expect
        .poll(() => player.evaluate((v: HTMLVideoElement) => v.textTracks[0].mode))
        .toBe('showing');
      await dialog.getByRole('combobox').selectOption('0.75');
      await expect(player).toHaveJSProperty('playbackRate', 0.75);
      await dialog.getByRole('button', { name: 'Transcript' }).click();
      await expectPanel(dialog, 'Transcript');
      await expect(dialog.locator('.cue')).toHaveCount(total);
      await dialog.getByRole('button', { name: 'Chapters' }).click();
      await expectPanel(dialog, 'Chapters');
      await expect(dialog.locator('.cue')).toHaveCount(getChapters(episode).length);
      await dialog.locator('.cue').last().click();
      const last = getChapters(episode).at(-1)!.start;
      await expect
        .poll(() => player.evaluate((v: HTMLVideoElement) => v.currentTime))
        .toBeGreaterThanOrEqual(last - 0.03);
      await expect(player).toHaveJSProperty('seeking', false);
      await dialog.getByRole('button', { name: 'Close video' }).click();
      await expect(page.locator('video,dialog')).toHaveCount(0);
      await expect(card).toBeFocused();
      expect(errors).toEqual([]);
    },
  );
}

test('speed and captions work below the video without opening details', async ({ page }) => {
  await page.goto('./?watch=mfa');
  const dialog = page.getByRole('dialog');
  const video = dialog.locator('video');
  const settings = dialog.getByRole('group', { name: 'Playback settings' });
  const speed = settings.getByRole('combobox', { name: 'Playback speed' });
  const captions = settings.getByRole('button', { name: 'Captions' });
  await expectDetailsClosed(dialog);
  await showPlaybackSettings(page);
  await expect(speed).toHaveValue('1');
  for (const rate of [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]) {
    await speed.selectOption(String(rate));
    await expect(video).toHaveJSProperty('playbackRate', rate);
  }
  await video.evaluate((el: HTMLVideoElement) => { el.playbackRate = 0.75; });
  await expect(speed).toHaveValue('0.75');
  await captions.click();
  await expect(captions).toHaveAttribute('aria-pressed', 'true');
  await expect(video).toHaveJSProperty('paused', true);
  await expectDetailsClosed(dialog);
});

test('Mark watched updates only this episode and can be undone across tabs and visits', async ({ page, context }) => {
  await page.goto('./');
  const banner = page.locator('.spotlight');
  const card = page.locator('article a[href="?watch=password-safety"]');
  const other = await context.newPage();
  await other.goto('./?watch=password-safety');
  const mark = other.locator('.playback-controls').getByRole('button', { name: 'Mark watched' });
  await showPlaybackSettings(other);
  await expect(mark).toHaveAttribute('aria-pressed', 'false');
  await mark.focus();
  await other.keyboard.press('Space');
  await expect(mark).toHaveAttribute('aria-pressed', 'true');
  await expect(mark).toHaveText('Watched');
  await expect(other.locator('video')).toHaveJSProperty('paused', true);
  await expect(card).toHaveCount(0);
  const history = page.getByRole('button', { name: /Watched lessons/ });
  await expect(history).toContainText('1 of ' + lessons.length);
  await history.click();
  await expect(card).toHaveAccessibleName(/^Replay Episode 1,/);
  await expect(banner).toHaveAttribute('href', '?watch=mfa');
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);

  await other.getByRole('link', { name: /^Recommended viewing/ }).click();
  await expect(mark).toHaveAttribute('aria-pressed', 'false');
  await other.goto('./?watch=password-safety');
  await showPlaybackSettings(other);
  await expect(mark).toHaveAttribute('aria-pressed', 'true');
  await mark.click();
  await expect(mark).toHaveAttribute('aria-pressed', 'false');
  await expect(history).toHaveCount(0);
  await expect(card).toHaveAccessibleName(/^Watch Episode 1,/);
  await expect(banner).toHaveAttribute('href', '?watch=password-safety');
  await other.close();
  await page.reload();
  await expect(banner).toHaveAttribute('href', '?watch=password-safety');
  await expect(page.locator('.rack-archive')).toHaveCount(0);
});

test('manually marking a recommendation follows the checklist without interrupting playback', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Safety checklist' }).click();
  const passwords = page.getByRole('checkbox', { name: /each password unique/ });
  await passwords.check();
  const banner = page.locator('.spotlight');
  await banner.click();
  await expect(page).toHaveURL('./?watch=mfa');
  const video = page.locator('video');
  await expect(video).toHaveJSProperty('paused', false);
  await showPlaybackSettings(page);
  await page.getByRole('button', { name: 'Mark watched', exact: true }).click();
  await expect(video).toHaveJSProperty('paused', false);
  await page.getByRole('button', { name: 'Close video' }).click();
  await expect(banner).toHaveAttribute('href', '?watch=browser-safety');
  await expect(banner).toBeFocused();
  await expect(passwords).toBeChecked();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(1);
  await page.getByRole('button', { name: /Watched lessons/ }).click();
  await expect(page.locator('#videos-history a[href="?watch=mfa"]')).toBeVisible();
  await passwords.uncheck();
  await expect(banner).toHaveAttribute('href', '?watch=password-safety');
});

test('speed and captions follow recommendations, library selections and reloads', async ({ page }) => {
  const dialog = page.getByRole('dialog');
  const video = dialog.locator('video');
  const speed = dialog.getByRole('combobox', { name: 'Playback speed' });
  const captions = dialog.getByRole('button', { name: 'Captions' });
  const next = dialog.getByRole('link', { name: /^Recommended viewing/ });
  async function expectSettings(rate: number, enabled: boolean) {
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState))
      .toBeGreaterThan(0);
    await expect(speed).toHaveValue(String(rate));
    await expect(captions).toHaveAttribute('aria-pressed', String(enabled));
    await expect(video).toHaveJSProperty('playbackRate', rate);
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement) => el.textTracks[0]?.mode))
      .toBe(enabled ? 'showing' : 'hidden');
  }

  await page.goto('./');
  await page.locator('.spotlight').click();
  await showPlaybackSettings(page);
  await speed.selectOption('0.75');
  await captions.click();
  await next.click();
  await expect(page).toHaveURL('./?watch=mfa');
  await expectSettings(0.75, true);

  await dialog.getByRole('button', { name: 'Close video' }).click();
  await page.locator('article a[href="?watch=browser-safety"]').click();
  await expectSettings(0.75, true);
  await page.reload();
  await expectSettings(0.75, true);
  await expect(video).toHaveJSProperty('paused', true);

  await showPlaybackSettings(page);
  await speed.selectOption('1');
  await captions.click();
  await next.click();
  await expect(page).toHaveURL('./?watch=password-vaults');
  await expectSettings(1, false);
  await page.reload();
  await expectSettings(1, false);
  await expect(video).toHaveJSProperty('paused', true);
});

test('native controls carry over even when browser storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage blocked', 'SecurityError'); },
    });
  });
  await page.goto('./?watch=mfa');
  const video = page.locator('video');
  await page.waitForFunction(() => document.querySelector('video')!.readyState > 0);
  await video.evaluate((el: HTMLVideoElement) => {
    el.playbackRate = 1.25;
    el.textTracks[0].mode = 'showing';
  });
  const speed = page.getByRole('combobox', { name: 'Playback speed' });
  const captions = page.getByRole('button', { name: 'Captions' });
  await expect(speed).toHaveValue('1.25');
  await expect(captions).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('link', { name: /^Recommended viewing/ }).click();
  await expect(page).toHaveURL('./?watch=browser-safety');
  await expect(video).toHaveJSProperty('paused', false);
  await expect(video).toHaveJSProperty('playbackRate', 1.25);
  await expect(captions).toHaveAttribute('aria-pressed', 'true');
});

test('showing and hiding details preserves playback, position, captions and speed', async ({
  page,
}) => {
  await page.goto('./');
  await page.locator('.spotlight').click();
  const dialog = page.getByRole('dialog');
  const video = dialog.locator('video');
  const time = () => video.evaluate((v: HTMLVideoElement) => v.currentTime);
  const hide = dialog.getByRole('button', { name: 'Hide details', exact: true });
  await expectCentredVideo(dialog);
  await expect.poll(time).toBeGreaterThan(0);
  await openDetails(dialog);
  await showPlaybackSettings(page);
  await dialog.getByRole('button', { name: 'Captions' }).click();
  await dialog.getByRole('combobox').selectOption('0.75');
  await video.evaluate((v: HTMLVideoElement) => {
    v.pause();
    v.currentTime = 23;
  });
  await expect(video).toHaveJSProperty('seeking', false);
  await hide.click();
  await expectDetailsClosed(dialog);
  await expectCentredVideo(dialog);
  await expect(video).toHaveJSProperty('paused', true);
  expect(await time()).toBeCloseTo(23, 1);
  await openDetails(dialog);
  await expect(video).toHaveJSProperty('paused', true);
  expect(await time()).toBeCloseTo(23, 1);
  await expect(dialog.getByRole('combobox')).toHaveValue('0.75');
  await expect(dialog.getByRole('button', { name: 'Captions' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await video.evaluate((v: HTMLVideoElement) => v.play());
  await hide.click();
  await expectDetailsClosed(dialog);
  await expect(video).toHaveJSProperty('paused', false);
  await expect.poll(time).toBeGreaterThan(23);
  const before = await time();
  await openDetails(dialog);
  await expect(video).toHaveJSProperty('paused', false);
  await expect.poll(time).toBeGreaterThan(before);
});

test('chapters and transcript can each be closed and only one can be open', async ({ page }) => {
  await page.goto('./?watch=password-safety');
  const dialog = page.getByRole('dialog');
  const chapters = dialog.getByRole('button', { name: 'Chapters' });
  const transcript = dialog.getByRole('button', { name: 'Transcript' });
  await openDetails(dialog);
  await expectPanel(dialog);
  const initialTop = (await chapters.boundingBox())!.y;
  await chapters.click();
  await expectPanel(dialog, 'Chapters');
  expect((await chapters.boundingBox())!.y).toBeCloseTo(initialTop);
  await expect(dialog.locator('.cue').first()).toContainText('Why use a strong password?');
  await chapters.click();
  await expectPanel(dialog);
  await chapters.click();
  await transcript.click();
  await expectPanel(dialog, 'Transcript');
  await expect(dialog.locator('.cue').first()).toContainText('Everyone tells Sam');
  await transcript.click();
  await expectPanel(dialog);
});

test('A recommendation is available with details hidden and resets the menu on every episode', async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto('./?watch=password-safety');
  const dialog = page.getByRole('dialog');
  const next = dialog.getByRole('link', { name: /^Recommended viewing/ });
  await expectDetailsClosed(dialog);
  await expect(next).toHaveCount(1);
  await expect(next).toBeVisible();
  await expect(next).toHaveAttribute('href', '?watch=mfa');
  await expect(next).toContainText(videos[1].title);
  await openDetails(dialog);
  await expect(next).toContainText(videos[1].title);
  await expect(next.locator('.next-thumb')).toBeVisible();
  await dialog.getByRole('button', { name: 'Transcript' }).click();
  await expectPanel(dialog, 'Transcript');
  await expect(next).toHaveCount(1);
  await next.click();
  await expect(page).toHaveURL('./?watch=mfa');
  await expect(dialog.locator('video source').first()).toHaveAttribute('src', './videos/mfa.mp4');
  await openDetails(dialog);
  await expectPanel(dialog);
  await dialog.getByRole('button', { name: 'Hide details' }).click();
  await expectDetailsClosed(dialog);
  await next.click();
  await expect(page).toHaveURL('./?watch=browser-safety');
  await expectDetailsClosed(dialog);
  const recommendations = [
    ['browser-safety', 'password-vaults'],
    ['password-vaults', 'data-breach'],
    ['data-breach', 'phishing'],
    ['phishing', 'caller'],
    ['ai', 'caller'],
    ['caller', 'help'],
    ['help', 'scam-help'],
    ['scam-help', 'caller'],
    ['breach-response', 'scam-help'],
    ['social-safety', 'phishing'],
    ['how-ai-works', 'ai'],
    ['wallet-payments', 'website-check'],
    ['website-check', 'social-safety'],
    ['scams-australia', 'scam-help'],
    ['bank-callback', 'caller'],
    ['family-message', 'bank-callback'],
    ['mygov-warning', 'real-footscray'],
    ['payid-upgrade', 'unexpected-deposit'],
    ['unexpected-deposit', 'bank-callback'],
    ['app-permissions', 'safe-apps'],
    ['safe-apps', 'app-permissions'],
    ['device-safety', 'safe-apps'],
    ['youth-robux', 'youth-gaming'],
    ['youth-gaming', 'youth-group-chat'],
    ['youth-group-chat', 'social-safety'],
    ['learn-more', 'australian-creators'],
    ['australian-creators', 'footy-tickets'],
  ];
  for (const [current, target] of recommendations) {
    await page.goto('./?watch=' + current);
    await expectDetailsClosed(dialog);
    const title = videos.find((episode) => episode.slug === target)!.title;
    await expect(next).toContainText(title);
    await expect(next).toHaveAttribute('href', '?watch=' + target);
    await openDetails(dialog);
    await expect(next).toContainText(title);
    await next.click();
    await expect(page).toHaveURL('./?watch=' + target);
    await expectDetailsClosed(dialog);
  }
});

test('a shared link starts paused and the bank-call transcript jumps to the correct part', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./?watch=help');
  const player = page.locator('video');
  await expect(page.getByRole('button', { name: 'Play video', exact: true })).toBeVisible();
  await expect(player).toHaveJSProperty('paused', true);
  await openDetails(page.getByRole('dialog'));
  await expect(player).toHaveJSProperty('paused', true);
  const details = page.locator('#video-details');
  await details.getByRole('button', { name: 'Copy link' }).click();
  await expect(details.getByText('Copied', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toEqual(
    'https://garthheff.github.io/cyber-basics/?watch=help',
  );
  await page.getByRole('button', { name: 'Transcript' }).click();
  await page.locator('.cue').filter({ hasText: 'explain what happened' }).click();
  await expect
    .poll(() => player.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(127.5);
  await expect(player).toHaveJSProperty('paused', false);
  await page.keyboard.press('Escape');
  await expect(page.locator('video,dialog')).toHaveCount(0);
  expect(new URL(page.url()).search).toBe('');
});

test('legacy bookmarks open a relevant video without playing sound', async ({ page }) => {
  for (const [old, slug] of Object.entries({
    password: 'password-safety',
    email: 'phishing',
    phishing: 'phishing',
    browser: 'browser-safety',
  })) {
    await page.goto('./?' + old);
    await expect(page.locator('video source').first()).toHaveAttribute(
      'src',
      './videos/' + slug + '.mp4',
    );
    await expect(page.locator('video')).toHaveJSProperty('paused', true);
    await expectDetailsClosed(page.getByRole('dialog'));
  }
  await page.goto('./?watch=unknown');
  await expect(page.locator('video')).toHaveCount(0);
  await expect(page.locator('.rack')).toHaveCount(4);
});

test('Back closes the player and Forward returns paused while preserving the current shelf page', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Next lessons' }).click();
  const first = page.locator('#videos a.rack-link').first();
  await first.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(first).toHaveAttribute('href', '?watch=data-breach');
  await expect(first).toBeFocused();
  await page.goForward();
  await expect(page.locator('video')).toHaveJSProperty('paused', true);
  await expectDetailsClosed(page.getByRole('dialog'));
});

test('a wider fallback font keeps the header actions on screen on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.route('**/*.woff2', route => route.abort());
  await page.goto('./');
  // Keep the label wide even on test machines with narrower system fonts.
  await page.addStyleTag({ content: 'header .brand { font-family: sans-serif; letter-spacing: .12em; }' });
  await expect(page.getByRole('button', { name: 'Get help', exact: true })).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('small screens, rotated phones and tablets fit the library and chapter navigation', async ({
  page,
}) => {
  for (const [width, height] of [
    [320, 600],
    [390, 844],
    [768, 1024],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto('./');
    const previewCount = width >= 641 && width <= 935 ? 3 : 4;
    await expect(page.locator('#videos article')).toHaveCount(previewCount);
    await expect(page.locator('#real-stories article')).toHaveCount(previewCount);
    await expect(page.locator('#kids-teens article')).toHaveCount(3);
    await expect(page.locator('#learn-more article')).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.locator('.spotlight').click();
    await expect(page.locator('.viewer')).toBeVisible();
    await showPlaybackSettings(page);
    await expect(page.locator('.player-actions')).toBeInViewport({ ratio: 1 });
    const bounds = await page.locator('video').boundingBox();
    expect(bounds!.height).toBeLessThanOrEqual(height);
    expect(
      await page.locator('dialog').evaluate((el) => el.scrollWidth - el.clientWidth),
    ).toBeLessThanOrEqual(1);
    const dialog = page.getByRole('dialog');
    await expectCentredVideo(dialog);
    const captions = dialog.getByRole('button', { name: 'Captions' });
    const watched = dialog.getByRole('button', { name: 'Mark watched' });
    await expect(watched).toBeInViewport({ ratio: 1 });
    const speed = dialog.getByRole('combobox', { name: 'Playback speed' });
    await expect(speed).toBeInViewport({ ratio: 1 });
    const box = (await speed.boundingBox())!;
    const left = (await captions.boundingBox())!;
    const middle = (await watched.boundingBox())!;
    expect(left.x + left.width).toBeLessThanOrEqual(middle.x);
    expect(middle.x + middle.width).toBeLessThanOrEqual(box.x);
    expect(middle.y).toBe(left.y);
    const gap = box.y - bounds!.y - bounds!.height;
    expect(gap).toBeGreaterThanOrEqual(0);
    expect(gap).toBeLessThan(16);
    expect(box.x).toBeGreaterThan(bounds!.x + bounds!.width / 2);
    await openDetails(dialog);
    await showPlaybackSettings(page);
    await expect(speed).toBeInViewport({ ratio: 1 });
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
    await expectPanel(dialog);
    await dialog.getByRole('button', { name: 'Chapters' }).click();
    await expectPanel(dialog, 'Chapters');
    await page.locator('.cue').last().click();
    await expect(page.locator('video')).toBeInViewport({ ratio: 0.94 });
    await page.getByRole('button', { name: 'Close video' }).click();
    await expect(page.locator('video')).toHaveCount(0);
  }
});

test('shared resource links land on the resource cards on first load', async ({ page }) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('about:blank');
    await page.goto('./#resources');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole('heading', { name: 'Trusted resources' })).toBeInViewport();
    await expect(page.locator('#resources a').first()).toBeInViewport();
  }
});

test('the disclaimer and resources menu work on desktop and mobile', async ({
  page,
}) => {
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('./');
    const note = page.getByRole('note', { name: 'Disclaimer' });
    await expect(note).toContainText('general guidance');
    await expect(note).toContainText('can’t cover every situation');
    await expect(note.getByRole('link', { name: 'general guidance' })).toHaveAttribute('href', '?info#guidance');
    if (width === 320) await page.getByRole('button', { name: 'Browse sections' }).click();
    await page.getByRole('link', { name: 'Resources', exact: true }).click();
    await expect(page).toHaveURL('./#guides');
    const section = page.locator('#guides > details#resources');
    await expect(section).toHaveJSProperty('open', false);
    await section.locator('summary').click();
    await expect(section).toHaveJSProperty('open', true);
    await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
    const links = section.getByRole('link');
    await expect(links).toHaveCount(6);
    await expect(section.locator('[download]')).toHaveCount(0);
    const hosts = await links.evaluateAll((items) =>
      items.map((item) => (item as HTMLAnchorElement).hostname.replace(/^www\./, '')),
    );
    expect(new Set(hosts).size).toBe(hosts.length);
    for (const [name, url] of [
      ['Scamwatch', 'https://www.scamwatch.gov.au/'],
      ['IDCARE', 'https://www.idcare.org/contact'],
      ['Privacy regulator', 'https://www.oaic.gov.au/privacy/your-privacy-rights/data-breaches'],
      ['Credential Protection Register', 'https://www.idmatch.gov.au/about-our-services/credential-protection-register'],
      ['Australian Cyber Security Centre', 'https://www.cyber.gov.au/'],
      ['Have I Been Pwned', 'https://haveibeenpwned.com/'],
    ]) {
      const link = section.getByRole('link', { name: new RegExp(name) });
      await expect(link).toHaveAttribute('href', url);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test('password manager shortcuts lead to official product and setup pages', async ({ page }) => {
  const section = page.locator('#guides > details#password-managers');
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('./');
    await expect(section).toHaveJSProperty('open', false);
    await section.locator('summary').filter({ hasText: 'Password managers' }).click();
    await expect(section).toHaveJSProperty('open', true);
    await expect(page.locator('#resources')).toHaveJSProperty('open', false);
    await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }

  await expect(section.getByRole('link')).toHaveCount(8);
  for (const [name, product, guide] of [
    ['Apple Passwords', 'https://apps.apple.com/au/app/passwords/id6473799789', 'https://support.apple.com/en-au/120758'],
    ['Google Password Manager', 'https://passwords.google/intl/en_au/', 'https://support.google.com/accounts/answer/6208650'],
    ['Bitwarden', 'https://bitwarden.com/products/personal/', 'https://bitwarden.com/help/courses/password-manager-personal/'],
    ['1Password', 'https://1password.com/personal-family-security', 'https://support.1password.com/explore/get-started/'],
  ]) {
    const row = section.getByRole('listitem').filter({ hasText: name });
    const links = row.getByRole('link');
    await expect(links.first()).toHaveAttribute('href', product);
    await expect(links.last()).toHaveAttribute('href', guide);
    await expect(links.last()).toHaveAccessibleName(new RegExp('Setup guide for ' + name));
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  }
});

test('MFA guides link to the correct official apps for each phone and provider', async ({ page }) => {
  const section = page.locator('#guides > details#mfa-apps');
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('./');
    await expect(section).toHaveJSProperty('open', false);
    await section.locator('summary').filter({ hasText: 'Authenticator apps' }).click();
    await expect(section).toHaveJSProperty('open', true);
    await expect(page.locator('#resources')).toHaveJSProperty('open', false);
    await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  await expect(section.getByRole('link')).toHaveCount(6);
  for (const [app, iphone, android, guide] of [
    [
      'Google Authenticator',
      'https://apps.apple.com/au/app/google-authenticator/id388497605',
      'https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2',
      'https://support.google.com/accounts/answer/1066447',
    ],
    [
      'Microsoft Authenticator',
      'https://apps.apple.com/au/app/microsoft-authenticator/id983156458',
      'https://play.google.com/store/apps/details?id=com.azure.authenticator',
      'https://support.microsoft.com/en-au/authenticator/how-to-add-your-accounts-to-microsoft-authenticator',
    ],
  ]) {
    const row = section.getByRole('listitem').filter({ hasText: app });
    for (const [label, url] of [['iPhone', iphone], ['Android', android], ['Setup guide', guide]]) {
      const link = row.getByRole('link', { name: label + ' for ' + app });
      await expect(link).toHaveAttribute('href', url);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  }
});

test('opening the right app guides pauses each episode and keeps its place', async ({ page }) => {
  for (const [slug, width, section, provider] of [
    ['password-safety', 1280, 'password-managers', 'Apple'],
    ['password-vaults', 320, 'password-managers', 'Apple'],
    ['mfa', 320, 'mfa-apps', 'Google Authenticator'],
  ] as const) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('./?watch=' + slug);
    const dialog = page.getByRole('dialog');
    await openDetails(dialog);
    await dialog.getByRole('button', { name: 'Chapters' }).click();
    await dialog.locator('.cue').nth(1).click();
    const video = dialog.locator('video');
    await expect(video).toHaveJSProperty('paused', false);
    const [guides] = await Promise.all([
      page.context().waitForEvent('page'),
      dialog.getByRole('link', { name: /setup guides/ }).click(),
    ]);
    await expect(guides).toHaveURL('./#' + section);
    await expect(guides.locator('#' + section).getByRole('heading', { level: 2 })).toBeInViewport();
    await expect(guides.getByRole('link', { name: 'Setup guide for ' + provider })).toBeInViewport();
    await guides.close();
    await expect(video).toHaveJSProperty('paused', true);
    expect(await video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0);
  }
});

test('Get help offers the Australian contact card and direct support on phones and desktops', async ({
  page,
}) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('./');
    await page.getByRole('button', { name: 'Get help', exact: true }).click();
    const dialog = page.getByRole('dialog');
    const image = dialog.getByRole('img', { name: /scam help phone numbers and websites/i });
    await expect(image).toHaveJSProperty('naturalWidth', 1080);
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
    const card = './australian-scam-help.png';
    await expect(dialog.getByRole('link', { name: /view full-size/i })).toHaveAttribute('href', card);
    const save = dialog.getByRole('link', { name: 'Save contact card' });
    await expect(save).toHaveAttribute('href', card);
    const [download] = await Promise.all([page.waitForEvent('download'), save.click()]);
    expect(download.suggestedFilename()).toBe('Australian-scam-help.png');
    expect(await download.failure()).toBeNull();
    await expect(dialog.getByRole('link', { name: /IDCARE/ })).toHaveAttribute('href', 'tel:1800595160');
    await expect(dialog.getByRole('link', { name: /Hotline/ })).toHaveAttribute('href', 'tel:1300292371');
    await dialog.getByRole('link', { name: /Watch Margaret/ }).click();
    await expect(page).toHaveURL('./?watch=scam-help');
    await expect(page.locator('video')).toHaveJSProperty('paused', true);
  }
});

test('Kids & teens has its own shelf, working bookmark and watched history', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Browse sections' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Kids & teens' }).click();
  await expect(page).toHaveURL('./#kids-teens');
  await page.reload();
  const shelf = page.locator('#kids-teens');
  await expect(shelf.getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(shelf.locator('.rack-link')).toHaveCount(3);
  await shelf.locator('.rack-tick').nth(1).click();
  await expect(shelf.locator('.archive-head')).toContainText('1 of 3');
  await page.reload();
  await shelf.locator('.archive-head').click();
  await expect(shelf.locator('[data-items="watched"] a')).toHaveAttribute('href', '?watch=youth-gaming');
  await expect(shelf.locator('[data-items="remaining"] a')).toHaveCount(2);
  await expect(page.locator('#videos .archive-head, #real-stories .archive-head')).toHaveCount(0);
});
