import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BookMarked,
  Check,
  ChevronDown,
  Clock3,
  Download,
  FileText,
  IdCard,
  Info as InfoIcon,
  KeyRound,
  LifeBuoy,
  ListRestart,
  LockKeyhole,
  MailSearch,
  Play,
  QrCode,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
  X,
  type LucideIcon,
} from 'lucide-react';
import { Cover } from './Covers';
import { FeatureArt } from './FeatureArt';
import Player from './Player';
import { StoryCredit } from './StoryCredit';
import { Brand, SiteFooter } from './SiteInfo';
import { checklistSuggestions } from './SafetyChecklist';
import { usePlaybackPreferences, useWatchedEpisodes } from './playback';
import { bannerPrefix, clearSavedProgress, listenForProgressReset } from './progress';
import { currentStep, type Step } from './pathSteps';
import { librarySections, PathProgress, useViewingPath, ViewSwitch } from './ViewingPath';
import { clock, episodeLabel, featured, linkedVideo, videos, watchURL } from './videos';
import type { Episode } from './videos';
import '@fontsource-variable/dm-sans/index.css';
import './library.css';
import { Shelves, ShelfNav } from './Shelves';

const resources = [
  {
    title: 'IDCARE',
    url: 'https://www.idcare.org/contact',
    description: 'Get free help if your identity or personal details are at risk. Call 1800 595 160.',
    icon: LifeBuoy,
    color: '#ffbc9e',
  },
  {
    title: 'Scamwatch',
    url: 'https://www.scamwatch.gov.au/',
    description: 'Learn how to spot common scams and what to do if you’ve been caught by one.',
    icon: TriangleAlert,
    color: '#ffda59',
  },
  {
    title: 'Australian Cyber Security Centre',
    url: 'https://www.cyber.gov.au/',
    description:
      'Get safety advice, report cybercrime through ReportCyber or call the 24-hour hotline on 1300 292 371.',
    icon: ShieldCheck,
    color: '#83dfc9',
  },
  {
    title: 'Have I Been Pwned',
    url: 'https://haveibeenpwned.com/',
    description:
      'Check whether your email address appears in a known data breach. You won’t need your password.',
    icon: MailSearch,
    color: '#cbb9ff',
  },
  {
    title: 'Privacy regulator (OAIC)',
    url: 'https://www.oaic.gov.au/privacy/your-privacy-rights/data-breaches',
    description:
      'Find out when you must be told about a breach, what to do next and how to make a privacy complaint.',
    icon: FileText,
    color: '#ffda76',
  },
  {
    title: 'Credential Protection Register',
    url: 'https://www.idmatch.gov.au/about-our-services/credential-protection-register',
    description:
      'Learn how the agency that issued your ID can block an exposed document from passing certain identity checks.',
    icon: IdCard,
    color: '#90e2e8',
  },
];

function Resources() {
  return (
    <div className="resource-links">
      {resources.map(({ title, url, description, icon: Icon, color }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          <span className="resource-icon" style={{ backgroundColor: color }}>
            <Icon size={26} aria-hidden="true" />
          </span>
          <h3>{title}</h3>
          <p>{description}</p>
          <span className="resource-address">
            {new URL(url).hostname.replace(/^www\./, '')}
            <ArrowUpRight size={19} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
        </a>
      ))}
    </div>
  );
}

type AppGuide = {
  name: string;
  description: string;
  links: [label: string, url: string][];
  guide: string;
  icon: LucideIcon;
  color: string;
};

