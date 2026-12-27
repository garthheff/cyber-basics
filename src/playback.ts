import { useCallback, useEffect, useRef, useState } from 'react';
import { playbackKey, watchedPrefix } from './progress';
import { videos, type Slug } from './videos';

function readPreferences(): { speed: number; captions?: boolean } {
  try {
    const saved = JSON.parse(localStorage.getItem(playbackKey) ?? 'null');
    return {
      speed:
        typeof saved?.speed === 'number' && saved.speed >= 0.25 && saved.speed <= 4 ? saved.speed : 1,
      captions: typeof saved?.captions === 'boolean' ? saved.captions : undefined,
    };
  } catch {
    return { speed: 1 };
  }
}

// The library stays mounted when the viewer switches episodes or closes the player.
export function usePlaybackPreferences() {
  const [initial] = useState(readPreferences);
  const previous = useRef(initial);
  const [speed, setSpeed] = useState(initial.speed);
  const [captions, setCaptions] = useState(initial.captions);

  useEffect(() => {
    if (previous.current.speed === speed && previous.current.captions === captions) return;
    previous.current = { speed, captions };
    try {
      localStorage.setItem(playbackKey, JSON.stringify(previous.current));
    } catch {
      // Storage may be blocked. The current page still remembers both settings.
    }
  }, [speed, captions]);

  const resetPlayback = useCallback(() => {
    // A reset must not immediately save the defaults back into storage.
    previous.current = { speed: 1, captions: false };
    setSpeed(1);
    setCaptions(false);
  }, []);
  return { speed, setSpeed, captions, setCaptions, resetPlayback };
}

// Separate entries let two tabs finish different videos without overwriting each other.
function readWatched() {
  const watched = new Set<Slug>();
  try {
    for (const { slug } of videos) {
      if (localStorage.getItem(watchedPrefix + slug) === 'true') watched.add(slug);
    }
  } catch {
    // No saved ticks are available if the browser blocks storage.
  }
  return watched;
}

export function useWatchedEpisodes() {
  const [watched, setWatched] = useState(readWatched);

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === null || event.key.startsWith(watchedPrefix)) setWatched(readWatched());
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function setEpisodeWatched(slug: Slug, value: boolean) {
    if (watched.has(slug) === value) return;
    setWatched((current) => {
      const updated = new Set(current);
      if (value) updated.add(slug);
      else updated.delete(slug);
      return updated;
    });
    try {
      if (value) localStorage.setItem(watchedPrefix + slug, 'true');
      else localStorage.removeItem(watchedPrefix + slug);
    } catch {
      // Keep the change on this page even if the browser won't save it.
    }
  }

  const resetWatched = useCallback(() => setWatched(new Set()), []);
  return { watched, setEpisodeWatched, resetWatched };
}
