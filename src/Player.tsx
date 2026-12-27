import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Captions,
  Check,
  ChevronDown,
  Link2,
  ListChecks,
  Mail,
  Mic,
  PanelRightClose,
  PanelRightOpen,
  Play,
  Share2,
  X,
} from 'lucide-react';
import { Cover } from './Covers';
import { learningGuide } from './LearningLinks';
import { captionFile, mp4Type, useNarration, webmType } from './narration';
import type { usePlaybackPreferences } from './playback';
import { StoryCredit } from './StoryCredit';
import {
  clock,
  episodeLabel,
  getChapters,
  isLearnMore,
  recommendedVideo,
  seriesFor,
  watchURL,
} from './videos';
import type { Episode } from './videos';
import './player.css';

type Cue = { time: number; text: string };

function usePlaybackBar(player: RefObject<HTMLVideoElement | null>) {
  const bar = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);
  const nearBottom = useRef(false);
  const [hidden, setHidden] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  const touch = useRef(!hidden);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function hideLater(delay = 2500) {
    window.clearTimeout(timer.current);
    if (nearBottom.current || (touch.current && player.current?.paused)) return;
    timer.current = window.setTimeout(() => {
      const active = document.activeElement;
      if (
        active &&
        bar.current?.contains(active) &&
        (active.matches(':focus-visible') || (CSS.supports('selector(:open)') && active.matches(':open')))
      )
        return;
      setHidden(true);
    }, delay);
  }

  function reveal() {
    setHidden(false);
    hideLater();
  }

  function leaveBottom() {
    if (!nearBottom.current) return;
    nearBottom.current = false;
    hideLater(650);
  }

  function pointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') {
      touch.current = true;
      nearBottom.current = false;
      if (event.type === 'pointerup') reveal();
      return;
    }
    if (event.buttons || !player.current) return;
    touch.current = false;
    // The video ends just above the extra settings when they're open.
    // Include both rows so travelling between them never closes the menu.
    const { bottom, height } = player.current.getBoundingClientRect();
    if (event.clientY < bottom - Math.min(76, height * 0.22)) {
      leaveBottom();
    } else if (!nearBottom.current) {
      nearBottom.current = true;
      reveal();
    }
  }

  function mediaChanged() {
    if (touch.current && player.current?.paused) reveal();
    else hideLater();
  }

  return { bar, hidden, pointer, leaveBottom, reveal, mediaChanged };
}

function SharePanel({
  title,
  link,
  copy,
  copyLink,
  close,
}: {
  title: string;
  link: string;
  copy: 'ready' | 'done' | 'manual';
  copyLink: () => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    return () => panel.close();
  }, []);
  useLayoutEffect(() => {
    if (copy === 'manual') {
      input.current?.focus();
      input.current?.select();
    }
  }, [copy]);

  return (
    <dialog
      className="share-panel"
      ref={dialog}
      aria-labelledby="share-heading"
      onCancel={close}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      <div>
        <button className="round close" aria-label="Close sharing" onClick={close}>
          <X size={20} />
        </button>
        <h2 id="share-heading">Share this video</h2>
        <p>{title}</p>
        <input
          ref={input}
          aria-label="Video link"
          className="manual-link"
          value={link}
          readOnly
          onFocus={(event) => event.target.select()}
          onClick={(event) => event.currentTarget.select()}
        />
        {copy === 'manual' && (
          <p className="copy-hint" role="status">
            Select Copy on your device to copy the highlighted link.
          </p>
        )}
        <div className="share-actions">
          <button onClick={copyLink}>
            {copy === 'done' ? <Check size={18} /> : <Link2 size={18} />}
            <span aria-live="polite">{copy === 'done' ? 'Copied' : 'Copy link'}</span>
          </button>
          <a
            href={
              'mailto:?subject=' +
              encodeURIComponent(title + ' · Cyber Basics') +
              '&body=' +
              encodeURIComponent(link)
            }
          >
            <Mail size={18} />
            Email link
          </a>
        </div>
      </div>
    </dialog>
  );
}