const passwordManagers: AppGuide[] = [
  {
    name: 'Apple Passwords',
    description: 'Look for the Passwords app on your iPhone, iPad or Mac.',
    links: [['App Store', 'https://apps.apple.com/au/app/passwords/id6473799789']],
    guide: 'https://support.apple.com/en-au/120758',
    icon: Smartphone,
    color: '#cbb9ff',
  },
  {
    name: 'Google Password Manager',
    description: 'Built into Android and the Google Chrome browser.',
    links: [['Official site', 'https://passwords.google/intl/en_au/']],
    guide: 'https://support.google.com/accounts/answer/6208650',
    icon: KeyRound,
    color: '#ffda59',
  },
  {
    name: 'Bitwarden',
    description: 'Offers a free account you can use on your phone and computer.',
    links: [['Official site', 'https://bitwarden.com/products/personal/']],
    guide: 'https://bitwarden.com/help/courses/password-manager-personal/',
    icon: ShieldCheck,
    color: '#a3d5ff',
  },
  {
    name: '1Password',
    description: 'Offers paid plans for individuals and families.',
    links: [['Official site', 'https://1password.com/personal-family-security']],
    guide: 'https://support.1password.com/explore/get-started/',
    icon: LockKeyhole,
    color: '#83dfc9',
  },
];

const mfaApps: AppGuide[] = [
  {
    name: 'Google Authenticator',
    description: 'Get a one-time sign-in code even when your phone is offline.',
    links: [
      ['iPhone', 'https://apps.apple.com/au/app/google-authenticator/id388497605'],
      ['Android', 'https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2'],
    ],
    guide: 'https://support.google.com/accounts/answer/1066447',
    icon: QrCode,
    color: '#ffda59',
  },
  {
    name: 'Microsoft Authenticator',
    description: 'Get sign-in codes or approve a sign-in you started on your Microsoft account.',
    links: [
      ['iPhone', 'https://apps.apple.com/au/app/microsoft-authenticator/id983156458'],
      ['Android', 'https://play.google.com/store/apps/details?id=com.azure.authenticator'],
    ],
    guide:
      'https://support.microsoft.com/en-au/authenticator/how-to-add-your-accounts-to-microsoft-authenticator',
    icon: ShieldCheck,
    color: '#a3d5ff',
  },
];

