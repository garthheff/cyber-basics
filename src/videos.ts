import chapters from './chapters.json' with { type: 'json' };

export type Slug = keyof typeof chapters;
export const topics = ['All videos', 'Real Stories', 'Passwords', 'Scams', 'Privacy & security'] as const;
export type Topic = (typeof topics)[number];

export type StorySource = {
  publisher: string;
  url: string;
  context: string;
};

export type Episode = {
  slug: Slug;
  title: string;
  description: string;
  duration: number;
  topic: Exclude<Topic, 'All videos' | 'Real Stories'>;
  color: string;
  keywords: string;
  source?: StorySource;
};

// Keep the original release order, including when the library is filtered.
export const lessons: Episode[] = [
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
  {
    slug: 'social-safety',
    title: 'Staying safe on social media',
    description: 'A $400 coffee machine for $49 on Facebook? Sam checks the ad, then a friend sends him the same deal.',
    duration: 180,
    topic: 'Privacy & security',
    color: '#86e0d6',
    keywords: 'fake ads sponsored shopping retailer scam friend request copied profile holiday photos privacy settings impersonation',
  },
];

// This series has its own numbering, matching the title cards in the videos.
export const stories: (Episode & { source: StorySource })[] = [
  {
    slug: 'boat-invoice',
    title: 'The $100,000 boat invoice',
    description: 'The boat was real. So was the order. One change to the invoice could have sent the money to a scammer.',
    duration: 87,
    topic: 'Scams',
    color: '#9edff6',
    keywords: 'South Australia Naracoorte Daniel James business email payment bank details fraud',
    source: {
      publisher: 'ABC South East SA',
      url: 'https://www.abc.net.au/news/2023-06-08/small-business-owner-warns-others-to-look-after-passwords/102454318',
      context: 'On 8 June 2023, the ABC reported how a boat buyer checked the invoice with the business owner before paying.',
    },
  },
  {
    slug: 'footy-tickets',
    title: 'The footy ticket scam',
    description: 'Ben tried to buy footy tickets in Melbourne. Why were strangers chasing him for concert tickets he’d never sold?',
    duration: 101,
    topic: 'Scams',
    color: '#ffce68',
    keywords: 'AFL football Anzac Day identity theft impersonation licence Facebook online resale Ben Riddle',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2023-10-08/identity-theft-facebook-tickets-scammer-taylor-swift-concerts/102932774',
      context: 'Ben Riddle told the ABC how scammers used his name and photos to sell fake tickets. His story appeared on 8 October 2023.',
    },
  },
  {
    slug: 'sim-swap',
    title: 'The $10,000 SIM swap',
    description: 'Andrew still had his phone. How did a security code from his bank end up on someone else’s screen?',
    duration: 120,
    topic: 'Privacy & security',
    color: '#b9adff',
    keywords: 'Townsville Andrew Ryder Optus mobile number porting SMS text message eSIM scam identity theft signal',
    source: {
      publisher: 'ABC North Queensland',
      url: 'https://www.abc.net.au/news/2024-04-10/optus-customer-victim-phone-porting-sim-swap-scam/103676088',
      context: 'On 10 April 2024, the ABC reported how Andrew Ryder lost control of his mobile number when someone switched his SIM and phone provider.',
    },
  },
  {
    slug: 'mattress-sale',
    title: 'The mattress sale scam',
    description: 'A buyer offered the full asking price for Aurnab’s spare mattress. How did he end up paying the buyer?',
    duration: 119,
    topic: 'Scams',
    color: '#ffb7c5',
    keywords: 'online marketplace buying selling fake payment email bank transfer receipt',
    source: {
      publisher: 'Scamwatch',
      url: 'https://www.scamwatch.gov.au/research-and-resources/scams-awareness-week/scam-stories',
      context: 'Aurnab tells his own story in the “Online marketplace scam” section of Scamwatch’s collection.',
    },
  },
  {
    slug: 'louise-facebook',
    title: 'Was it really Louise?',
    description: 'One word in a Facebook message made Louise’s friends suspicious. She was locked out of nearly 20 years of family photos.',
    duration: 139,
    topic: 'Privacy & security',
    color: '#90e0c9',
    keywords: 'Queensland Louise Manning hacked Messenger takeover social media scam backup photos recovery',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2024-11-22/facebook-scam-whats-your-number-question-cybersecurity/104626278',
      context: 'Louise Manning described losing access to her account in an ABC interview published on 22 November 2024. The ABC updated the story on 13 December.',
    },
  },
  {
    slug: 'adelaide-atm',
    title: 'The crypto ATM scam',
    description: 'Six hours after a warning popped up on her computer, an Adelaide woman was feeding $100 notes into a crypto ATM.',
    duration: 136,
    topic: 'Scams',
    color: '#ffb784',
    keywords: 'SAPOL South Australia cryptocurrency bitcoin cash tech support pop-up bank scam officer',
    source: {
      publisher: 'South Australia Police',
      url: 'https://www.police.sa.gov.au/customise-content/homepage/rotating-stories/scams-week/police-officer-dave-saves-the-day-through-scam-intervention',
      context: 'South Australia Police shared the woman’s account of what happened on 20 June 2024. She asked to remain anonymous.',
    },
  },
  {
    slug: 'maggie-romance',
    title: 'The video call that gave him away',
    description: 'Maggie fell in love with a man she met online. Then, during a video call, she heard his voice but saw a different face.',
    duration: 154,
    topic: 'Scams',
    color: '#ffb9cf',
    keywords: 'Maggie Ayres romance scam online dating relationship loan Perth Western Australia Bryan oil rig AI deepfake',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2024-08-28/deepfake-ai-used-in-wa-romance-scams/104279902',
      context: 'Maggie Ayres told the ABC about the call in a report published on 28 August 2024. She suspected a deepfake, but the technology used was never confirmed.',
    },
  },
];

export const videos: Episode[] = [...lessons, ...stories];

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
  'social-safety': 'phishing',
  'boat-invoice': 'footy-tickets',
  'footy-tickets': 'sim-swap',
  'sim-swap': 'mattress-sale',
  'mattress-sale': 'louise-facebook',
  'louise-facebook': 'adelaide-atm',
  'adelaide-atm': 'maggie-romance',
  'maggie-romance': 'scam-help',
};

export const recommendedVideo = (episode: Episode) =>
  videos.find(({ slug }) => slug === followUps[episode.slug])!;

export const featured = videos[0];
export const seriesFor = (episode: Episode): Episode[] => episode.source ? stories : lessons;
export const episodeNumber = (episode: Episode) => seriesFor(episode).indexOf(episode) + 1;
export const episodeLabel = (episode: Episode) =>
  (episode.source ? 'Real Story ' : 'Episode ') + episodeNumber(episode);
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
