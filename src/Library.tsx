import { useEffect, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { ArrowUp, ArrowUpRight, Clock3, LifeBuoy, Play, Search, X } from 'lucide-react';
import { Cover } from './Covers';
import { FeatureArt } from './FeatureArt';
import Player from './Player';
import { clock, episodeNumber, featured, linkedVideo, topics, videos, watchURL } from './videos';
import type { Episode, Topic } from './videos';
import '@fontsource-variable/dm-sans/index.css';
import './library.css';

function Info({ name, close }: { name: 'help' | 'about'; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className="info"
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
              You’ve probably heard the advice to use a different password for every website. But how
              could a leak at an online shop put your email at risk?
            </p>
            <p>
              I created Cyber Basics to show <b>why</b> everyday advice matters and <b>how</b> to put
              it into practice. Follow Sam and his mum, Margaret, as they deal with situations you
              might recognise.
            </p>
            <p>
              Each short animation has narration, English captions and a transcript. You can pause,
              replay or jump straight to the part you need.
            </p>
            <p className="fine">
              The stories are fictional and offer general guidance. You won’t need to sign in or enter
              any personal information.
            </p>
          </>
        ) : (
          <>
            <LifeBuoy size={44} strokeWidth={2.2} />
            <h2 id="info-title">Worried about a scam?</h2>
            <p>
              <b>Stop contact.</b> Hang up or stop replying. Use a number you already trust to check
              with the person or organisation.
            </p>
            <p>
              <b>Sent money or shared bank details?</b> Call your bank immediately using the number on
              your card. Ask if they can stop the payment.
            </p>
            <p>
              <b>Gave someone control of your device?</b> Disconnect it from the internet. Use a
              different, trusted device to get help and secure your accounts.
            </p>
            <p>
              <b>Shared a password?</b> Change it through the official website or app, including
              anywhere else you used it. Sign out of other sessions.
            </p>
            <h3>Australian support</h3>
            <a
              href="https://www.scamwatch.gov.au/stop-check-protect/what-to-do-if-youve-been-scammed"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get recovery advice from Scamwatch <ArrowUpRight />
            </a>
            <a
              href="https://www.cyber.gov.au/submit-a-report"
              target="_blank"
              rel="noopener noreferrer"
            >
              Report cybercrime to the Australian Cyber Security Centre <ArrowUpRight />
            </a>
          </>
        )}
        <button className="watch done" onClick={close}>
          Done
        </button>
      </div>
    </dialog>
  );
}

function PlayLink({
  video,
  open,
  children,
  className,
}: {
  video: Episode;
  open: (video: Episode) => void;
  children: ReactNode;
  className: string;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || event.button !== 0)
      return;
    event.preventDefault();
    open(video);
  }
  return (
    <a
      href={watchURL(video)}
      className={className}
      onClick={handleClick}
      aria-label={`Watch episode ${episodeNumber(video)}, ${video.title} (${clock(video.duration)})`}
    >
      {children}
    </a>
  );
}

function Brand() {
  return (
    <a href="./" className="brand">
      <img src="./shield.svg" width={40} height={43} alt="" />
      Cyber Basics
    </a>
  );
}

function Feature({ open }: { open: (video: Episode) => void }) {
  return (
    <section className="feature" aria-labelledby="featured-title">
      <div className="feature-copy">
        <div className="eyebrow">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="m12 0 3.5 7.8L24 9l-6.3 6 1.8 8.5L12 19l-7.5 4.5L6.3 15 0 9l8.5-1.2Z" />
          </svg>
          Start here · Episode 1
        </div>
        <h1 id="featured-title">
          What makes a<br />
          password{' '}
          <span>
            strong?
            <svg aria-hidden="true" viewBox="0 0 280 19" preserveAspectRatio="none">
              <path
                d="M4 14Q106 -4 274 10"
                fill="none"
                stroke="#ffda53"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p>{featured.description}</p>
        <div className="feature-actions">
          <PlayLink className="watch" video={featured} open={open}>
            <Play fill="currentColor" size={21} /> Watch video
          </PlayLink>
          <span>
            <Clock3 size={19} /> {clock(featured.duration)}
          </span>
        </div>
      </div>
      <div className="feature-picture">
        <FeatureArt />
      </div>
    </section>
  );
}

