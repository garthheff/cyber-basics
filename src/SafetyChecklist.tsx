import { useRef } from 'react';
import { ArrowDown, ChevronDown, ClipboardCheck } from 'lucide-react';
import { episodeNumber, isLearnMore, isYouth, videos } from './videos';
import type { Slug } from './videos';
import './checklist.css';

export const questions: { id: string; text: string; episodes: Slug[] }[] = [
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
    episodes: ['boat-invoice', 'adelaide-atm', 'real-julian'],
  },
  {
    id: 'marketplace',
    text: 'Can you spot a scam when buying or selling online?',
    episodes: ['footy-tickets', 'mattress-sale'],
  },
  {
    id: 'takeover',
    text: 'Would you recognise the signs that someone took over your phone number or account?',
    episodes: ['sim-swap', 'louise-facebook', 'real-vote'],
  },
  {
    id: 'romance',
    text: 'Would you know what to do if someone you met online asked for money?',
    episodes: ['maggie-romance', 'real-concert'],
  },
  {
    id: 'wallet',
    text: 'Do you know what card details a shop gets when you pay with your phone?',
    episodes: ['wallet-payments'],
  },
  {
    id: 'seller',
    text: 'Can you check who’s behind a website or listing before you pay a deposit?',
    episodes: ['website-check', 'real-booking', 'real-caravan', 'real-rental'],
  },
  {
    id: 'report',
    text: 'Do you know how reporting a scam can help other Australians?',
    episodes: ['scams-australia'],
  },
  {
    id: 'callback',
    text: 'Would you use a saved number to check an urgent text from family or your bank?',
    episodes: ['bank-callback', 'family-message'],
  },
  {
    id: 'account-checks',
    text: 'Do you check refunds, rewards and unexpected changes in your usual account?',
    episodes: ['mygov-warning', 'real-footscray', 'real-rewards'],
  },
  {
    id: 'refunds',
    text: 'Do you know what to do if a stranger asks you to return a payment?',
    episodes: ['payid-upgrade', 'unexpected-deposit'],
  },
  {
    id: 'app-permissions',
    text: 'Can you check which apps have access to your photos, contacts or location?',
    episodes: ['app-permissions'],
  },
  {
    id: 'safe-apps',
    text: 'Do you check who made an app and what it costs before you install it?',
    episodes: ['safe-apps'],
  },
  {
    id: 'device-safety',
    text: 'Have you set up your phone or tablet so you can find and lock it if it goes missing?',
    episodes: ['device-safety'],
  },
  {
    id: 'computer',
    text: 'Could you protect your files from remote access and restore them from a backup?',
    episodes: ['real-broome', 'real-sylvie'],
  },
  {
    id: 'advance-fees',
    text: 'Would you question a fee to release your wages or recover lost savings?',
    episodes: ['real-payday', 'real-recovery'],
  },
  {
    id: 'donations',
    text: 'Can you check a charity or fundraiser and find out who gets the money?',
    episodes: ['real-tipsy', 'real-flood', 'real-family', 'real-appeal', 'real-canberra'],
  },
  {
    id: 'robux',
    text: 'Could you spot a fake offer of free Robux?',
    episodes: ['youth-robux'],
  },
  {
    id: 'gaming',
    text: 'Would you know what to do if a player asked you to keep a chat secret?',
    episodes: ['youth-gaming'],
  },
  {
    id: 'group-chat',
    text: 'Could you help a friend who’s being bullied in a group chat?',
    episodes: ['youth-group-chat'],
  },
  {
    id: 'learning',
    text: 'Do you know where to find more videos, podcasts or free online safety talks?',
    episodes: ['learn-more', 'australian-creators'],
  },
];

// Subtract only the ticked topics so the remaining videos keep their release order.
export function checklistSuggestions(checked: string[]) {
  const hidden = new Set(questions.filter(({ id }) => checked.includes(id)).flatMap((q) => q.episodes));
  return videos.filter(({ slug }) => !hidden.has(slug));
}

function episodeLabel(episodes: Slug[]) {
  const matches = videos.filter(({ slug }) => episodes.includes(slug));
  if (matches.some(isLearnMore)) return 'Learn more';
  if (matches.length === 1 && isYouth(matches[0])) return 'Kids & teens · ' + episodeNumber(matches[0]);
  const groups = [
    { one: 'Episode', many: 'Episodes', items: matches.filter((video) => !video.source) },
    { one: 'Real Story', many: 'Real Stories', items: matches.filter((video) => video.source) },
  ];
  return groups.filter(({ items }) => items.length > 0).map(({ one, many, items }) => {
    const numbers = items.map(episodeNumber);
    if (numbers.length === 1) return one + ' ' + numbers[0];
    if (numbers.length > 2 && numbers.at(-1)! - numbers[0] === numbers.length - 1) {
      return many + ' ' + numbers[0] + '–' + numbers.at(-1);
    }
    return many + ' ' + numbers.join(numbers.length === 2 ? ' & ' : ', ');
  }).join(' · ');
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
            requestAnimationFrame(()=>{
              const trigger=document.querySelector<HTMLButtonElement>('[aria-controls="shelf-checklist"]');
              trigger?.focus({preventScroll:true});
              trigger?.closest('.shelf-intro')?.scrollIntoView({block:'start',behavior:'instant'});
            });
          }}
        >
          {count ? `View ${videoCount}` : 'Close checklist'}
          <ArrowDown size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
