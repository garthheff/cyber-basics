import { useRef } from 'react';
import {
  ArrowRight, ChevronDown, Clock3, CloudDownload, Contact, Database, ExternalLink, Fingerprint,
  Heart, Wifi, KeyRound, LayoutGrid, LifeBuoy, PhoneCall, RefreshCw, ScanFace, ShieldAlert,
  ShoppingBag, Smartphone, TrendingUp, UsersRound, X,
} from 'lucide-react';
import Artwork from './Artwork';
import Passwords from './Passwords';
import BrowserSafety from './BrowserSafety';
import EmailSecurity from './EmailSecurity';
import Phishing from './Phishing';
import '@fontsource-variable/dm-sans/index.css';
import './library.css';

const handbookUrl =
  'https://www.cyber.gov.au/publication/personal-cyber-security-handbook/use-unique-and-strong-passwords-where-the-use-of-passkeys-is-unavailable';

const topics = [
  {
    title: 'Password Security',
    kind: 'lock',
    path: '?password',
    time: '10 min',
    format: '11 steps',
    description:
      'Create a practice account and see how a single leaked password can affect other accounts.',
  },
  {
    title: 'Spotting Phishing',
    kind: 'mail',
    path: '?phishing',
    time: '3 min',
    format: '3 scenarios',
    description:
      'Read an email, a text and a chat message. Decide what to trust and how to check it safely.',
  },
  {
    title: 'Browser Safety',
    kind: 'browser',
    path: '?browser',
    time: '7 min',
    format: '9 steps',
    description:
      'See how a website remembers you, spot a fake security check and learn how to sign out safely.',
  },
  {
    title: 'Email Security',
    kind: 'email',
    path: '?email',
    time: '5 min',
    format: '6 steps',
    description:
      'Explore a practice inbox and see why losing access to it can affect your other accounts.',
  },
] as const;

const plannedTopics = [
  {
    heading: 'Protect yourself',
    topics: [
      ['Software Updates', RefreshCw],
      ['Mobile Phone Security', Smartphone],
      ['Social Media & Privacy', UsersRound],
      ['Home Wi-Fi & Smart Devices', Wifi],
      ['Passkeys', Fingerprint],
    ],
  },
  {
    heading: 'Recognise the threat',
    topics: [
      ['Phone & Impersonation Scams', PhoneCall],
      ['Online Shopping & Marketplace Scams', ShoppingBag],
      ['AI & Deepfakes', ScanFace],
      ['Investment Scams', TrendingUp],
      ['Romance Scams', Heart],
    ],
  },
  {
    heading: 'When things go wrong',
    topics: [
      ['Data Breaches', Database],
      ['Identity Theft', Contact],
      ['Account Recovery', KeyRound],
      ['Backups & Ransomware', CloudDownload],
      ['Reporting Cybercrime', ShieldAlert],
    ],
  },
] as const;

function Help() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="help-link" aria-label="Get help" onClick={() => dialog.current?.showModal()}>
        <LifeBuoy />
        Get help
      </button>
      <dialog ref={dialog} aria-labelledby="help-title">
        <div className="row">
          <h2 id="help-title">Worried about your account?</h2>
          <button className="quiet" aria-label="Close help" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <p>
          <b>Pause and check.</b> Stop replying. Open the organisation’s usual app or call a number you
          know independently. Leave the links and phone numbers in the message alone.
        </p>
        <p>
          <b>Shared a password or a code?</b> Use the official app or website to secure your account.
          Change the password anywhere you reused it, sign out other sessions and check your recovery
          details.
        </p>
        <p>
          <b>Money or bank details involved?</b> Call your bank immediately using the number on your
          card.
        </p>
        <p>
          <b>Ran a command from a “verification” page?</b> Disconnect that device and get trusted
          technical help. From a clean device, use the account’s security settings to sign out everywhere
          and change your password.
        </p>
        <div className="resources">
          <a
            href="https://www.scamwatch.gov.au/types-of-scams/phishing-scams"
            target="_blank"
            rel="noopener noreferrer"
          >
            Scamwatch phishing advice <ExternalLink />
          </a>
          <a href={handbookUrl} target="_blank" rel="noopener noreferrer">
            Australian password guidance <ExternalLink />
          </a>
        </div>
      </dialog>
    </>
  );
}

