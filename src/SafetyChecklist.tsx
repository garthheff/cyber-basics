import { useRef } from 'react';
import { ArrowDown, ChevronDown, ClipboardCheck } from 'lucide-react';
import { episodeNumber, videos } from './videos';
import type { Slug } from './videos';
import './checklist.css';

const questions: { id: string; text: string; episodes: Slug[] }[] = [
  {
    id: 'passwords',
    text: 'Is each password unique, with 4+ random words or a long mix of random characters?',
    episodes: ['password-safety'],
  },
  {
    id: 'mfa',
    text: 'Do you use a second sign-in step (MFA) wherever it’s offered?',
    episodes: ['mfa'],
  },
  {
    id: 'browser',
    text: 'Do you know why websites keep you signed in?',
    episodes: ['browser-safety'],
  },
  {
    id: 'vault',
    text: 'Do you use a password manager, also called a password vault?',
    episodes: ['password-vaults'],
  },
  {
    id: 'breach',
    text: 'Do you know what a data breach is and what happens next?',
    episodes: ['data-breach', 'breach-response'],
  },
  {
    id: 'scams',
    text: 'Can you spot scam messages and fake pop-up warnings?',
    episodes: ['phishing', 'help'],
  },
  {
    id: 'ai',
    text: 'Do you know how AI works and how scammers use it?',
    episodes: ['ai', 'how-ai-works'],
  },
  {
    id: 'caller',
    text: 'Do you know how a scam call can show your bank’s number?',
    episodes: ['caller'],
  },
  {
    id: 'help',
    text: 'Do you know who to contact if you’ve been scammed?',
    episodes: ['scam-help'],
  },
  {
    id: 'social',
    text: 'Can you check a social media ad or friend request before you trust it?',
    episodes: ['social-safety'],
  },
  {
    id: 'payment',
    text: 'Would you check a payment request by calling a number you already trust?',
    episodes: ['boat-invoice', 'adelaide-atm'],
  },
  {
    id: 'marketplace',
    text: 'Can you spot a scam when buying or selling online?',
    episodes: ['footy-tickets', 'mattress-sale'],
  },
  {
    id: 'takeover',
    text: 'Would you recognise the signs that someone took over your phone number or account?',
    episodes: ['sim-swap', 'louise-facebook'],
  },
  {
    id: 'romance',
    text: 'Would you know what to do if someone you met online asked for money?',
    episodes: ['maggie-romance'],
  },
];

// Subtract only the ticked topics so the remaining videos keep their release order.
export function checklistSuggestions(checked: string[]) {
  const hidden = new Set(questions.filter(({ id }) => checked.includes(id)).flatMap((q) => q.episodes));
  return videos.filter(({ slug }) => !hidden.has(slug));
}

function episodeLabel(episodes: Slug[]) {
  const matches = videos.filter(({ slug }) => episodes.includes(slug));
  const label = matches[0].source
    ? matches.length === 1 ? 'Real Story' : 'Real Stories'
    : matches.length === 1 ? 'Episode' : 'Episodes';
  return label + ' ' + matches.map(episodeNumber).join(' & ');
}

export default function SafetyChecklist({
  expanded,
  setExpanded,
  checked,
  count,
  active,
  onChange,
}: {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  checked: string[];
  count: number;
  active: boolean;
  onChange: (checked: string[]) => void;
}) {
  const toggle = useRef<HTMLButtonElement>(null);
  const paused = checked.length > 0 && !active;
  const videoCount = count === 1 ? '1 video' : `${count} videos`;

  return (
    <aside className="checklist" aria-labelledby="checklist-title">
      <div className="checklist-head">
        <h3>
          <button
            ref={toggle}
            aria-expanded={expanded}
            aria-controls="checklist-questions"
            onClick={() => setExpanded(!expanded)}
          >
            <span className="checklist-icon">
              <ClipboardCheck size={22} aria-hidden="true" />
            </span>
            <span id="checklist-title">Safety checklist</span>
            <ChevronDown className="checklist-chevron" size={20} aria-hidden="true" />
          </button>
        </h3>
        <p id="checklist-hint">Tick to skip a topic in the library and Watch next. Untick to bring it back.</p>
        <div className="checklist-actions">
          {paused ? (
            <button onClick={() => onChange(checked)}>Apply checklist</button>
          ) : (
            <span>{active ? `${videoCount} left` : `${questions.length} questions`}</span>
          )}
          {checked.length > 0 && <button onClick={() => onChange([])}>Clear ticks</button>}
        </div>
      </div>
      <div id="checklist-questions" hidden={!expanded}>
        <div className="checklist-grid" role="group" aria-labelledby="checklist-title" aria-describedby="checklist-hint">
          {questions.map(({ id, text, episodes }) => (
            <label key={id}>
              <input
                type="checkbox"
                checked={checked.includes(id)}
                onChange={(event) =>
                  onChange(event.target.checked ? [...checked, id] : checked.filter((item) => item !== id))
                }
              />
              <span>
                <small>{episodeLabel(episodes)}</small>
                {text}
              </span>
            </label>
          ))}
        </div>
        <button
          className="checklist-view watch"
          onClick={() => {
            onChange(checked);
            setExpanded(false);
            toggle.current?.focus({ preventScroll: true });
            toggle.current?.closest('aside')?.scrollIntoView();
          }}
        >
          {count ? `View ${videoCount}` : 'Close checklist'}
          <ArrowDown size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
