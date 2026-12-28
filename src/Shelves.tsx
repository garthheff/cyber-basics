import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Square,
  CircleCheck,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Gamepad2,
  Menu,
  Newspaper,
  Play,
  Route,
  RotateCcw,
  Star,
  X,
  type LucideIcon,
} from 'lucide-react';
import { Cover } from './Covers';
import { FeatureArt } from './FeatureArt';
import { learningGuide } from './LearningLinks';
import SafetyChecklist from './SafetyChecklist';
import {
  lessons,
  stories,
  youth,
  learnMore,
  episodeLabel,
  clock,
  watchURL,
  type Episode,
  type Slug,
} from './videos';
import './shelves.css';

type Controls = {
  watched: ReadonlySet<Slug>;
  mark: (slug: Slug, state: boolean) => void;
  play: (video: Episode, element: HTMLAnchorElement) => void;
};
type ShelfInfo = {
  id: string;
  title: string;
  history: string;
  episodes: Episode[];
  icon: LucideIcon;
};
const groups: ShelfInfo[] = [
  { id: 'videos', title: 'Lessons', history: 'Watched lessons', episodes: lessons, icon: BookOpen },
  {
    id: 'real-stories',
    title: 'Real Stories',
    history: 'Watched stories',
    episodes: stories,
    icon: Newspaper,
  },
  { id: 'kids-teens', title: 'Kids & teens', history: 'Watched youth videos', episodes: youth, icon: Gamepad2 },
  { id: 'learn-more', title: 'Learn more', history: 'Watched videos', episodes: learnMore, icon: Compass },
];
const jump = () => location.hash.slice(1);

