import { ArrowUpRight } from 'lucide-react';
import type { Episode } from './videos';

export function StoryCredit({ video, inPlayer, onOpen }: {
  video: Episode;
  inPlayer?: boolean;
  onOpen?: () => void;
}) {
  const { source } = video;
  if (!source) return null;
  return (
    <div className="story-credit">
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onOpen}
      >
        <span>Source</span>
        <strong>{source.publisher}</strong>
        <ArrowUpRight size={17} aria-hidden="true" />
        <span className="sr-only"> for {video.title} (opens in a new tab)</span>
      </a>
      {inPlayer && <p>{source.context}</p>}
    </div>
  );
}