function Introduction() {
  return (
    <div className="home-intro">
      <p>
        You’ve probably heard it a hundred times. Use a strong password. Never reuse passwords.
        Turn on multi-factor authentication. Don’t click suspicious links.
      </p>
      <p>
        It’s good advice, and you’ll find plenty of it in resources such as the{' '}
        <a href={handbookUrl} target="_blank" rel="noopener noreferrer">
          Australian Government’s Cyber Security Handbook<ExternalLink aria-hidden="true" />
        </a>.
      </p>
      <p>
        But how often has someone actually shown you <b>why this advice matters?</b>
      </p>
      <details>
        <summary>
          Why I created this site <ChevronDown aria-hidden="true" />
        </summary>
        <div className="home-story">
          <p>
            How could a data breach at an online shop you used years ago put your email account at
            risk today? How could someone access your account without knowing your password? And how
            convincing can a fake website really be?
          </p>
          <p>
            I created Cyber Basics to help answer these questions through simple explanations,
            interactive demonstrations and real-world examples, without the technical jargon.
          </p>
          <p>
            My hope is that by understanding <b>why</b> these precautions matter and learning <b>how</b>{' '}
            to put them into practice, you’ll feel more confident making small changes that could
            make a big difference to your online safety.
          </p>
          <p>
            <b>You don’t need to be a technical person to protect yourself online.</b>
          </p>
        </div>
      </details>
    </div>
  );
}

function Home() {
  return (
    <div className="home">
      <h1>Learn cyber security</h1>
      <Introduction />
      <div className="cards">
        {topics.map((topic) => (
          <a key={topic.path} href={topic.path}>
            <div className={'cover ' + topic.kind}>
              <Artwork kind={topic.kind} />
            </div>
            <div className="card-body">
              <div className="meta">
                <Clock3 />
                {topic.time}
                <span />
                {topic.format}
              </div>
              <h2>{topic.title}</h2>
              <p>{topic.description}</p>
              <strong>
                Start lesson <ArrowRight />
              </strong>
            </div>
          </a>
        ))}
      </div>
      <section className="planned" aria-labelledby="planned-title">
        <h2 id="planned-title">Planned lessons</h2>
        <div className="planned-groups">
          {plannedTopics.map(({ heading, topics }) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <ul>
                {topics.map(([title, Icon]) => (
                  <li key={title}>
                    <Icon aria-hidden="true" />
                    <div>
                      <b>{title}</b>
                      <small>To be built</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function Library() {
  const params = new URLSearchParams(location.search);
  const page = topics.find((topic) => params.has(topic.path.slice(1)));
  const title = page ? page.title + ' · Cyber Basics' : 'Cyber Basics';
  return (
    <>
      <title>{title}</title>
      <header className="site-header">
        <nav aria-label="Main">
          <a className="brand" href="./">
            <svg viewBox="0 0 40 44" fill="none" aria-hidden="true">
              <path d="M20 1 38 8v13q-1 14-18 22Q3 35 2 21V8Z" fill="currentColor" />
              <path d="M20 6v31q13-7 13-17v-9Z" fill="#fff" opacity=".15" />
              <path
                d="m12 21 5.5 5.5L29 15"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Cyber Basics
          </a>
          {page && (
            <a className="all-lessons" href="./">
              <LayoutGrid />
              All lessons
            </a>
          )}
          <Help />
        </nav>
      </header>
      <main>
        {page?.kind === 'lock' ? (
          <Passwords />
        ) : page?.kind === 'mail' ? (
          <Phishing />
        ) : page?.kind === 'browser' ? (
          <BrowserSafety />
        ) : page?.kind === 'email' ? (
          <EmailSecurity />
        ) : (
          <Home />
        )}
      </main>
    </>
  );
}