export default function Player({
  video,
  checklist,
  path,
  playback,
  play,
  watched,
  onWatchedChange,
  close,
  next,
}: {
  video: Episode;
  checklist?: Episode[];
  path?: { current?: Episode };
  playback: ReturnType<typeof usePlaybackPreferences>;
  play: boolean;
  watched: boolean;
  onWatchedChange: (watched: boolean) => void;
  close: () => void;
  next: (video: Episode) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const layout = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const settings = usePlaybackBar(player);
  const track = useRef<HTMLTrackElement>(null);
  const [time, setTime] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const DetailsIcon = detailsOpen ? PanelRightClose : PanelRightOpen;
  const [panel, setPanel] = useState<'Chapters' | 'Transcript' | null>(null);
  const position = checklist?.indexOf(video) ?? -1;
  const following = path
    ? path.current === video
      ? undefined
      : path.current
    : position < 0
      ? recommendedVideo(video)
      : checklist?.[position + 1];
  const nextLabel = path
    ? 'Next on your path'
    : position >= 0
      ? 'Next on your list'
      : video.source && following?.source
        ? 'Next story'
        : 'Recommended viewing';
  const guide = isLearnMore(video)
    ? learningGuide(video)
    : video.slug === 'mfa'
      ? { path: './#mfa-apps', label: 'MFA app setup guides' }
      : video.slug === 'password-safety' || video.slug === 'password-vaults'
        ? { path: './#password-managers', label: 'Password manager setup guides' }
        : undefined;
  const [cues, setCues] = useState<Cue[]>([]);
  const [started, setStarted] = useState(false);
  const { speed, setSpeed, captions: subtitles, setCaptions, aussie, setAussie } = playback;
  const voice = useNarration(player, video.slug, play, aussie);
  const captionsFile = captionFile(video.slug, voice.enabled);
  const [failed, setFailed] = useState(false);
  const [captionsFailed, setCaptionsFailed] = useState(false);
  const [copy, setCopy] = useState<'ready' | 'done' | 'manual'>('ready');
  const [shareOpen, setShareOpen] = useState(false);
  // Share the public episode URL, without any local preview or navigation state.
  const link = new URL(watchURL(video), 'https://garthheff.github.io/cyber-basics/').href;
  const base = './videos/' + video.slug;
  const rows =
    panel === 'Chapters'
      ? getChapters(video).map(({ start, title }) => ({ time: start, text: title }))
      : cues;

  // Apply preferences before play(), including when a new source starts loading.
  useLayoutEffect(() => {
    const media = player.current!;
    media.defaultPlaybackRate = speed;
    media.playbackRate = speed;
  }, [speed]);

  useLayoutEffect(() => {
    const text = track.current!.track;
    const show = subtitles ?? text.mode === 'showing';
    text.mode = show ? 'showing' : 'hidden';
  }, [subtitles, captionsFile, voice.loading]);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const media = player.current!;
    const captions = track.current!;
    modal.showModal();
    // A hidden track still loads its cues, which also supply the transcript.
    const read = () => {
      const data = Array.from(captions.track.cues ?? []) as VTTCue[];
      setCues(data.map((c) => ({ time: c.startTime, text: c.getCueAsHTML().textContent ?? '' })));
    };
    const unavailable = () => setCaptionsFailed(true);
    captions.addEventListener('load', read);
    captions.addEventListener('error', unavailable);
    if (captions.readyState === 2) read();
    const syncCaptions = () => {
      const showing = captions.track.mode === 'showing';
      // Loading a hidden transcript is not a choice to disable captions.
      setCaptions((current) => (current === undefined && !showing ? undefined : showing));
    };
    syncCaptions();
    media.textTracks.addEventListener('change', syncCaptions);
    return () => {
      media.textTracks.removeEventListener('change', syncCaptions);
      captions.removeEventListener('load', read);
      captions.removeEventListener('error', unavailable);
      media.pause();
      modal.close();
    };
  }, [setCaptions]);

  useLayoutEffect(() => {
    setCaptionsFailed(false);
    setCues([]);
  }, [captionsFile]);

  useEffect(() => {
    if (copy !== 'done') return;
    const id = window.setTimeout(() => setCopy('ready'), 2600);
    return () => clearTimeout(id);
  }, [copy]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopy('done');
    } catch {
      setCopy('manual');
      player.current?.pause();
      setShareOpen(true);
    }
  }
  async function shareVideo() {
    player.current?.pause();
    const data = { title: video.title + ' · Cyber Basics', url: link };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }
    setShareOpen(true);
  }
  const shareButtons = (
    <>
      <button className="copy-episode" onClick={copyLink}>
        {copy === 'done' ? <Check size={18} /> : <Link2 size={18} />}
        <span aria-live="polite">{copy === 'done' ? 'Copied' : 'Copy link'}</span>
      </button>
      <button className="share-episode" onClick={shareVideo}>
        <Share2 size={17} />
        Share
      </button>
    </>
  );
  const jump = (seconds: number) => {
    const el = player.current!;
    setTime(seconds);
    if (layout.current?.scrollTop) {
      el.focus({ preventScroll: true });
      layout.current.scrollTop = 0;
    }
    if (voice.loading) voice.changeDuringLoad(seconds);
    else {
      el.currentTime = seconds;
      void el.play().catch(() => {});
    }
  };
  const stop = () => {
    player.current?.pause();
    close();
  };
  const nextLink = following ? (
    <a
      className="next-video"
      href={watchURL(following)}
      aria-label={nextLabel + ', ' + following.title}
      title={following.title}
      onClick={(event) => {
        if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        next(following);
      }}
    >
      {detailsOpen ? (
        <>
          <span className="next-thumb" style={{ backgroundColor: following.color }}>
            <Cover slug={following.slug} />
          </span>
          <span>
            <span className="next-label">
              {nextLabel} · {clock(following.duration)}
            </span>
            {following.title}
          </span>
        </>
      ) : (
        <span className="recommendation">
          <span>{nextLabel === 'Recommended viewing' ? 'Recommended' : nextLabel}</span>
          {following.title}
        </span>
      )}
      <ArrowRight size={18} aria-hidden="true" />
    </a>
  ) : (
    <button className="next-video" onClick={stop}>
      <ListChecks size={19} aria-hidden="true" /> {path ? 'Back to your path' : 'Back to your list'}
    </button>
  );
  return (
    <>
      <dialog
        ref={dialog}
        className={detailsOpen ? 'viewer expanded' : 'viewer'}
        aria-label={video.title}
        onKeyDownCapture={settings.reveal}
        onCancel={stop}
        onClick={(e) => {
          if (e.target === dialog.current) stop();
        }}
      >
        <div className="viewer-toolbar">
          <button
            className="details-toggle"
            aria-expanded={detailsOpen}
            aria-controls="video-details"
            onClick={() => setDetailsOpen((open) => !open)}
          >
            <DetailsIcon size={19} aria-hidden="true" />
            {detailsOpen ? 'Hide details' : 'Show details'}
          </button>
          {!detailsOpen && nextLink}
          <button className="round close" aria-label="Close video" onClick={stop}>
            <X size={21} />
          </button>
        </div>
        <div className="viewer-layout" ref={layout}>
          <div
            className="player-column"
            data-settings={settings.hidden && !voice.loading && !failed ? 'hidden' : 'visible'}
            onPointerEnter={settings.pointer}
            onPointerMove={settings.pointer}
            onPointerUp={settings.pointer}
            onPointerLeave={settings.leaveBottom}
          >
            <div className="stage">
              <video
                ref={player}
                controls={!voice.loading}
                playsInline
                preload={play ? 'auto' : 'metadata'}
                poster={base + '.jpg'}
                aria-label={video.title}
                onPlaying={() => {
                  setStarted(true);
                  settings.mediaChanged();
                }}
                onPause={settings.mediaChanged}
                onSeeked={settings.mediaChanged}
                onEnded={() => {
                  settings.mediaChanged();
                  onWatchedChange(true);
                }}
                onRateChange={(event) => setSpeed(event.currentTarget.playbackRate)}
                onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
                onError={(event) => {
                  // React also reports a skipped MP4 source here, before WebM loads.
                  if (event.target !== event.currentTarget) return;
                  if (voice.enabled) voice.setUnavailable(true);
                  else setFailed(true);
                }}
              >
                {!voice.enabled && (
                  <>
                    <source src={base + '.mp4'} type={mp4Type} />
                    <source src={base + '.webm'} type={webmType} onError={() => setFailed(true)} />
                  </>
                )}
                <track ref={track} kind="captions" label="English" srcLang="en" src={captionsFile} />
              </video>
              {voice.loading && (
                <div className="preparing-voice" role="status">
                  Loading Aussie narration…
                </div>
              )}
              {!started && !failed && !voice.loading && (
                <button className="start-video" onClick={() => jump(player.current?.currentTime ?? 0)}>
                  <Play size={22} fill="currentColor" /> Play video
                </button>
              )}
              {failed && (
                <div className="failed">
                  This browser couldn’t play the video. <a href={base + '.mp4'}>Open the MP4</a> or read the
                  transcript.
                </div>
              )}
            </div>
            <div
              className="playback-controls"
              ref={settings.bar}
              role="group"
              aria-label="Playback settings"
              onFocus={settings.reveal}
              onBlur={settings.mediaChanged}
            >
              <button
                aria-pressed={subtitles ?? false}
                disabled={captionsFailed}
                onClick={() => setCaptions(!subtitles)}
              >
                <Captions size={21} aria-hidden="true" />
                Captions
              </button>
              <button
                className="mark-watched"
                aria-label="Mark watched"
                aria-pressed={watched}
                title={watched ? 'Mark as unwatched' : 'Mark as watched'}
                onClick={() => onWatchedChange(!watched)}
              >
                <span className="watched-circle" aria-hidden="true">
                  {watched && <Check size={14} strokeWidth={3.5} />}
                </span>
                {watched ? 'Watched' : 'Mark watched'}
              </button>
              <label>
                <span>Speed</span>
                <select
                  aria-label="Playback speed"
                  value={speed}
                  onChange={(e) => {
                    setSpeed(Number(e.target.value));
                    settings.reveal();
                  }}
                >
                  {Array.from(new Set([0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, speed])).map((rate) => (
                    <option key={rate} value={rate}>
                      {rate}×
                    </option>
                  ))}
                </select>
              </label>
              <div className="player-actions">
                {voice.fixed ? (
                  <span className="narration">
                    <Mic size={17} aria-hidden="true" /> Aussie narration only
                  </span>
                ) : (
                  <button
                    className="narration"
                    aria-label="Aussie narration"
                    aria-pressed={voice.enabled}
                    aria-busy={voice.loading}
                    onClick={() => {
                      setFailed(false);
                      voice.setUnavailable(false);
                      setAussie(!voice.enabled);
                    }}
                  >
                    <Mic size={17} aria-hidden="true" />
                    <span>{voice.unavailable ? 'Aussie unavailable' : 'Aussie narration'}</span>
                    {!voice.unavailable && <span className="voice-state">{voice.enabled ? 'On' : 'Off'}</span>}
                    <span className="voice-switch" aria-hidden="true" />
                  </button>
                )}
                {shareButtons}
              </div>
            </div>
          </div>
          <div id="video-details" className="viewer-details" hidden={!detailsOpen}>
            <div className="video-meta">
              {episodeLabel(video)}
              {!isLearnMore(video) && ` of ${seriesFor(video).length}`} <span>·</span> {clock(video.duration)}
            </div>
            <h2>{video.title}</h2>
            <p>{video.description}</p>
            <StoryCredit video={video} inPlayer onOpen={() => player.current?.pause()} />
            {guide && (
              <a
                className="manager-shortcut"
                href={guide.path}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => player.current?.pause()}
              >
                {guide.label}
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <div className="details-share">{shareButtons}</div>
            <div className="modes" role="group" aria-label="Video navigation">
              {(['Chapters', 'Transcript'] as const).map((label) => (
                <button
                  key={label}
                  aria-expanded={panel === label}
                  aria-controls={panel === label ? 'cue-list' : undefined}
                  onClick={() => setPanel((open) => (open === label ? null : label))}
                >
                  {label} <ChevronDown size={18} aria-hidden="true" />
                </button>
              ))}
            </div>
            {panel && (
              <div
                key={panel}
                id="cue-list"
                className="cue-list"
                tabIndex={0}
                role="region"
                aria-label={panel}
              >
                {panel === 'Transcript' && !rows.length && (
                  <p>
                    {captionsFailed
                      ? 'Captions could not be loaded. Try refreshing this page.'
                      : 'Loading transcript…'}
                  </p>
                )}
                {rows.map(({ time: start, text }, i) => (
                  <button
                    key={start}
                    className="cue"
                    aria-current={
                      time >= start && (!rows[i + 1] || time < rows[i + 1].time) ? 'true' : undefined
                    }
                    onClick={() => jump(start)}
                  >
                    <span>{clock(start)}</span>
                    {text}
                  </button>
                ))}
              </div>
            )}
            {detailsOpen && nextLink}
          </div>
        </div>
      </dialog>
      {shareOpen && (
        <SharePanel
          title={video.title}
          link={link}
          copy={copy}
          copyLink={copyLink}
          close={() => {
            setShareOpen(false);
            if (copy === 'manual') setCopy('ready');
          }}
        />
      )}
    </>
  );
}