export default function Library() {
  const [page, setPage] = useState<{ video: Episode | undefined; play: boolean }>(() => ({
    video: linkedVideo(),
    play: false,
  }));
  const [info, setInfo] = useState<'help' | 'about'>();
  const [topic, setTopic] = useState<Topic>('All videos');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const results = videos.filter((video) => {
    if (topic !== 'All videos' && video.topic !== topic) return false;
    const label = [video.title, video.description, video.topic, video.keywords]
      .join(' ')
      .toLowerCase();
    return query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .every((word) => label.includes(word));
  });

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
    if (!page.video) opener.current?.focus({ preventScroll: true });
  }, [page.video]);
  useEffect(() => {
    if (search) searchRef.current?.focus();
  }, [search]);

  function openVideo(video: Episode) {
    opener.current = document.activeElement as HTMLElement;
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
  function toggleSearch() {
    if (search) {
      setQuery('');
      searchButton.current?.focus();
    }
    setSearch(!search);
  }
  return (
    <>
      <a className="skip" href="#videos">
        Skip to video library
      </a>
      <header id="top">
        <nav className="wrap" aria-label="Main">
          <Brand />
          <a className="nav-library" href="#videos">
            Video library
          </a>
          <button className="about" onClick={() => setInfo('about')}>
            About
          </button>
          <button className="help" onClick={() => setInfo('help')}>
            <LifeBuoy size={20} />
            Get help
          </button>
        </nav>
      </header>
      <main className="wrap">
        <Feature open={openVideo} />
        <section id="videos" aria-labelledby="videos-title">
          <div className="library-head">
            <h2 id="videos-title">Video library</h2>
            <div className="filters" role="group" aria-label="Filter videos by topic">
              {topics.map((label) => (
                <button
                  key={label}
                  aria-label={label}
                  aria-pressed={label === topic}
                  onClick={() => setTopic(label)}
                >
                  {label === 'All videos' ? (
                    <>
                      All<span> videos</span>
                    </>
                  ) : label === 'Privacy & security' ? (
                    <>
                      Privacy<span> &amp; security</span>
                    </>
                  ) : (
                    label
                  )}
                </button>
              ))}
            </div>
            <button
              className="round search-toggle"
              ref={searchButton}
              onClick={toggleSearch}
              aria-expanded={search}
              aria-label={search ? 'Close search' : 'Search videos'}
            >
              {search ? <X /> : <Search />}
            </button>
          </div>
          {search && (
            <div className="search">
              <Search aria-hidden="true" />
              <input
                aria-label="Search videos"
                placeholder="Search videos"
                type="search"
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    event.preventDefault();
                    toggleSearch();
                  }
                }}
              />
            </div>
          )}
          <span className="sr-only" role="status">
            {results.length} videos found
          </span>
          <div className="cards">
            {results.map((video) => (
              <article key={video.slug}>
                <PlayLink className="tile" video={video} open={openVideo}>
                  <div className="thumbnail" style={{ backgroundColor: video.color }}>
                    <Cover slug={video.slug} />
                    <span className="play-icon">
                      <Play fill="currentColor" size={20} />
                    </span>
                    <span className="time">{clock(video.duration)}</span>
                  </div>
                  <span className="episode-number">Episode {episodeNumber(video)}</span>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </PlayLink>
              </article>
            ))}
          </div>
          {!results.length && (
            <div className="empty">
              <h3>No videos found</h3>
              <p>Try a different word or choose another topic.</p>
              <button
                className="watch"
                onClick={() => {
                  setTopic('All videos');
                  setQuery('');
                }}
              >
                Show all videos
              </button>
            </div>
          )}
        </section>
      </main>
      <footer>
        <div className="wrap">
          <Brand />
          <p>Everyday online safety, explained.</p>
          <a href="#top">
            Back to top <ArrowUp size={18} />
          </a>
        </div>
      </footer>
      {info && <Info name={info} close={() => setInfo(undefined)} />}
      {page.video && (
        <Player
          key={page.video.slug}
          video={page.video}
          play={page.play}
          close={closeVideo}
          next={playNext}
        />
      )}
    </>
  );
}