function AppGuides({ apps }: { apps: AppGuide[] }) {
  return (
    <ul className="manager-list">
      {apps.map(({ name, description, links, guide, icon: Icon, color }) => (
        <li key={name}>
          <span className="resource-icon" style={{ backgroundColor: color }}>
            <Icon size={26} aria-hidden="true" />
          </span>
          <div>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
          <div className="manager-links">
            {[...links, ['Setup guide', guide]].map(([label, url]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                {label}
                <span className="sr-only"> for {name} (opens in a new tab)</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function ScamHelp() {
  const contactCard = './australian-scam-help.png';
  return (
    <>
      <div className="help-heading">
        <LifeBuoy size={34} aria-hidden="true" />
        <h2 id="info-title">Worried about a scam?</h2>
      </div>
      <div className="help-content">
        <div className="help-first">
          <p>
            <b>Hang up or stop replying.</b> If anyone is in immediate danger, call 000.
          </p>
          <p>
            <b>Sent money or shared bank details?</b> Call your bank immediately using the number on your
            card. Ask if they can stop the payment.
          </p>
        </div>
        <section className="contact-card" aria-label="Australian scam help card">
          <a
            href={contactCard}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View full-size Australian contact card (opens in a new tab)"
          >
            <img
              src={contactCard}
              width={1080}
              height={1920}
              alt="Australian scam help phone numbers and websites"
            />
          </a>
          <div>
            <h3>Australian contacts</h3>
            <a className="save-card" href={contactCard} download="Australian-scam-help.png">
              <Download aria-hidden="true" /> Save contact card
            </a>
          </div>
        </section>
        <div className="help-support">
          <h3>Where to get help in Australia</h3>
          <a href="tel:1800595160">IDCARE · 1800 595 160</a>
          <span>Free help if you shared personal details.</span>
          <a href="tel:1300292371">Cyber Security Hotline · 1300 292 371</a>
          <span>Cyber security advice, 24 hours a day.</span>
          <a
            href="https://www.cyber.gov.au/submit-a-report?report_type=individual"
            target="_blank"
            rel="noopener noreferrer"
          >
            Report cybercrime to police via ReportCyber <ArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://www.scamwatch.gov.au/report-a-scam" target="_blank" rel="noopener noreferrer">
            Report a scam to Scamwatch <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href="https://www.scamwatch.gov.au/stop-check-protect/what-to-do-if-youve-been-scammed"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get recovery advice from Scamwatch <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="help-more">
        <p>
          <b>Gave someone control of your device?</b> Disconnect it from the internet. Use a different,
          trusted device to get help and secure your accounts.
        </p>
        <p>
          <b>Shared a password?</b> Change it through the official website or app, including anywhere else you
          used it. Sign out of other sessions.
        </p>
        <a href="?watch=scam-help">
          <Play size={17} aria-hidden="true" /> Watch Margaret’s story (3 min)
        </a>
      </div>
    </>
  );
}

function Info({ name, close }: { name: 'help' | 'about'; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className={name === 'help' ? 'info help-dialog' : 'info'}
      ref={ref}
      aria-labelledby="info-title"
      onCancel={close}
      onClick={(event) => {
        if (event.target === ref.current) close();
      }}
    >
      <div className="info-inner">
        <button aria-label="Close" className="round close" onClick={close}>
          <X />
        </button>
        {name === 'about' ? (
          <>
            <img className="about-art" src="./art/sam.svg" alt="" width={110} height={110} />
            <h2 id="info-title">About Cyber Basics</h2>
            <p>
              You’ve probably heard the advice to use a different password for every website. But how could a
              leak at an online shop put your email at risk?
            </p>
            <p>
              I created Cyber Basics to show <b>why</b> everyday advice matters and <b>how</b> to put it into
              practice. Follow Sam and his mum, Margaret, as they deal with situations you might recognise.
            </p>
            <p>
              Each short animation has narration, English captions and a transcript. You can pause, replay or
              jump straight to the part you need.
            </p>
            <p className="fine">
              Sam and Margaret are fictional. The Real Stories series retells events reported in Australia.
              Each story links to its original source. The narration uses AI-generated voices. All videos
              offer general guidance.
            </p>
            <p className="fine">
              <a href="?info#about">About us and corrections</a>
              <a href="?info#privacy">Privacy and saved progress</a>
              <a href="?info#terms">Terms of use and educational downloads</a>
              <a href="./third-party-notices.txt" target="_blank" rel="noopener noreferrer">
                Software and font licences<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </>
        ) : (
          <ScamHelp />
        )}
        <button className="watch done" onClick={close}>
          Done
        </button>
      </div>
    </dialog>
  );
}

type OpenVideo = (video: Episode, link: HTMLAnchorElement) => void;

function PlayLink({
  video,
  watched,
  open,
  children,
  className,
}: {
  video: Episode;
  watched: boolean;
  open: OpenVideo;
  children: ReactNode;
  className: string;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    open(video, event.currentTarget);
  }
  return (
    <a
      href={watchURL(video)}
      className={className}
      onClick={handleClick}
      aria-label={`Watch ${episodeLabel(video).toLowerCase()}, ${video.title} (${clock(video.duration)})${watched ? ', Watched' : ''}`}
    >
      {children}
    </a>
  );
}

function readBannerPreference(key: string) {
  try {
    return localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

function Feature({ video, open, step }: { video: Episode; open: OpenVideo; step?: Step }) {
  const bannerKey = bannerPrefix + video.slug;
  const [minimised, setMinimised] = useState(() => readBannerPreference(bannerKey));
  const compact = !step && minimised;
  const toggleLabel = compact ? 'Expand banner' : 'Minimise banner';
  const intro = video === featured;
  const lastWord = video.title.lastIndexOf(' ') + 1;

  function toggle() {
    setMinimised(!compact);
    try {
      if (compact) localStorage.removeItem(bannerKey);
      else localStorage.setItem(bannerKey, 'true');
    } catch {
      // A manual change still works for this visit if browser storage is blocked.
    }
  }

  return (
    <section
      className={compact ? 'feature compact' : 'feature'}
      aria-labelledby="featured-title"
      style={intro ? undefined : { backgroundColor: video.color }}
    >
      <div className="feature-copy">
        <div className="eyebrow">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="m12 0 3.5 7.8L24 9l-6.3 6 1.8 8.5L12 19l-7.5 4.5L6.3 15 0 9l8.5-1.2Z" />
          </svg>
          {step ? (
            `Step ${step.index + 1} of ${step.steps.length}`
          ) : (
            <>
              {!compact && (intro ? 'Start here · ' : 'Watch next · ')}
              {episodeLabel(video)}
            </>
          )}
        </div>
        <h1 id="featured-title" className={video.title.length > 45 ? 'long-title' : undefined}>
          {video.title.slice(0, lastWord)}
          <span>
            {video.title.slice(lastWord)}
            <svg aria-hidden="true" viewBox="0 0 280 19" preserveAspectRatio="none">
              <path
                d="M4 14Q106 -4 274 10"
                fill="none"
                stroke={intro ? '#ffda53' : '#fffdf7'}
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        {!compact && <p>{video.description}</p>}
        <div className="feature-actions">
          <PlayLink className="watch" video={video} watched={false} open={open}>
            <Play fill="currentColor" size={21} /> <span>Watch video</span>
          </PlayLink>
          <span>
            <Clock3 size={19} /> {clock(video.duration)}
          </span>
        </div>
      </div>
      {!compact && (
        <div className="feature-picture">{intro ? <FeatureArt /> : <Cover slug={video.slug} />}</div>
      )}
      {!step && (
        <button
          className="round feature-toggle"
          aria-label={toggleLabel}
          title={toggleLabel}
          aria-expanded={!compact}
          onClick={toggle}
        >
          <ChevronDown aria-hidden="true" />
        </button>
      )}
    </section>
  );
}

function RecommendationsComplete({ allWatched, onBrowse }: { allWatched: boolean; onBrowse: () => void }) {
  return (
    <section className="feature series-complete" aria-labelledby="featured-title">
      <span className="series-check">
        <Check size={24} strokeWidth={3} aria-hidden="true" />
      </span>
      <h1 id="featured-title">
        {allWatched ? `You’ve watched all ${videos.length} videos` : 'You’re up to date with your checklist'}
      </h1>
      <a className="watch" href="#videos" onClick={onBrowse}>
        {allWatched ? 'Browse videos' : 'Review checklist'} <ArrowDown size={18} />
      </a>
    </section>
  );
}

export default function Library() {
  const playback = usePlaybackPreferences();
  const { watched, setEpisodeWatched, resetWatched } = useWatchedEpisodes();
  const { guided, changeView, setGuided } = useViewingPath();
  const [bannerRevision, setBannerRevision] = useState(0);
  const [page, setPage] = useState<{ video: Episode | undefined; play: boolean }>(() => ({
    video: linkedVideo(),
    play: false,
  }));
  const [info, setInfo] = useState<'help' | 'about'>();
  const [checked, setChecked] = useState<string[]>([]);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const suggested = checklistSuggestions(checked);
  const step = guided ? currentStep(suggested, watched) : undefined;
  const nextUnwatched = guided ? step?.video : suggested.find(({ slug }) => !watched.has(slug));
  const allWatched = watched.size === videos.length;
  const fromChecklist = checked.length > 0;
  const { resetPlayback } = playback;
  const resetLibrary = useCallback(() => {
    resetPlayback();
    resetWatched();
    setGuided(false);
    setChecked([]);
    setChecklistOpen(false);
    setBannerRevision((value) => value + 1);
  }, [resetPlayback, resetWatched, setGuided]);
  useEffect(() => listenForProgressReset(resetLibrary), [resetLibrary]);

  function clearProgress() {
    const cleared = clearSavedProgress();
    resetLibrary();
    return cleared;
  }

  const opener = useRef<{
    link: HTMLAnchorElement;
    shelf?: string;
    grid?: Element | null;
    index?: number;
    top?: number;
  } | null>(null);
  useEffect(() => {
    // Direct links and player shortcuts reveal just the requested panel.
    function followSection() {
      if (!librarySections.includes(location.hash) || linkedVideo()) return;
      const target = document.getElementById(location.hash.slice(1));
      const panel = target?.closest('details');
      if (panel) panel.open = true;
      target?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    followSection();
    window.addEventListener('hashchange', followSection);
    return () => window.removeEventListener('hashchange', followSection);
  }, [guided]);
  useEffect(() => {
    function onPop() {
      setPage({ video: linkedVideo(), play: false });
      setInfo(undefined);
    }
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  useEffect(() => {
    document.title = page.video
      ? page.video.title + ' · Cyber Basics'
      : 'Cyber Basics – Everyday online safety, explained';
    if (!page.video && opener.current) {
      const { link, top, shelf, grid, index } = opener.current;
      // The old banner link is replaced when its episode finishes.
      const nearby = grid?.isConnected ? grid.querySelectorAll<HTMLElement>('.rack-link') : undefined;
      const target = link.isConnected
        ? link
        : (nearby && nearby[Math.min(index ?? 0, nearby.length - 1)]) ||
          (shelf && document.getElementById(shelf)?.querySelector<HTMLElement>('.rack-heading h2')) ||
          document.querySelector<HTMLElement>('.spotlight, .feature .watch');
      // Wait for the browser to restore the section anchor before returning
      // focus. A changed recommendation can also move the card vertically.
      const frame = requestAnimationFrame(() => {
        target?.focus({ preventScroll: true });
        if (
          !link.isConnected &&
          (guided || (!nearby?.length && target && target.getBoundingClientRect().top < 0))
        ) {
          target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        }
        if (top !== undefined && target && (link.isConnected || nearby?.length)) {
          if (opener.current?.link === link) opener.current.top = undefined;
          window.scrollBy({ top: target.getBoundingClientRect().top - top, behavior: 'instant' });
        }
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [page.video]);
  function openVideo(video: Episode, link: HTMLAnchorElement) {
    const grid = link.closest('.rack-grid');
    const index = grid ? Array.from(grid.querySelectorAll('a.rack-link')).indexOf(link) : undefined;
    opener.current = {
      link,
      grid,
      index,
      shelf: link.closest('.rack')?.id,
      top: link.closest('article') ? link.getBoundingClientRect().top : undefined,
    };
    history.pushState({ fromLibrary: true }, '', watchURL(video));
    setPage({ video, play: true });
  }
  function playNext(video: Episode) {
    // Closing a sequence should return to the library in a single step.
    history.replaceState(history.state, '', watchURL(video));
    setPage({ video, play: true });
  }
  function closeVideo() {
    if (history.state?.fromLibrary) history.back();
    else {
      history.replaceState(null, '', './');
      setPage({ video: undefined, play: false });
    }
  }
  function browseAfterCompletion() {
    if (guided) changeView(false);
    if (!allWatched) {
      setChecklistOpen(true);
      return;
    }
    setChecked([]);
  }
  const { video } = page;
  return (
    <>
      <a className="skip" href={guided ? '#path' : '#videos'}>
        {guided ? 'Skip to your video' : 'Skip to video library'}
      </a>
      <header id="top" className={guided ? undefined : 'shelf-header'}>
        <nav className="wrap" aria-label="Main">
          <Brand />
          {!guided && <ShelfNav onAbout={() => setInfo('about')} />}
          {guided && (
            <button className="about" onClick={() => setInfo('about')}>
              About
            </button>
          )}
          <button className="help" onClick={() => setInfo('help')}>
            <LifeBuoy size={20} />
            Get help
          </button>
        </nav>
      </header>
      <main className={guided ? 'wrap guided' : 'wrap shelf-page'}>
        {!guided && (
          <Shelves
            items={suggested}
            recommended={nextUnwatched}
            watched={watched}
            mark={setEpisodeWatched}
            play={openVideo}
            enterPath={() => {
              changeView(true);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            checklistOpen={checklistOpen}
            setChecklistOpen={setChecklistOpen}
            checked={checked}
            setChecked={setChecked}
          >
            <SupportGuides />
          </Shelves>
        )}
        {guided && (
          <>
            <ViewSwitch guided={guided} changeView={changeView} />
            <div id="path" aria-live={guided ? 'polite' : undefined}>
              {nextUnwatched ? (
                <Feature
                  key={nextUnwatched.slug + bannerRevision}
                  video={nextUnwatched}
                  open={openVideo}
                  step={step}
                />
              ) : (
                <RecommendationsComplete allWatched={allWatched} onBrowse={browseAfterCompletion} />
              )}
            </div>
            {step && (
              <>
                <PathProgress step={step} watched={watched} />
                <StoryCredit video={step.video} />
              </>
            )}
            {checked.length > 0 && (
              <p className="path-skips">Your path skips topics you ticked on the checklist for this visit.</p>
            )}
            {watched.size > 0 && (
              <details className="path-disclosure">
                <summary>
                  <ListRestart aria-hidden="true" />
                  Watch again ({watched.size})
                  <ChevronDown aria-hidden="true" />
                </summary>
                <ul>
                  {videos
                    .filter((item) => watched.has(item.slug))
                    .map((item) => (
                      <li key={item.slug}>
                        <PlayLink video={item} className="path-replay" watched open={openVideo}>
                          <Play size={17} fill="currentColor" aria-hidden="true" />
                          <span>{item.title}</span>
                          <span>{clock(item.duration)}</span>
                        </PlayLink>
                      </li>
                    ))}
                </ul>
              </details>
            )}
            <div className="shelf-guides" id="guides">
              <SupportGuides />
            </div>
          </>
        )}
        <div className="guidance" role="note" aria-label="Disclaimer">
          <InfoIcon size={21} aria-hidden="true" />
          <p>
            <strong>These videos are a starting point.</strong> Our{' '}
            <a href="?info#guidance">general guidance</a> can’t cover every situation.
          </p>
        </div>
      </main>
      <SiteFooter onClearProgress={clearProgress} />
      {info && <Info name={info} close={() => setInfo(undefined)} />}
      {video && (
        <Player
          key={video.slug}
          video={video}
          path={guided ? { current: nextUnwatched } : undefined}
          checklist={fromChecklist ? suggested : undefined}
          playback={playback}
          play={page.play}
          watched={watched.has(video.slug)}
          onWatchedChange={(value) => setEpisodeWatched(video.slug, value)}
          close={closeVideo}
          next={playNext}
        />
      )}
    </>
  );
}

function GuidePanel({
  id,
  title,
  icon: Icon,
  children,
}: {
  id: string;
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <details id={id}>
      <summary>
        <h2>
          <Icon aria-hidden="true" />
          {title}
          <ChevronDown aria-hidden="true" />
        </h2>
      </summary>
      <div className="guide-body">{children}</div>
    </details>
  );
}

function SupportGuides() {
  return (
    <>
      <GuidePanel id="password-managers" title="Password managers" icon={KeyRound}>
        <p>
          You may already have a password manager on your phone. Choose an app below for its official setup
          guide.
        </p>
        <AppGuides apps={passwordManagers} />
      </GuidePanel>
      <GuidePanel id="mfa-apps" title="Authenticator apps" icon={QrCode}>
        <p>
          Install an authenticator app, then open the security settings for each account you want to protect.
          Turn on multi-factor authentication (MFA) and follow the steps to link the app.
        </p>
        <AppGuides apps={mfaApps} />
      </GuidePanel>
      <GuidePanel id="resources" title="Trusted resources" icon={BookMarked}>
        <Resources />
      </GuidePanel>
    </>
  );
}
