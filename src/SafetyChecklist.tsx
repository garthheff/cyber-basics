import { useState } from 'react';
import { ArrowRight, ChevronDown, ClipboardCheck } from 'lucide-react';
import { videos } from './videos';
import type { Slug } from './videos';
import './checklist.css';

const questions = [
  { id: 'unique', text: 'Use a different password for every account?', video: 'password-safety' },
  {
    id: 'strong',
    text: 'Make passwords from 4 or more random words or a long, random mix of characters?',
    video: 'password-safety',
  },
  { id: 'mfa', text: 'Use a second sign-in step (MFA) wherever you can?', video: 'mfa' },
  { id: 'vault', text: 'Use a password manager (also called a vault)?', video: 'password-vaults' },
  { id: 'help', text: 'Know who to contact if you’ve been scammed?', video: 'scam-help' },
  { id: 'breach', text: 'Know what a data breach is?', video: 'data-breach' },
] satisfies { id: string; text: string; video: Slug }[];

// One episode can cover several questions. Keep it until all of those are ticked.
export function checklistSuggestions(checked: string[]) {
  const remaining = questions.filter(({ id }) => !checked.includes(id));
  const complete = remaining.length === 0;
  const slugs = new Set<Slug>((complete ? questions : remaining).map(({ video }) => video));
  // When everything is ticked, offer the topics beyond the checklist.
  const suggested = videos.filter(({ slug }) => complete ? !slugs.has(slug) : slugs.has(slug));
  return { complete, suggested };
}

export default function SafetyChecklist({
  checked,
  count,
  onChange,
  onClear,
  onView,
}: {
  checked: string[];
  count: number;
  onChange: (checked: string[]) => void;
  onClear: () => void;
  onView: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const complete = checked.length === questions.length;
  return (
    <aside className="checklist" aria-labelledby="checklist-title">
      <div className="checklist-head">
        <span className="checklist-icon">
          <ClipboardCheck size={24} aria-hidden="true" />
        </span>
        <div>
          <h3 id="checklist-title">Safety checklist</h3>
          <p>{checked.length ? `${checked.length} of ${questions.length} ticked` : 'Find videos for you'}</p>
        </div>
        <button
          className="checklist-toggle"
          aria-labelledby="checklist-title"
          aria-expanded={expanded}
          aria-controls="checklist-questions"
          onClick={() => setExpanded(!expanded)}
        >
          <ChevronDown aria-hidden="true" />
        </button>
      </div>
      <div id="checklist-questions" className={expanded ? 'expanded' : ''}>
        <p id="checklist-hint">Tick what you already do or know. We’ll suggest videos for the rest.</p>
        <div className="checklist-prompt">
          <strong id="checklist-prompt">Do you…</strong>
          {checked.length > 0 && <button onClick={onClear}>Clear ticks</button>}
        </div>
        <div role="group" aria-labelledby="checklist-prompt" aria-describedby="checklist-hint">
          {questions.map(({ id, text }) => (
            <label key={id}>
              <input
                type="checkbox"
                checked={checked.includes(id)}
                onChange={(event) =>
                  onChange(event.target.checked ? [...checked, id] : checked.filter((item) => item !== id))
                }
              />
              {text}
            </label>
          ))}
        </div>
        <button
          className="checklist-view watch"
          onClick={() => {
            setExpanded(false);
            onView();
          }}
        >
          {complete ? 'Explore more videos' : `View ${count} suggested ${count === 1 ? 'video' : 'videos'}`}
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
