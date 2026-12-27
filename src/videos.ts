import chapters from './chapters.json' with { type: 'json' };

export type Slug = keyof typeof chapters;
export const topics = ['All videos', 'Passwords', 'Scams', 'Privacy & security'] as const;
export type Topic = (typeof topics)[number];

export type Episode = {
  slug: Slug;
  title: string;
  description: string;
  duration: number;
  topic: Exclude<Topic, 'All videos'>;
  color: string;
  keywords: string;
};

// Keep the original release order, including when the library is filtered.
export const videos: Episode[] = [
  {
    slug: 'password-safety',
    title: 'What makes a password strong?',
    description:
      'Sam uses one password for a shop and his email. What happens to his inbox when the shop gets hacked?',
    duration: 177,
    topic: 'Passwords',
    color: '#83dfc9',
    keywords:
      'unique hash hashing fingerprint reuse sign in login passphrase random words password manager',
  },
  {
    slug: 'mfa',
    title: 'Why use a second sign-in step?',
    description:
      'See how multi-factor authentication (MFA) can stop someone who knows Sam’s password.',
    duration: 112,
    topic: 'Passwords',
    color: '#a3d5ff',
    keywords:
      'two factor 2fa code authenticator verification login google microsoft iphone android apps setup guides',
  },
  {
    slug: 'browser-safety',
    title: 'How do websites remember you?',
    description: 'Find out why a website can keep you signed in and when it pays to sign out.',
    duration: 179,
    topic: 'Privacy & security',
    color: '#ffb8d0',
    keywords: 'tabs cookies session log out hotel TV extensions browsing',
  },
  {
    slug: 'password-vaults',
    title: 'How do password managers work?',
    description: 'Follow Sam as he sets up a password vault and learns how to keep it safe.',
    duration: 179,
    topic: 'Passwords',
    color: '#c5b4ff',
    keywords:
      'autofill passphrase encryption apps master passwords apple iphone google android chrome bitwarden 1password setup guides',
  },
  {
    slug: 'data-breach',
    title: 'What is a data breach?',
    description: 'A shop loses Sam’s details. What should he check first, and what can he change?',
    duration: 179,
    topic: 'Privacy & security',
    color: '#ffb985',
    keywords: 'stolen personal information exposed identity hack leaked email',
  },
  {
    slug: 'phishing',
    title: 'Can you spot a phishing scam?',
    description: 'A bank email, a delivery text and a message from a friend. Only one is real.',
    duration: 179,
    topic: 'Scams',
    color: '#ffcf62',
    keywords: 'fake website parcel SMS links email social media',
  },
  {
    slug: 'ai',
    title: 'What is AI hacking?',
    description: 'A familiar voice asks Sam for money. Learn how to check who’s really calling.',
    duration: 173,
    topic: 'Scams',
    color: '#90e2e8',
    keywords: 'voice clone deepfake video artificial intelligence ads investment',
  },
  {
    slug: 'caller',
    title: 'Can you trust caller ID?',
    description: 'The number matches the one on Sam’s bank card. How can a scammer be calling?',
    duration: 132,
    topic: 'Scams',
    color: '#ffab9c',
    keywords: 'phone call spoofing impersonation bank fraud',
  },
  {
    slug: 'help',
    title: 'Help! Have I been hacked?',
    description: 'A pop-up says Margaret’s computer is locked. Should she call the number on screen?',
    duration: 151,
    topic: 'Scams',
    color: '#c4b0fa',
    keywords: 'virus fake warning pop-up popup tech support remote access Windows Microsoft',
  },
  {
    slug: 'how-ai-works',
    title: 'How does AI work?',
    description: 'Sam’s chatbot says his train leaves at 8:15. Did it check the timetable or just predict a convincing answer?',
    duration: 180,
    topic: 'Privacy & security',
    color: '#90e2e8',
    keywords: 'artificial intelligence generative AI agentic agents hallucinations language models verification permissions',
  },
  {
    slug: 'scam-help',
    title: 'I’ve been scammed. Who can help?',
    description:
      'Margaret sent $2,000 to a fake bank caller. Who should she call first, and where can she report the scam in Australia?',
    duration: 180,
    topic: 'Scams',
    color: '#ffda76',
    keywords: 'IDCARE Scamwatch ReportCyber ACSC recovery identity theft hotline licence fraud police',
  },
  {
    slug: 'breach-response',
    title: 'Another data breach. Why isn’t Australia doing anything?',
    description:
      'Margaret hears about the Woolworths breach and asks where the fines are. Sam explains why warnings can come years before a court decision.',
    duration: 180,
    topic: 'Privacy & security',
    color: '#88e0dd',
    keywords:
      'Australia privacy law penalties notifiable data breaches Optus Australian Clinical Labs OAIC IDCARE ReportCyber Credential Protection Register licence identity theft',
  },
];

// Follow the closing lesson, independently of release order.
const followUps: Record<Slug, Slug> = {
  'password-safety': 'mfa',
  mfa: 'browser-safety',
  'browser-safety': 'password-vaults',
  'password-vaults': 'data-breach',
  'data-breach': 'phishing',
  phishing: 'caller',
  ai: 'caller',
  caller: 'help',
  help: 'scam-help',
  'how-ai-works': 'ai',
  'scam-help': 'caller',
  'breach-response': 'scam-help',
};

export const recommendedVideo = (episode: Episode) =>
  videos.find(({ slug }) => slug === followUps[episode.slug])!;

export const featured = videos[0];
export const episodeNumber = (episode: Episode) => videos.indexOf(episode) + 1;
export const getChapters = (episode: Episode) => chapters[episode.slug];
export const clock = (seconds: number) =>
  Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

export const watchURL = (episode: Episode) => '?watch=' + episode.slug;

export function linkedVideo() {
  const params = new URLSearchParams(location.search);
  // Keep bookmarks to the original lessons useful.
  const old: Record<string, Slug> = {
    password: 'password-safety',
    browser: 'browser-safety',
    email: 'phishing',
    phishing: 'phishing',
  };
  const legacy = Object.keys(old).find((key) => params.has(key));
  const slug = params.get('watch') ?? (legacy && old[legacy]);
  return videos.find((v) => v.slug === slug);
}
