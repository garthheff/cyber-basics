import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import type { Slug } from './videos';
import builtInAussie from './builtInAussie.json' with { type: 'json' };

export const mp4Type = 'video/mp4; codecs="avc1.64001f, mp4a.40.2"';
export const webmType = 'video/webm; codecs="vp9, opus"';

// These episodes already have Australian narration in the video itself.
export const aussieOnly = (slug: Slug) => builtInAussie.includes(slug);

// These alternate recordings have small timing or wording changes.
const ownCaptions = new Set<Slug>([
  'boat-invoice', 'how-ai-works', 'real-julian', 'real-rental', 'real-sylvie',
]);

export function captionFile(slug: Slug, aussie: boolean) {
  return (aussie && ownCaptions.has(slug) ? './aussie/' : './videos/') + slug + '.vtt';
}

// scripts/aussie.py stores only the new soundtrack, container headers and the
// locations of the existing picture frames. Rebuild a single native media file
// so seeking, speed, volume and fullscreen all use the same playback clock.
function combine(original: Uint8Array, pack: Uint8Array, type: string) {
  const view = new DataView(pack.buffer);
  const word = (offset: number) => view.getUint32(offset, true);
  const size = word(8);
  const count = word(12);
  let audio = 16 + count * 12;
  if (word(0) !== 0x31414243 || word(4) !== original.length || !count ||
      audio >= pack.length || size > original.length + pack.length) {
    throw new Error('Unexpected narration file');
  }
  const output = new Uint8Array(size);
  let written = 0;
  for (let i = 16; i < 16 + count * 12; i += 12) {
    const from = word(i);
    const to = word(i + 4);
    const length = word(i + 8);
    const next = audio + to - written;
    if (to < written || next > pack.length || from + length > original.length || to + length > size) {
      throw new Error('Mismatched narration and picture');
    }
    output.set(pack.subarray(audio, next), written);
    output.set(original.subarray(from, from + length), to);
    written = to + length;
    audio = next;
  }
  if (pack.length - audio !== size - written) throw new Error('Incomplete soundtrack');
  output.set(pack.subarray(audio), written);
  return new Blob([output], { type });
}

async function bytes(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Media unavailable');
  return new Uint8Array(await response.arrayBuffer());
}

export async function australianVideo(slug: Slug, format: 'mp4' | 'webm', signal: AbortSignal) {
  const file = slug + '.' + format;
  const [picture, soundtrack] = await Promise.all([
    bytes('./videos/' + file, signal), bytes('./aussie/' + file + '.bin', signal),
  ]);
  return combine(picture, soundtrack, 'video/' + format);
}

// The player is keyed by episode. Only keep a prepared alternate while that
// episode is open, so repeated switches are immediate and closing frees it.
export function useNarration(
  player: RefObject<HTMLVideoElement | null>, slug: Slug, play: boolean, requested: boolean,
) {
  const fixed = aussieOnly(slug);
  const [unavailable, setUnavailable] = useState(false);
  const [loading, setLoading] = useState(requested && !fixed);
  const prepared = useRef('');
  const pending = useRef<{ time: number; playing: boolean } | null>({ time: 0, playing: play });
  const enabled = requested && !fixed && !unavailable;

  useLayoutEffect(() => {
    const onVisibility = () => {
      if (!document.hidden) return;
      if (pending.current) pending.current.playing = false;
      player.current?.pause();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (prepared.current) URL.revokeObjectURL(prepared.current);
      prepared.current = '';
      pending.current = { time: 0, playing: play };
    };
  }, [player, play]);

  useLayoutEffect(() => {
    const media = player.current!;
    const controller = new AbortController();
    const { signal } = controller;
    const restore = pending.current ?? { time: media.currentTime, playing: !media.paused && !media.ended };
    pending.current = restore;
    media.pause();
    function ready() {
      if (restore.time) media.currentTime = restore.time;
      media.playbackRate = media.defaultPlaybackRate;
      setLoading(false);
      // Keep a paused shared link silent, including after a voice change.
      if (restore.playing && !document.hidden) void media.play().catch(() => {});
      pending.current = null;
    }
    if (!enabled) {
      if (media.hasAttribute('src')) {
        media.removeAttribute('src');
        media.load();
      }
      ready();
    } else {
      const usePrepared = () => {
        media.src = prepared.current;
        ready();
      };
      if (prepared.current) {
        usePrepared();
      } else {
        setLoading(true);
        const format = media.currentSrc.endsWith('.webm') || !media.canPlayType(mp4Type) ? 'webm' : 'mp4';
        void australianVideo(slug, format, signal).then((blob) => {
          if (signal.aborted) return;
          prepared.current = URL.createObjectURL(blob);
          usePrepared();
        }).catch(() => {
          if (!signal.aborted) setUnavailable(true);
        });
      }
    }
    return () => controller.abort();
  }, [enabled, player, slug]);

  function changeDuringLoad(time: number) {
    if (pending.current) {
      pending.current.time = time;
      pending.current.playing = !document.hidden;
    }
  }

  return { fixed, enabled, loading, unavailable, setUnavailable, changeDuringLoad };
}
