import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowUp, ArrowUpRight, BookOpen, CheckCircle2, Download,
  FileText, LifeBuoy, RotateCcw, ShieldCheck, X,
} from 'lucide-react';
import { clearSavedProgress } from './progress';
import { aussieOnly, australianVideo, captionFile } from './narration';
import { episodeLabel, videos, type Slug } from './videos';

const sections = [
  { id: 'about', label: 'About us', icon: BookOpen },
  { id: 'privacy', label: 'Privacy', icon: ShieldCheck },
  { id: 'terms', label: 'Terms of use', icon: FileText },
] as const;

export function Brand() {
  return (
    <a href="./" className="brand">
      <img src="./shield.svg" width={40} height={43} alt="" />
      Cyber Basics
    </a>
  );
}

type ResetProps = { onClearProgress: () => boolean };

function ClearProgress({ onClearProgress }: ResetProps) {
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!confirming) return;
    const element = dialog.current!;
    element.showModal();
    cancel.current?.focus();
    return () => element.close();
  }, [confirming]);

  function dismiss() {
    dialog.current?.close();
    setConfirming(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function confirm() {
    dismiss();
    const cleared = onClearProgress();
    setMessage(cleared
      ? 'Your Cyber Basics progress and settings have been cleared in this browser.'
      : 'Progress reset for this visit. Your browser blocked access to saved settings.');
    // The library can change height when switching out of one-at-a-time mode.
    requestAnimationFrame(() => trigger.current?.scrollIntoView({ block: 'center', behavior: 'instant' }));
  }

  return (
    <div className="clear-progress">
      <button type="button" className="clear-trigger" ref={trigger} aria-haspopup="dialog"
        onClick={() => { setMessage(''); setConfirming(true); }}>
        <RotateCcw size={18} aria-hidden="true" /> Clear my saved progress
      </button>
      <div role="status" className="clear-result">
        {message && <><CheckCircle2 aria-hidden="true" size={18} />{message}</>}
      </div>
      {confirming && (
        <dialog className="reset-dialog" ref={dialog} aria-labelledby="reset-heading"
          aria-describedby="reset-description" onCancel={(event) => { event.preventDefault(); dismiss(); }}
          onClick={(event) => { if (event.target === dialog.current) dismiss(); }}>
          <div className="reset-content">
            <button type="button" className="round close" aria-label="Close" onClick={dismiss}><X /></button>
            <span className="reset-symbol"><RotateCcw aria-hidden="true" size={25} /></span>
            <h2 id="reset-heading">Clear your saved progress?</h2>
            <div id="reset-description">
              <p>This removes your watched ticks and resets your viewing path, banner sizes, narration,
                captions and playback speed. It also clears your current checklist.</p>
              <p>Only Cyber Basics in this browser will change. <strong>You can’t undo this.</strong></p>
            </div>
            <div className="reset-actions">
              <button type="button" ref={cancel} onClick={dismiss}>Cancel</button>
              <button type="button" className="reset-confirm" onClick={confirm}>Clear progress</button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}

export function SiteFooter({ onClearProgress }: Partial<ResetProps>) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Brand />
        <p>Everyday online safety, explained.</p>
        <a className="back-top" href="#top">Back to top <ArrowUp size={18} aria-hidden="true" /></a>
      </div>
      <div className="wrap footer-links">
        <nav aria-label="Site information">
          {sections.map(({ id, label }) => <a key={id} href={'?info#' + id}>{label}</a>)}
        </nav>
        {onClearProgress && <ClearProgress onClearProgress={onClearProgress} />}
      </div>
    </footer>
  );
}

function DownloadFiles({ slug }: { slug: Slug }) {
  const [aussie, setAussie] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'failed'>('idle');
  const pending = useRef<AbortController | null>(null);
  const filename = 'Cyber-Basics-' + slug + (aussie ? '-aussie' : '');
  useEffect(() => () => pending.current?.abort(), [slug, aussie]);

  async function download() {
    const controller = new AbortController();
    pending.current = controller;
    setStatus('loading');
    try {
      const blob = await australianVideo(slug, 'mp4', controller.signal);
      if (controller.signal.aborted) return;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename + '.mp4';
      link.click();
      // Allow the browser time to start saving the file.
      window.setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      setStatus('idle');
    } catch {
      if (!controller.signal.aborted) setStatus('failed');
    }
  }

  return (
    <>
      {aussieOnly(slug) ? (
        <p>This video is available with Australian narration only.</p>
      ) : (
        <label className="download-voice">
          <input type="checkbox" checked={aussie} onChange={(e) => {
            setAussie(e.target.checked);
            setStatus('idle');
          }} />
          Use Aussie narration for this download
        </label>
      )}
      <div className="download-files">
        {aussie ? (
          <button type="button" disabled={status === 'loading'} onClick={download}>
            <Download size={18} aria-hidden="true" />
            {status === 'loading' ? 'Preparing video…' : 'Aussie video (MP4)'}
          </button>
        ) : (
          <a href={'./videos/' + slug + '.mp4'} download={filename + '.mp4'}>
            <Download size={18} aria-hidden="true" /> Video (MP4)
          </a>
        )}
        <a href={captionFile(slug, aussie)} download={filename + '.vtt'}>
          <Download size={18} aria-hidden="true" /> English captions (VTT)
        </a>
      </div>
      {status === 'failed' && <p role="alert">We couldn’t load the Aussie recording. Try again or untick the box for the original.</p>}
    </>
  );
}

function EducationalDownloads() {
  const [selection, setSelection] = useState('');
  const episode = videos.find((item) => item.slug === selection);
  return (
    <details className="teaching-download">
      <summary>Download a video for teaching</summary>
      <label htmlFor="download-episode">Choose a video</label>
      <select id="download-episode" value={selection} onChange={(e) => setSelection(e.target.value)}>
        <option value="">Select an episode…</option>
        {videos.map((item) => (
          <option key={item.slug} value={item.slug}>{episodeLabel(item)} · {item.title}</option>
        ))}
      </select>
      {episode && <DownloadFiles key={episode.slug} slug={episode.slug} />}
    </details>
  );
}

export function SiteInfo() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    document.title = 'About us, privacy and terms of use · Cyber Basics';
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
    function update() { setHash(location.hash); }
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const current = ['#privacy', '#terms'].includes(hash) ? hash : '#about';

  return (
    <>
      <div id="top" />
      <header className="site-info-header">
        <nav className="wrap" aria-label="Main">
          <Brand />
          <a href="./" className="back-library"><ArrowLeft size={19} aria-hidden="true" /> Back to videos</a>
        </nav>
      </header>
      <main className="wrap site-info">
        <aside>
          <nav aria-label="On this page">
            {sections.map(({ id, label, icon: Icon }) => (
              <a key={id} href={'#' + id} aria-current={current === '#' + id ? 'location' : undefined}>
                <Icon aria-hidden="true" size={21} />{label}
              </a>
            ))}
          </nav>
          <div className="updated">Updated <time dateTime="2026-12-28">28 December 2026</time></div>
        </aside>
        <div className="info-sections">
          <section id="about" aria-labelledby="about-heading">
            <div className="intro-copy">
              <div>
                <h1 id="about-heading">About us</h1>
                <p>Cyber Basics is an independent Australian project. We make short videos to explain
                  why online safety advice matters and how to put it into practice.</p>
              </div>
              <img src="./art/sam.svg" width={128} height={128} alt="" />
            </div>
            <h3>How we tell the stories</h3>
            <p>Sam and Margaret are fictional. Our <a href="./#real-stories">Real Stories</a> are animated
              retellings of published reports. We sometimes simplify events or recreate dialogue and
              images. Each story links to the original report.</p>
            <p>We use AI-generated narration. The voices you hear are created for the videos and
              don’t belong to the people in the reports.</p>
            <h3 id="guidance">When to get help</h3>
            <p>These videos offer general guidance. Apps and scams change, and your situation may
              need a different response. Check the latest advice from your bank, service provider or
              the relevant Australian authority.</p>
            <div className="info-callout urgent">
              <LifeBuoy aria-hidden="true" size={26} />
              <div>
                <strong>Sent money or shared banking details?</strong>
                <p>Contact your bank immediately using its official app or the number on your card.
                  Cyber Basics can’t recover money, unlock accounts or take scam reports.</p>
                <a href="./#resources">Find help in Australia <ArrowUpRight aria-hidden="true" size={17} /></a>
              </div>
            </div>
            <h3>Spotted a mistake?</h3>
            <p>You can <a href="https://github.com/garthheff/cyber-basics/issues/new">suggest a correction on GitHub</a>.
              Include the episode title and the time of the error. <strong>Posts are public.</strong> Leave
              out names, account details, screenshots and anything private.</p>
          </section>

          <section id="privacy" aria-labelledby="privacy-heading">
            <h2 id="privacy-heading">Privacy</h2>
            <p>You can watch without an account. We don’t ask for your personal details, use advertising
              or analytics trackers, or send your checklist answers to a server.</p>
            <h3>What stays in this browser</h3>
            <ul>
              <li><strong>Between visits</strong> we save which videos you’ve watched, your viewing mode,
                narration choice, playback speed and caption setting.</li>
              <li><strong>For this visit</strong> your checklist answers stay on the page.
                Reloading the page clears them.</li>
            </ul>
            <div className="info-callout settings">
              <ShieldCheck size={26} aria-hidden="true" />
              <div>
                <strong>Using a shared device?</strong>
                <p>Someone using the same browser profile can see your progress. You can clear it here
                  without affecting other websites. Your browsing history is separate.</p>
                <ClearProgress onClearProgress={clearSavedProgress} />
              </div>
            </div>
            <h3>What the website host receives</h3>
            <p>GitHub Pages delivers the site and its videos. GitHub logs your IP address for security,
              even if you don’t have a GitHub account. See <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection">how Pages handles visits</a> and
              the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>.</p>
            <p>Other websites have their own privacy practices and terms. Linking to a product, creator
              or organisation doesn’t imply a partnership or endorsement.</p>
          </section>

          <section id="terms" aria-labelledby="terms-heading">
            <h2 id="terms-heading">Terms of use</h2>
            <p className="terms-lead"><strong>Cyber Basics videos are free to use for non-commercial
              educational purposes.</strong></p>
            <h3>What you can do</h3>
            <p>You can show, download and share our videos to help others learn. For example, a teacher
              can play an episode in class, a library can use it in a free workshop, and a family can
              share a copy at home.</p>
            <p>Please keep the Cyber Basics credit and include a link to the episode so people can
              find the sources, captions and any updates. In the video player, choose{' '}
              <strong>Show details</strong> and then <strong>Copy link</strong>.</p>
            <h3>Commercial use is not permitted</h3>
            <p>You can’t sell the videos, include them in a paid course or subscription, or use them
              to advertise a business, product or service.</p>
            <EducationalDownloads />
            <h3>Other people’s work</h3>
            <p>This permission applies to the material we own. Source reports, logos and other
              third-party material remain subject to their owners’ rights. Check the relevant permissions
              before reusing those materials separately.</p>
            <p>Nothing here limits rights you have under Australian law.
              See the <a href="./third-party-notices.txt">software and font licences</a> for the
              components used to build the site.</p>
          </section>
          <a className="back-library" href="./"><ArrowLeft size={19} aria-hidden="true" /> Back to videos</a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