export function ShelfNav({ onAbout }: { onAbout: () => void }) {
  const [menu, setMenu] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    function outside(e: Event) {
      if (!container.current?.contains(e.target as Node)) setMenu(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenu(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [menu]);
  return (
    <div className="shelf-navigation" ref={container}>
      <button
        className="jump-toggle"
        aria-label="Browse sections"
        ref={toggle}
        aria-expanded={menu}
        aria-controls="shelf-jumps"
        onClick={() => setMenu(!menu)}
      >
        {menu ? <X /> : <Menu />}
      </button>
      <div id="shelf-jumps" data-open={menu} onClick={() => setMenu(false)}>
        {groups.map(({ id, title }) => (
          <a key={id} href={'#' + id}>
            {title}
          </a>
        ))}
        <a href="#guides">Resources</a>
        <button onClick={onAbout}>About</button>
      </div>
    </div>
  );
}

function playFromLink(e: MouseEvent<HTMLAnchorElement>, v: Episode, play: Controls['play']) {
  if (e.ctrlKey || e.altKey || e.shiftKey || e.metaKey || e.button !== 0) return;
  e.preventDefault();
  play(v, e.currentTarget);
}

function Spotlight({ v, play, started }: { v: Episode; play: Controls['play']; started: boolean }) {
  const first = v === lessons[0] && !started;
  const host = [
    'help',
    'scam-help',
    'breach-response',
    'bank-callback',
    'family-message',
    'mygov-warning',
    'unexpected-deposit',
    'app-permissions',
    'safe-apps',
    'device-safety',
  ].includes(v.slug)
    ? 'margaret'
    : 'sam-laptop';
  return (
    <a className="spotlight" href={watchURL(v)} onClick={(e) => playFromLink(e, v, play)}>
      <div className="spot-art" aria-hidden="true">
        {v === lessons[0] ? (
          <FeatureArt />
        ) : (
          <>
            <img className="spot-host" src={'./art/' + host + '.svg'} alt="" />
            <span className="spot-sticker" style={{ backgroundColor: v.color }}>
              <Cover slug={v.slug} />
            </span>
          </>
        )}
      </div>
      <div className="spot-copy">
        <div className="spot-meta">
          <span>
            <Star size={15} fill="currentColor" aria-hidden="true" />
            {first ? 'Start here' : 'Watch next'}
          </span>
          <b>{episodeLabel(v)}</b>
        </div>
        <h2>{v.title}</h2>
        <p>{v.description}</p>
      </div>
      <span className="spot-cta">
        <Play size={16} fill="currentColor" aria-hidden="true" />
        Watch<span className="spot-length">{clock(v.duration)}</span>
      </span>
    </a>
  );
}

function ShelfCard({
  v,
  done,
  play,
  update,
}: {
  v: Episode;
  done: boolean;
  play: Controls['play'];
  update: (v: Episode, done: boolean, button: HTMLButtonElement) => void;
}) {
  return (
    <article className="rack-card">
      <a
        className="rack-link"
        href={watchURL(v)}
        onClick={(e) => playFromLink(e, v, play)}
        aria-label={
          (done ? 'Replay ' : 'Watch ') + episodeLabel(v) + ', ' + v.title + ' (' + clock(v.duration) + ')'
        }
      >
        <div className="rack-thumb" style={{ backgroundColor: v.color }}>
          <Cover slug={v.slug} />
          <span className="rack-play">
            {done ? <RotateCcw size={17} /> : <Play size={15} fill="currentColor" />}
          </span>
          <span className="rack-duration">{clock(v.duration)}</span>
        </div>
        <div className="rack-number">{episodeLabel(v)}</div>
        <h3>{v.title}</h3>
      </a>
      <button
        className="rack-tick"
        aria-label={(done ? 'Mark unwatched, ' : 'Mark watched, ') + v.title}
        title={done ? 'Mark unwatched' : 'Mark watched'}
        aria-pressed={done}
        onClick={(e) => update(v, !done, e.currentTarget)}
      >
        <span>
          {done ? (
            'Undo'
          ) : (
            <>
              <span className="long-action">Mark watched</span>
              <span className="short-action">Seen</span>
            </>
          )}
        </span>
        {done ? (
          <CircleCheck size={20} strokeWidth={2.25} fill="#a8f0d3" />
        ) : (
          <Square size={18} strokeWidth={1.75} />
        )}
      </button>
      {v.source && (
        <a
          className="rack-credit"
          href={v.source.url}
          target="_blank"
          rel="noreferrer"
          aria-label={'Source for ' + v.title + ' — ' + v.source.publisher}
        >
          {v.source.publisher} <ArrowUpRight size={14} />
        </a>
      )}
    </article>
  );
}

function usePageLength() {
  const count = () => (matchMedia('(min-width: 641px) and (max-width: 935px)').matches ? 3 : 4);
  const [size, setSize] = useState(count);
  useEffect(() => {
    const resize = () => setSize(count());
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  return size;
}

function Shelf({
  group,
  available,
  watched,
  play,
  mark,
}: Controls & { group: ShelfInfo; available: Episode[] }) {
  const { id, title, history, icon: Icon } = group;
  const pending = available.filter((v) => !watched.has(v.slug));
  const completed = available.filter((v) => watched.has(v.slug));
  const size = usePageLength();
  const [start, setStart] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [showHistory, setHistory] = useState(false);
  const [message, say] = useState('');
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const historyButton = useRef<HTMLButtonElement>(null);
  const last = Math.max(0, Math.floor((pending.length - 1) / size) * size);
  const pos = Math.min(last, Math.floor(start / size) * size);
  const open = completed.length > 0 && showHistory;
  const canExpand = available.length > size && pending.length > 0;
  const all = canExpand && expanded;
  const visible = all ? pending : pending.slice(pos, pos + size);
  const step = (forward: boolean) => setStart(Math.max(0, Math.min(last, pos + (forward ? size : -size))));
  useEffect(() => {
    if (start !== pos) setStart(pos);
  }, [start, pos]);
  const resetFocus = () => {
    const h = heading.current;
    h?.focus({ preventScroll: true });
    h?.closest('section')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  function expand(next: boolean, fromBottom = false) {
    setExpanded(next);
    setHistory(next);
    if (!next && fromBottom) requestAnimationFrame(resetFocus);
  }
  function update(v: Episode, state: boolean, button: HTMLButtonElement) {
    const keyboard = button.matches(':focus-visible');
    const i = Array.from(button.closest('[data-items]')!.querySelectorAll('button')).indexOf(button);
    if (!state)
      setStart(
        Math.floor(pending.filter((a) => available.indexOf(a) < available.indexOf(v)).length / size) * size,
      );
    if (state && expanded) setHistory(true);
    mark(v.slug, state);
    say(v.title + ' ' + (state ? 'Moved to ' + history + '.' : 'Returned to ' + title + '.'));
    if (keyboard)
      requestAnimationFrame(() => {
        const buttons = heading.current
          ?.closest('section')
          ?.querySelectorAll<HTMLButtonElement>(
            '[data-items="' + (state ? 'remaining' : 'watched') + '"] .rack-tick',
          );
        (buttons?.[i] ?? buttons?.[buttons.length - 1] ?? historyButton.current ?? heading.current)?.focus();
      });
  }
  function grid(vs: Episode[], done = false) {
    return (
      <div
        className="rack-grid"
        data-items={done ? 'watched' : 'remaining'}
        onTouchStart={(e) => {
          swipe.current =
            !all && !done && e.touches.length === 1
              ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
              : null;
        }}
        onTouchEnd={(e) => {
          const from = swipe.current;
          if (!from || done || all) return;
          const dx = e.changedTouches[0].clientX - from.x,
            dy = e.changedTouches[0].clientY - from.y;
          if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.65) step(dx < 0);
          swipe.current = null;
        }}
        onTouchCancel={() => (swipe.current = null)}
      >
        {vs.map((v) => (
          <ShelfCard key={v.slug} v={v} done={done} play={play} update={update} />
        ))}
      </div>
    );
  }
  if (!available.length) return null;
  return (
    <section id={id} className="rack" aria-labelledby={id + '-heading'}>
      <div className="rack-heading">
        <h2 ref={heading} tabIndex={-1} id={id + '-heading'}>
          <Icon size={26} aria-hidden="true" />
          {title}
          <span>
            {pending.length || 'All watched'}
            {!!completed.length && !!pending.length && <em> left</em>}
          </span>
        </h2>
        {canExpand && (
          <div className="rack-navigation">
            <button
              className="rack-toggle"
              aria-expanded={all}
              aria-controls={id + '-content'}
              onClick={() => expand(!all)}
            >
              {all ? 'Show fewer' : 'See all'}
              {all ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {!all && pending.length > size && (
              <>
                <button
                  className="rack-arrow"
                  disabled={pos === 0}
                  aria-label={'Previous ' + title.toLowerCase()}
                  onClick={() => step(false)}
                >
                  <ChevronLeft />
                </button>
                <button
                  className="rack-arrow"
                  disabled={pos >= last}
                  aria-label={'Next ' + title.toLowerCase()}
                  onClick={() => step(true)}
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
        )}
      </div>
      <div id={id + '-content'}>
        <span className="sr-only" role="status">
          {pending.length
            ? 'Showing ' +
              (all ? 1 : pos + 1) +
              ' to ' +
              (all ? pending.length : pos + visible.length) +
              ' of ' +
              pending.length +
              ' in ' +
              title +
              '. '
            : ''}
          {message}
        </span>
        {grid(visible)}
        {!!completed.length && (
          <div className="rack-archive" data-open={open}>
            <button
              className="archive-head"
              ref={historyButton}
              aria-expanded={open}
              aria-controls={id + '-history'}
              onClick={() => setHistory(!open)}
            >
              <span className="archive-check">
                <Check strokeWidth={3} size={17} />
              </span>
              <strong>{history}</strong>
              <span className="archive-progress">
                <span style={{ width: (completed.length / available.length) * 100 + '%' }} />
              </span>
              <span className="archive-count">
                {completed.length} of {available.length}
              </span>
              {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            <div hidden={!open} id={id + '-history'}>
              {open && grid(completed, true)}
              {open && !all && completed.length > size && (
                <button
                  className="rack-fold"
                  onClick={() => {
                    setHistory(false);
                    requestAnimationFrame(() => {
                      historyButton.current?.focus({ preventScroll: true });
                      historyButton.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
                    });
                  }}
                >
                  Hide watched <ChevronUp size={18} />
                </button>
              )}
            </div>
          </div>
        )}
        {all && (
          <button className="rack-fold" onClick={() => expand(false, true)}>
            Show fewer <ChevronUp size={18} />
          </button>
        )}
      </div>
    </section>
  );
}

function GuideLinks({ resources }: { resources: ReactNode }) {
  return (
    <div className="shelf-guides" id="guides">
      <details>
        <summary>
          <GraduationCap /> Podcasts, talks and more videos <ChevronDown />
        </summary>
        <div className="guide-columns">
          {learnMore.map((v) => {
            const { label, links } = learningGuide(v);
            return (
              <div key={v.slug} id={v.slug === 'learn-more' ? 'creator-links' : v.slug}>
                <h3>{label}</h3>
                {links.map(({ url, title, description }) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer">
                    <b>
                      {title} <ArrowUpRight size={16} />
                    </b>
                    <p>{description}</p>
                  </a>
                ))}
              </div>
            );
          })}
        </div>
      </details>
      {resources}
    </div>
  );
}

export function Shelves({
  items,
  watched,
  mark,
  play,
  recommended,
  enterPath,
  checklistOpen,
  setChecklistOpen,
  checked,
  setChecked,
  children,
}: Controls & {
  items: Episode[];
  recommended?: Episode;
  enterPath: () => void;
  checklistOpen: boolean;
  setChecklistOpen: (v: boolean) => void;
  checked: string[];
  setChecked: (v: string[]) => void;
  children: ReactNode;
}) {
  const hasFilter = checked.length > 0;
  useEffect(() => {
    function showShelf() {
      const id = jump();
      if (!hasFilter || !groups.some((g) => g.id === id) || document.getElementById(id)) return;
      setChecked([]);
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' }),
      );
    }
    window.addEventListener('hashchange', showShelf);
    return () => window.removeEventListener('hashchange', showShelf);
  }, [hasFilter, setChecked]);
  const [resetKey, reset] = useState(0);
  function updateChecklist(answers: string[]) {
    setChecked(answers);
    reset((k) => k + 1);
  }
  return (
    <>
      <div className="shelf-intro">
        <h1>Video library</h1>
        <div className="shelf-tools">
          <button onClick={enterPath}>
            <Route size={19} />
            One at a time
          </button>
          <button
            onClick={() => setChecklistOpen(!checklistOpen)}
            aria-expanded={checklistOpen}
            aria-controls="shelf-checklist"
          >
            <ClipboardCheck size={19} />
            Safety checklist{hasFilter ? ' (' + checked.length + ')' : ''}
          </button>
        </div>
      </div>
      <div id="shelf-checklist" hidden={!checklistOpen}>
        <SafetyChecklist
          expanded={checklistOpen}
          setExpanded={setChecklistOpen}
          checked={checked}
          count={items.length}
          active={hasFilter}
          onChange={updateChecklist}
        />
      </div>
      {hasFilter && !checklistOpen && (
        <div className="shelf-filter">
          Showing {items.length} videos from your checklist.
          <button onClick={() => updateChecklist([])}>
            Clear ticks <X size={16} />
          </button>
        </div>
      )}
      {recommended ? (
        <Spotlight v={recommended} play={play} started={watched.size > 0 || hasFilter} />
      ) : (
        <div className="shelf-all-done">
          <CircleCheck />{' '}
          {hasFilter
            ? 'You’re up to date with your checklist.'
            : 'You’ve watched every video. Choose one below to watch again.'}
        </div>
      )}
      {groups.map((group) => (
        <Shelf
          key={group.id + resetKey}
          group={group}
          available={group.episodes.filter((v) => items.includes(v))}
          watched={watched}
          mark={mark}
          play={play}
        />
      ))}
      <GuideLinks resources={children} />
    </>
  );
}
