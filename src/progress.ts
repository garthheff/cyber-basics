export const playbackKey = 'cyber-basics.playback';
export const pathKey = 'cyber-basics.one-at-a-time';
export const watchedPrefix = 'cyber-basics.watched.';
export const bannerPrefix = 'cyber-basics.compact-banner.';

// GitHub Pages projects share an origin. Only remove the two preferences and
// our per-episode entries, including slugs for videos retired from the library.
function progressKeys() {
  return Object.keys(localStorage).filter((key) =>
    key === playbackKey || key === pathKey ||
    key.startsWith(watchedPrefix) || key.startsWith(bannerPrefix)
  );
}

// Send no history or preferences to other tabs, just a reset notification.
const updates = (() => {
  try {
    return new BroadcastChannel('cyber-basics.progress');
  } catch {
    return undefined;
  }
})();

export function clearSavedProgress(): boolean {
  let cleared = false;
  try {
    for (const key of progressKeys()) localStorage.removeItem(key);
    cleared = true;
  } catch {
    // The library can still clear its in-memory state on this visit.
  }
  updates?.postMessage('cleared');
  return cleared;
}

export function listenForProgressReset(reset: () => void) {
  let hadProgress = false;
  function receive(event: MessageEvent) {
    if (event.data === 'cleared') reset();
  }
  function remember(event: PageTransitionEvent) {
    if (!event.persisted) return;
    try {
      hadProgress = progressKeys().length > 0;
    } catch {
      hadProgress = false;
    }
  }
  function restore(event: PageTransitionEvent) {
    // A frozen tab can miss a reset made on the privacy page.
    // Keep active filters on ordinary Back navigation without a reset.
    if (!event.persisted || !hadProgress) return;
    try {
      if (progressKeys().length) return;
    } catch {
      // A private browser may disallow storage on return.
    }
    reset();
  }
  updates?.addEventListener('message', receive);
  window.addEventListener('pagehide', remember);
  window.addEventListener('pageshow', restore);
  return () => {
    updates?.removeEventListener('message', receive);
    window.removeEventListener('pagehide', remember);
    window.removeEventListener('pageshow', restore);
  };
}
