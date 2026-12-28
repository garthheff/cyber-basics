import { videos, learnMore, type Episode, type Slug } from './videos';

// Keep each stretch short. The main library retains its original release order.
export const sections: { title: string; slugs: Slug[] }[] = [
  { title: 'Protect your accounts', slugs: ['password-safety', 'mfa', 'browser-safety', 'password-vaults'] },
  { title: 'Spot a scam and get help', slugs: ['phishing', 'caller', 'help', 'scam-help'] },
  { title: 'Protect your personal details', slugs: ['data-breach', 'breach-response', 'real-footscray', 'real-rewards'] },
  { title: 'Check who’s contacting you', slugs: ['family-message', 'bank-callback', 'mygov-warning', 'real-julian'] },
  { title: 'Recognise a convincing fake', slugs: ['how-ai-works', 'ai', 'maggie-romance', 'real-concert'] },
  { title: 'Keep control of your accounts', slugs: ['social-safety', 'louise-facebook', 'real-vote', 'sim-swap'] },
  { title: 'Check before you buy', slugs: ['website-check', 'real-booking', 'real-caravan', 'real-rental', 'footy-tickets'] },
  { title: 'Make and receive payments', slugs: ['wallet-payments', 'payid-upgrade', 'mattress-sale', 'unexpected-deposit', 'boat-invoice'] },
  { title: 'Protect your phone or tablet', slugs: ['app-permissions', 'safe-apps', 'device-safety'] },
  { title: 'Look after your devices', slugs: ['real-sylvie', 'adelaide-atm', 'real-broome'] },
  { title: 'Question upfront fees', slugs: ['real-payday', 'real-recovery'] },
  { title: 'Stay safe in games and group chats', slugs: ['youth-robux', 'youth-gaming', 'youth-group-chat'] },
  { title: 'Check a charity or fundraiser', slugs: ['real-tipsy', 'real-flood', 'real-family', 'real-appeal', 'real-canberra'] },
];

// New releases remain reachable even before they're grouped with a related topic.
const community: Slug[] = ['scams-australia', ...learnMore.map(({ slug }) => slug)];
const assigned = new Set([...sections.flatMap(({ slugs }) => slugs), ...community]);
function appendGroups(title: string, slugs: Slug[]) {
  for (let i = 0; i < slugs.length; i += 5) sections.push({ title, slugs: slugs.slice(i, i + 5) });
}
appendGroups('More ways to stay safe', videos.map(({ slug }) => slug).filter((slug) => !assigned.has(slug)));
appendGroups('Help each other stay safe', community);

// Derive the next step from existing ticks, including completions in other tabs.
// No second progress counter to fall out of sync when a viewer undoes a tick.
export function currentStep(available: Episode[], watched: ReadonlySet<Slug>) {
  const bySlug = new Map(available.map((item) => [item.slug, item]));
  for (const { title, slugs } of sections) {
    const steps = slugs.flatMap((slug) => bySlug.get(slug) ?? []);
    const index = steps.findIndex(({ slug }) => !watched.has(slug));
    if (index >= 0) {
      const lastInTopic = steps.slice(index + 1).every(({ slug }) => watched.has(slug));
      const lastInPath = lastInTopic && available.every(({ slug }) => slug === steps[index].slug || watched.has(slug));
      return { title, steps, index, video: steps[index], lastInTopic, lastInPath };
    }
  }
}

export type Step = NonNullable<ReturnType<typeof currentStep>>;
