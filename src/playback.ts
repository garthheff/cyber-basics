import { useEffect, useRef, useState } from 'react';

const key = 'cyber-basics.playback';

function readPreferences(): { speed: number; captions?: boolean } {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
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
      localStorage.setItem(key, JSON.stringify(previous.current));
    } catch {
      // Storage may be blocked. The current page still remembers both settings.
    }
  }, [speed, captions]);

  return { speed, setSpeed, captions, setCaptions };
}
