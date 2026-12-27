import { useEffect, useState } from 'react';
import { ArrowRight, Check, LayoutGrid, LockKeyhole, Route } from 'lucide-react';
import type { Slug } from './videos';
import type { Step } from './pathSteps';
import { pathKey } from './progress';
import './viewingPath.css';

export const librarySections = ['#videos', '#real-stories', '#kids-teens', '#learn-more', '#creator-links', '#australian-creators', '#guides', '#resources', '#password-managers', '#mfa-apps'];

export function useViewingPath() {
  const [guided, setGuided] = useState(() => {
    // Follow a link to a particular library section even if this browser prefers the path.
    if (librarySections.includes(location.hash)) return false;
    try {
      return localStorage.getItem(pathKey) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    // A same-tab bookmark can change just the hash without remounting the app.
    function followBookmark() {
      if (!guided || !librarySections.includes(location.hash)) return;
      setGuided(false);
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
    }
    window.addEventListener('hashchange', followBookmark);
    return () => window.removeEventListener('hashchange', followBookmark);
  }, [guided]);

  function changeView(enabled: boolean) {
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    setGuided(enabled);
    try {
      if (enabled) localStorage.setItem(pathKey, 'true');
      else localStorage.removeItem(pathKey);
    } catch {
      // The control still works for this visit if browser storage is blocked.
    }
  }

  return { guided, changeView, setGuided };
}

export function ViewSwitch({ guided, changeView }: { guided: boolean; changeView: (enabled: boolean) => void }) {
  return (
    <div className="path-controls">
      {guided && <span><Route size={23} aria-hidden="true" /> One video at a time</span>}
      <button onClick={() => changeView(!guided)}>
        {guided ? (
          <><LayoutGrid size={18} aria-hidden="true" /> Show full library</>
        ) : (
          <>
            <Route size={22} aria-hidden="true" />
            <span>
              <strong>Feeling overwhelmed?</strong>{' '}
              <span>Watch one video at a time <ArrowRight size={18} aria-hidden="true" /></span>
            </span>
          </>
        )}
      </button>
    </div>
  );
}

export function PathProgress({ step, watched }: { step: Step; watched: ReadonlySet<Slug> }) {
  return (
    <section className="path-progress" aria-labelledby="path-title">
      <div>
        <h2 id="path-title">{step.title}</h2>
        <p>
          Finish the video or select <strong>Mark watched</strong> to{' '}
          {step.lastInPath ? 'complete your path.' : step.lastInTopic ? 'unlock the next topic.' : 'unlock the next video.'}
        </p>
      </div>
      <ol aria-label="Steps in this topic">
        {step.steps.map(({ slug }, i) => {
          const done = watched.has(slug);
          const current = i === step.index;
          return (
            <li key={slug} className={done ? 'done' : ''} aria-current={current ? 'step' : undefined}>
              <span className="sr-only">Step {i + 1}, {done ? 'watched' : current ? 'ready to watch' : 'locked'}</span>
              <span aria-hidden="true">
                {done ? <Check size={19} strokeWidth={3} />
                  : current ? i + 1 : <LockKeyhole size={16} strokeWidth={2.3} />}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
