import { useRef, useState } from 'react';
import {
  ArrowRight,
  CircleCheck,
  Cookie,
  ExternalLink,
  FerrisWheel,
  Globe,
  KeyRound,
  Laptop,
  Lock,
  LockOpen,
  LogOut,
  MonitorCheck,
  Package,
  Plane,
  Puzzle,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Ticket,
  TriangleAlert,
  Wifi,
} from 'lucide-react';
import LessonFrame from './LessonFrame';
import './browser-safety.css';

const steps = [
  'Cookies',
  'Tickets',
  'Signing out',
  'Fake checks',
  'Permissions',
  'HTTP vs HTTPS',
  'Public Wi-Fi',
  'Action plan',
  'Recap',
];

const shopPages = {
  start: ['Sign in to your account', 'Practice only. Never enter real details.'],
  check: ['One more check', 'You started this sign-in. Approve it on your pretend phone.'],
  home: ['Welcome, Alex', 'Your session has started. Open your basket or your orders.'],
  basket: ['Your basket', '1 × Sun hat'],
  orders: ['Your orders', 'Beach towel · Delivered'],
  signedOut: [
    'You’re signed out',
    'Your basket and orders are private again. Sign in again to get a new ticket.',
  ],
} as const;
const sessionEvents = {
  start: [
    'What’s a cookie?',
    'A cookie is a small piece of information a website saves in your browser. A sign-in cookie works like a ticket. Your browser can keep it after you close the tab and show it to the site when you return.',
  ],
  signedOut: [
    'The shop cancelled your ticket',
    'The browser removed the sign-in cookie and the shop ended the session. Even a copy of the old ticket won’t work at this shop.',
  ],
  check: [
    'Password accepted',
    'The shop also asks for proof from your phone. This second check is multi-factor authentication (MFA).',
  ],
  home: [
    'The shop issues a cookie',
    'The shop gives Alex’s signed-in visit (the session) a random ticket number. Your browser saves it in a cookie. The cookie contains no password.',
  ],
  basket: [
    'The shop recognises your session',
    'Your browser sent the cookie with the request for your basket. The shop checked the ticket and showed your items.',
  ],
  orders: [
    'The shop recognises your session',
    'Your browser sent the same cookie when it asked for your orders. The shop recognised the ticket without asking for your password again.',
  ],
};

const sample = { username: 'Alex', password: 'Mango train 42!' };

function PracticeLogin({ onAccepted }: { onAccepted: () => void }) {
  const [visible, showPassword] = useState(false);
  const [failed, setFailed] = useState(false);
  const username = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  return (
    <form
      className="practice-login"
      aria-label="Practice Shop sign-in"
      autoComplete="off"
      onInput={() => setFailed(false)}
      onReset={() => {
        setFailed(false);
        showPassword(false);
      }}
      onSubmit={(event) => {
        event.preventDefault();
        if (username.current?.value === sample.username && password.current?.value === sample.password) {
          onAccepted();
        } else {
          setFailed(true);
        }
      }}
    >
      <label>
        Username
        <input
          ref={username}
          defaultValue={sample.username}
          required
          autoCapitalize="none"
          spellCheck={false}
        />
      </label>
      <div>
        <label htmlFor="practice-shop-password">Password</label>
        <div className="practice-secret">
          <input
            id="practice-shop-password"
            ref={password}
            type={visible ? 'text' : 'password'}
            defaultValue={sample.password}
            required
            autoComplete="off"
            spellCheck={false}
            autoCapitalize="none"
          />
          <button
            type="button"
            className="quiet"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => showPassword(!visible)}
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>
      {failed && (
        <div role="alert" className="login-error">
          <b>Sign-in failed.</b> The username or password doesn’t match the practice account.
          <button type="reset" className="quiet">
            <RotateCcw />
            Restore sample details
          </button>
        </div>
      )}
      <button type="submit">
        Sign in <ArrowRight />
      </button>
    </form>
  );
}

function ExampleCookie({ ticket, issued }: { ticket: string; issued: boolean }) {
  return (
    <div className="sample-ticket">
      <div className="cookie-direction">
        {issued ? <ShoppingBag /> : <Laptop />}
        {issued ? 'shop.example' : 'Browser'}
        <ArrowRight aria-label="sends to" />
        {issued ? <Laptop /> : <ShoppingBag />}
        {issued ? 'Browser' : 'shop.example'}
      </div>
      <code>
        <b>session_id</b>=<span>{ticket}</span>
      </code>
      <p>
        <b>session_id</b> is the cookie’s name. Everything after the equals sign is the ticket number.
      </p>
      <details>
        <summary>How does the browser protect it?</summary>
        <p>
          <b>Secure</b> means the browser only sends this cookie over HTTPS.
        </p>
        <p>
          <b>HttpOnly</b> stops scripts on the page from reading it.
        </p>
        <p>
          <b>SameSite=Lax</b> limits when other sites can cause your browser to send this cookie
          to the shop.
        </p>
      </details>
    </div>
  );
}

function CookieDemo() {
  const [page, open] = useState<keyof typeof shopPages>('start');
  const [ticket, setTicket] = useState('');
  const signedIn = page === 'home' || page === 'basket' || page === 'orders';
  const [label, description] = shopPages[page];
  const [event, explanation] = sessionEvents[page];
  return (
    <>
      <h2>Why am I still signed in?</h2>
      {signedIn ? (
        <p>Open your basket or orders. Watch your browser send the same ticket back to the shop.</p>
      ) : (
        <p>
          Have you ever closed a tab or restarted your browser and found you’re still signed in to a
          website? Or opened a streaming app on a hotel TV and found the previous guest still signed in?
        </p>
      )}
      <div className="shop-demo">
        <div className="cookie-receipt" aria-live="polite">
          <h3>{event}</h3>
          <p>{explanation}</p>
          {page === 'start' && (
            <>
              <p>
                A TV app can save a similar ticket, so switching off the TV doesn’t always sign you out.
              </p>
              <p>
                <b>What if someone steals your sign-in cookie?</b> If it’s still valid, the site may
                let them in without asking for your password or a code from your phone (MFA).
                You’ve already passed both checks.
              </p>
            </>
          )}
          {signedIn && <ExampleCookie ticket={ticket} issued={page === 'home'} />}
        </div>
        <div className="mock-window">
          <div className="mock-bar">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <b>shop.example</b>
            <div className={'cookie-pass ' + (signedIn ? 'valid' : '')} aria-live="polite">
              {page === 'signedOut' ? <CircleCheck /> : <Cookie />}
              <span>
                {signedIn
                  ? 'Sign-in cookie saved'
                  : page === 'signedOut'
                    ? 'Cookie removed'
                    : 'No sign-in cookie'}
              </span>
            </div>
          </div>
          <div className="mock-content">
            <div className="shop-brand">
              <ShoppingBag />
              Practice Shop
            </div>
            <div aria-live="polite">
              <h3>{label}</h3>
              <p>{description}</p>
            </div>
            {page === 'start' ? (
              <PracticeLogin onAccepted={() => open('check')} />
            ) : page === 'check' ? (
              <button
                onClick={() => {
                  setTicket(crypto.randomUUID());
                  open('home');
                }}
              >
                <Smartphone />
                Approve my sign-in
              </button>
            ) : page === 'signedOut' ? (
              <button onClick={() => open('start')}>
                Sign in again <ArrowRight />
              </button>
            ) : (
              <>
                <div className="page-links">
                  <button aria-pressed={page === 'basket'} onClick={() => open('basket')}>
                    <ShoppingCart />
                    Basket
                  </button>
                  <button aria-pressed={page === 'orders'} onClick={() => open('orders')}>
                    <Package />
                    Orders
                  </button>
                </div>
                <button
                  className="shop-exit"
                  onClick={() => {
                    setTicket('');
                    open('signedOut');
                  }}
                >
                  <LogOut />
                  Sign out
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      {signedIn && (
        <p className="note">
          <b>Never share a real sign-in cookie.</b> This practice example doesn’t set a real cookie.
        </p>
      )}
    </>
  );
}

function Tickets() {
  const [flight, setFlight] = useState(false);
  return (
    <>
      <h2>What if someone copies your ticket?</h2>
      <p>
        Alex is still signed in to the shop when a pop-up on another site says <b>“Update your
        browser now.”</b> Alex installs the fake update. It contains harmful software that copies the
        shop’s sign-in cookie and sends it to a scammer.
      </p>
      <div className="options" role="group" aria-label="Choose a ticket">
        <button aria-pressed={!flight} onClick={() => setFlight(false)}>
          Ferris wheel
        </button>
        <button aria-pressed={flight} onClick={() => setFlight(true)}>
          Plane ticket
        </button>
      </div>
      <div className="ticket-scene" aria-live="polite">
        <div className={'pass ' + (flight ? 'flight' : 'ride')}>
          <div>
            {flight ? <Plane /> : <FerrisWheel />}
            <b>{flight ? 'Boarding pass' : 'One ride'}</b>
            <span>{flight ? 'Passenger · Alex' : 'Ferris wheel'}</span>
          </div>
          <span className="stub" aria-hidden="true">
            <Ticket />
          </span>
        </div>
        {flight ? (
          <div>
            <h3>The airline checks your identity too</h3>
            <p>
              A stranger with Alex’s international boarding pass can’t board if their passport doesn’t
              match.
            </p>
            <p>
              Some sites tie the session to your device, so a copied cookie alone may not work. A bank
              may ask you to approve new payees in its app.
            </p>
          </div>
        ) : (
          <div>
            <h3>The gate accepts a valid ticket</h3>
            <p>
              Anyone holding a valid ticket can ride. If the shop only checks the cookie, it may show
              the scammer Alex’s orders without asking for a password.
            </p>
            <p>
              <b>Alex may notice nothing.</b> The original cookie is still in the browser, so the shop
              still works for Alex too.
            </p>
          </div>
        )}
      </div>
      <div className="tip">
        <ShieldCheck />
        <p>
          <b>Why didn’t MFA stop this?</b> Alex passed the check before the shop issued the cookie.
          To the shop, it can look like Alex is still browsing. Keep MFA on to protect new sign-ins.
        </p>
      </div>
      <p>
        <b>Why not ask every time?</b> Approving every click would make shopping frustrating. Sites
        often save extra prompts for riskier actions, like sending money.
      </p>
      <details>
        <summary>
          <ShieldCheck />
          How can I protect my sign-in cookie?
        </summary>
        <p>
          <b>Check for updates in the browser’s own menu or your device’s app store.</b> Close unexpected
          update pop-ups. A fake “I’m human” check that asks you to run a command can also install
          harmful software.
        </p>
        <p>
          <b>Check browser extensions too.</b> A dishonest add-on with broad permissions may be able
          to read sensitive site data. Remove extensions you don’t use or recognise.
        </p>
      </details>
    </>
  );
}

const endings = [
  {
    label: 'Close tab',
    browser: 'Cookie may remain',
    site: 'Session may stay active',
    description:
      'Closing a tab doesn’t sign you out. The next person might reopen the shop and see your orders.',
  },
  {
    label: 'Clear cookies',
    browser: 'Local cookie removed',
    site: 'Session may stay active',
    description:
      'The browser loses its ticket. Deleting it here doesn’t tell the shop to cancel it, so an existing copy might still work.',
  },
  {
    label: 'Sign out',
    browser: 'Cookie cleared or replaced',
    site: 'Current session cancelled',
    description:
      'In our shop, signing out cancels this ticket, including copies. Other signed-in devices have their own tickets. Sign out before leaving a shared computer.',
  },
  {
    label: 'Sign out everywhere',
    browser: 'Sign in again',
    site: 'All shop sessions cancelled',
    description:
      'The shop cancels every ticket for your account. If you suspect theft, look for “Devices” or “Active sessions” in account security. Some services let you remove devices individually.',
  },
];

function SignOut() {
  const [selected, choose] = useState(0);
  const option = endings[selected];
  return (
    <>
      <h2>Which action ends your visit?</h2>
      <p>Compare four ways to leave the shop on a shared computer.</p>
      <div className="options session-options" role="group" aria-label="Compare ways to leave">
        {endings.map(({ label }, i) => (
          <button key={label} aria-pressed={i === selected} onClick={() => choose(i)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className="split">
          <div className="draw">
            <h3>
              <Laptop />
              This browser
            </h3>
            <p>{option.browser}</p>
          </div>
          <div className="draw">
            <h3>
              <ShoppingBag />
              Practice Shop
            </h3>
            <p>{option.site}</p>
          </div>
        </div>
        <p>{option.description}</p>
      </div>
      <details>
        <summary>
          <LogOut />
          Forgot to sign out of a hotel TV?
        </summary>
        <p>
          On your own phone or computer, open the streaming service’s account settings. Look for
          the TV in the list of devices and sign it out.
        </p>
        <a href="https://help.netflix.com/en/node/128180" target="_blank" rel="noopener noreferrer">
          How to sign out a device remotely on Netflix <ExternalLink />
        </a>
      </details>
      <details>
        <summary>
          <Cookie />
          Clear cookies automatically when you close the browser
        </summary>
        <p>
          Some browsers can delete cookies and other site data on exit. You may lose saved preferences
          and need to sign in again. Still use the site’s sign-out button first.
        </p>
        <p>
          In Chrome on a computer, go to{' '}
          <b>
            Settings → Privacy and security → Site settings → Additional content settings → On-device
            site data
          </b>
          . Choose the option to delete saved data when you close all windows.
        </p>
        <a
          href="https://support.google.com/chrome/answer/14114868?hl=en-GB"
          target="_blank"
          rel="noopener noreferrer"
        >
          Chrome’s site data guide <ExternalLink />
        </a>
      </details>
    </>
  );
}

type Answer = { label: string; safe: boolean; reason: string };
function Decision({ question, choices }: { question: string; choices: Answer[] }) {
  const [picked, select] = useState<Answer>();
  return (
    <div className="safety-decision">
      <h3>{question}</h3>
      <div className="choices" role="group" aria-label={question}>
        {choices.map((choice) => {
          const active = picked?.label === choice.label;
          return (
            <button
              key={choice.label}
              aria-pressed={active}
              className={active ? (choice.safe ? 'right' : 'wrong') : ''}
              onClick={() => select(choice)}
            >
              <span aria-hidden="true">
                {active ? choice.safe ? <CircleCheck /> : <TriangleAlert /> : <ArrowRight />}
              </span>
              {choice.label}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked && (
          <div className={picked.safe ? 'feedback safe' : 'feedback warning'}>
            <b>{picked.safe ? 'Good choice' : 'Think twice'}</b>
            <p>{picked.reason}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FakeCheck() {
  const [checked, setChecked] = useState(false);
  return (
    <>
      <h2>Would you trust this verification check?</h2>
      <p>You’re tracking a delivery at the Practice Shop when a security check appears.</p>
      <div className="split decision-grid verification">
        <div className="mock-window">
          <div className="mock-bar">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <b>shop.example</b>
            <strong>Simulation</strong>
          </div>
          <div className="check-page">
            <h3>Security check</h3>
            <label className="check-box">
              <input
                type="checkbox"
                checked={checked}
                onChange={(event) => setChecked(event.target.checked)}
                aria-controls="verification-message"
              />
              Verify you are human
              <ShieldCheck aria-hidden="true" />
            </label>
            <div id="verification-message" aria-live="polite">
              {checked ? (
                <div className="check-prompt">
                  <strong>Additional verification required</strong>
                  <p>
                    Automatic verification failed. We’ve copied a verification code to your clipboard.
                  </p>
                  <p>
                    To finish this check, the copied code must be run in <b>Windows Run</b>.
                  </p>
                </div>
              ) : (
                <p>Complete the check above to view your delivery.</p>
              )}
            </div>
          </div>
          <small>Practice only. Nothing is copied or run.</small>
        </div>
        <div>
          {checked ? (
            <>
              <p className="check-context">
                Your <b>clipboard</b> holds the last thing you copied. <b>Windows Run</b> can start
                programs on your computer.
              </p>
              <Decision
                question="What would you do?"
                choices={[
                  {
                    label: 'Trust the check because it looks familiar',
                    safe: false,
                    reason:
                      'This scam is called ClickFix. The “code” could be a command that installs harmful software and steals your sign-in cookies. Close the tab without pasting anything.',
                  },
                  {
                    label: 'Close the page without running anything',
                    safe: true,
                    reason:
                      'A real human check stays in your browser. This scam, called ClickFix, tries to get you to run a hidden command. Check your delivery in the shop’s official app instead.',
                  },
                ]}
              />
            </>
          ) : (
            <>
              <h3>What would make you stop?</h3>
              <p>
                Tick the box in this example to see the next message. Pay attention to what it asks you
                to do, even if the page looks familiar.
              </p>
            </>
          )}
          <details>
            <summary>
              <ShieldCheck />
              What if I’ve seen this on a real website?
            </summary>
            <p>
              <b>Only ticked the box?</b> Close the tab. Don’t paste anything the page copied.
              A genuine human check won’t ask you to run a command, even on a site you know.
            </p>
            <p>
              <b>Already ran something?</b> Disconnect the device from the network and get trusted
              technical help. Use another trusted device to sign out of your accounts everywhere and
              change your passwords.
            </p>
            <a
              href="https://www.ownyouronline.govt.nz/news-and-alerts/social-engineering-scam-clickfix-using-websites-to-spread-malware/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the ClickFix warning from New Zealand’s NCSC <ExternalLink />
            </a>
          </details>
        </div>
      </div>
    </>
  );
}

const permissions = [
  {
    label: 'Extension',
    Icon: Puzzle,
    title: 'A new colour theme',
    request: 'Read and change data on all websites',
    reason:
      'A theme that only changes the browser frame shouldn’t need access to every page. A malicious extension with enough access could expose sensitive information or act on a site while you’re signed in.',
  },
  {
    label: 'Phone app',
    Icon: Smartphone,
    title: 'A torch app',
    request: 'Read contacts and text messages',
    reason:
      'Turning on a light doesn’t require contacts or messages. An app with this access could expose private conversations or sign-in codes.',
  },
  {
    label: 'Video call',
    Icon: MonitorCheck,
    title: 'A trusted video call app',
    request: 'Use the microphone during a call you started',
    reason:
      'The app needs your microphone so the other person can hear you. Grant access only while using the app if possible. You can turn it off again later.',
  },
];
function Permissions() {
  const [index, choose] = useState(0);
  const { Icon, title, request, reason } = permissions[index];
  return (
    <>
      <h2>Does this app need that permission?</h2>
      <p>
        Install software, browser extensions and phone apps only from trusted publishers or official
        stores. Check the developer and the access requested, even in a store.
      </p>
      <div className="options" role="group" aria-label="Permission examples">
        {permissions.map(({ label }, i) => (
          <button key={label} aria-pressed={index === i} onClick={() => choose(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className="split decision-grid">
        <div className="draw example">
          <Icon />
          <h3>{title}</h3>
          <p>Requested permission</p>
          <b>{request}</b>
        </div>
        <Decision
          key={title}
          question="Does the request make sense?"
          choices={[
            { label: 'Yes, it fits the job', safe: index === 2, reason },
            { label: 'No, it asks for too much', safe: index !== 2, reason },
          ]}
        />
      </div>
      <p className="note">
        These are examples only. Review app permissions in your phone settings and remove unused
        extensions in your browser.
      </p>
    </>
  );
}

function MailExample({ sealed }: { sealed: boolean }) {
  return (
    <svg className="mail-example" viewBox="0 0 116 82" fill="none" aria-hidden="true">
      <g stroke="#25304d" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <rect x="9" y="13" width="102" height="64" rx="6" fill="#25304d" />
        <rect x="5" y="8" width="102" height="64" rx="6" fill={sealed ? '#94decb' : '#fffaf0'} />
        {sealed ? (
          <>
            <path d="M7 70 56 32l49 38" />
            <path d="M6 13 51 46q5 4 10 0l45-33" fill="#d4f7e9" />
            <circle cx="56" cy="44" r="17" fill="#13755b" />
            <path d="M51 42v-4a5 5 0 0 1 10 0v4" stroke="white" />
            <rect x="48" y="42" width="16" height="11" rx="2" fill="white" stroke="none" />
            <path d="M56 46v3" stroke="#13755b" />
          </>
        ) : (
          <>
            <path d="M56 18v44" stroke="#d2b088" />
            <rect x="14" y="19" width="33" height="27" rx="2" fill="#b6dffc" />
            <circle cx="37" cy="27" r="4" fill="#f79739" stroke="none" />
            <path d="m15 40 11-10 8 8 5-4 7 6v5H15Z" fill="#74cbb4" />
            <path d="M15 56h27M65 43h31M65 51h31M65 59h22" />
            <rect x="81" y="16" width="16" height="18" rx="1" fill="#ffbc65" />
            <path d="M70 26q8-6 15 0t14-1" strokeWidth="1.6" />
          </>
        )}
      </g>
    </svg>
  );
}

const shopTraffic = [
  ['Username', sample.username],
  ['Password', sample.password],
  ['Sign-in cookie', '9b26fa…80a2'],
];

function CertificateWarning() {
  const [left, setLeft] = useState(false);
  return (
    <div className="certificate-scene">
      <div className="mock-window">
        <div className="mock-bar">
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <b>Practice browser</b>
        </div>
        <div className="certificate-message" aria-live="polite">
          {left ? (
            <>
              <CircleCheck />
              <h3>You left the site safely</h3>
              <p>If you need the shop, use its official app or call a number you already trust.</p>
              <button className="quiet" onClick={() => setLeft(false)}>
                <RotateCcw /> Show the warning again
              </button>
            </>
          ) : (
            <>
              <TriangleAlert />
              <h3>Your connection is not private</h3>
              <p>
                The security certificate for <b>shop.example</b> has expired.
              </p>
              <button onClick={() => setLeft(true)}>Back to safety</button>
            </>
          )}
        </div>
      </div>
      <div>
        <h3>What did the browser check?</h3>
        <p>
          A certificate is like an ID card for a web address. Your browser checks that the address
          matches, the certificate is still valid and it came from a trusted source.
        </p>
        <p>
          <b>Trust the warning, even on a familiar site.</b> Go back or close the tab. Don’t
          continue to the site, enter details or download anything.
        </p>
      </div>
    </div>
  );
}

function ConnectionDemo() {
  const [mode, setMode] = useState<'http' | 'https' | 'warning'>('http');
  return (
    <>
      <h2>HTTP vs HTTPS — who can read your details?</h2>
      <p>
        Compare what someone on the network could read when Alex signs in. Then try the certificate
        warning.
      </p>
      <div className="connection-controls">
        <div className="options" role="group" aria-label="Compare connections">
          <button aria-pressed={mode === 'http'} onClick={() => setMode('http')}>
            <LockOpen /> HTTP
          </button>
          <button aria-pressed={mode === 'https'} onClick={() => setMode('https')}>
            <Lock /> HTTPS
          </button>
          <button aria-pressed={mode === 'warning'} onClick={() => setMode('warning')}>
            <TriangleAlert /> Certificate warning
          </button>
        </div>
        {mode !== 'warning' && (
          <code>
            <b>{mode}://</b>shop.example
          </code>
        )}
      </div>
      {mode === 'warning' ? <CertificateWarning /> : <ConnectionExample encrypted={mode === 'https'} />}
      <div className="tip">
        <Globe />
        <p>
          <b>Does HTTPS mean you can trust a website?</b> No. A fake shop using HTTPS still gets
          your password. Check the address and stop if your browser shows a certificate warning.
        </p>
      </div>
    </>
  );
}

function ConnectionExample({ encrypted }: { encrypted: boolean }) {
  return (
    <div
      className={encrypted ? 'connection sealed' : 'connection'}
      aria-live="polite"
      aria-atomic="true"
    >
      <div>
        <div className="mail-route" aria-hidden="true">
          <span>
            <Laptop /> Browser
          </span>
          <MailExample key={String(encrypted)} sealed={encrypted} />
          <span>
            <ShoppingBag /> Shop
          </span>
        </div>
        {encrypted ? (
          <>
            <h3>HTTPS is like a sealed envelope</h3>
            <p>
              The browser checks the site’s certificate first. Encryption scrambles the details
              on the way so only Alex’s browser and the shop can read them.
            </p>
          </>
        ) : (
          <>
            <h3>HTTP is like a postcard</h3>
            <p>
              Anyone who sees the message on its way to the shop can read it in plain text.
              Don’t sign in over HTTP.
            </p>
          </>
        )}
      </div>
      <div>
        <table>
          <caption>What’s visible on the way</caption>
          <tbody>
            {shopTraffic.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>
                  {encrypted ? (
                    <span>
                      <Lock /> Encrypted
                    </span>
                  ) : (
                    <code>{value}</code>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          This shortened example lacks the <b>Secure</b> setting. The cookie in step 1 only
          travels over HTTPS.
        </p>
      </div>
    </div>
  );
}

function WifiPractice() {
  return (
    <>
      <h2>Banking on café Wi-Fi?</h2>
      <p>
        You’re waiting for lunch when you remember a bill is due. Your phone has mobile reception and the
        café offers free Wi-Fi.
      </p>
      <div className="split decision-grid">
        <div className="draw example">
          <Wifi />
          <h3>Two similar network names</h3>
          <p>
            “Corner Café” and “Free Corner Café” both appear on your phone. The names alone can’t tell
            you which one belongs to the café.
          </p>
        </div>
        <Decision
          question="How would you pay the bill?"
          choices={[
            {
              label: 'Switch to mobile data and open the bank’s app',
              safe: true,
              reason:
                'You’ve avoided the unfamiliar networks. If you don’t have mobile data, wait until you’re on a trusted connection.',
            },
            {
              label: 'Use whichever Wi-Fi has the strongest signal',
              safe: false,
              reason:
                'A strong signal doesn’t tell you who runs the network. Use mobile data or your own hotspot for sensitive logins. For casual browsing, confirm the network name with staff.',
            },
          ]}
        />
      </div>
      <div className="tip">
        <Globe />
        <p>
          <b>Does public Wi-Fi expose every cookie?</b> No. HTTPS still protects your details on
          the way to the site. If your browser warns that the connection isn’t private, stop.
          Don’t click through the warning to sign in.
        </p>
      </div>
    </>
  );
}

function ActionPlan() {
  return (
    <>
      <h2>What if someone else is using your account?</h2>
      <p>
        An unfamiliar sign-in alert or an order you didn’t make is a reason to act. Open the official app
        or site yourself.
      </p>
      <ul className="summary-list">
        <li>
          <Laptop />
          <span>
            <b>Use a trusted device.</b> If you suspect harmful software, take the affected device
            offline and get trusted help before signing in on it again.
          </span>
        </li>
        <li>
          <LogOut />
          <span>
            <b>Cancel the tickets.</b> In account security, sign out everywhere or remove unfamiliar
            sessions. Clearing cookies on one browser may leave other copies active.
          </span>
        </li>
        <li>
          <KeyRound />
          <span>
            <b>Secure the account.</b> Change the password, check recovery details and keep MFA on. If
            you’re locked out, contact the provider through its official support channel.
          </span>
        </li>
        <li>
          <ShieldCheck />
          <span>
            <b>Check for damage.</b> Review recent activity. If money or bank details are involved, call
            the bank immediately using a trusted number.
          </span>
        </li>
      </ul>
      <div className="tip">
        <Ticket />
        <p>
          <b>Remember the ticket.</b> MFA helps control who gets one. Signing out tells the site to stop
          accepting it.
        </p>
      </div>
    </>
  );
}

function Recap() {
  return (
    <>
      <h2>What we’ve learnt and why it matters</h2>
      <ul className="summary-list browser-recap">
        <li>
          <Cookie />
          <span>
            <b>A sign-in cookie is like a ticket.</b> Your browser shows it to the site so you
            don’t have to sign in on every page.
          </span>
        </li>
        <li>
          <ShieldCheck />
          <span>
            <b>Keep MFA on.</b> It protects new sign-ins. A stolen ticket may let someone use a
            session you’ve already approved.
          </span>
        </li>
        <li>
          <LogOut />
          <span>
            <b>Sign out on shared devices.</b> Closing a tab or turning off a hotel TV can leave
            your account open for the next person.
          </span>
        </li>
        <li>
          <MonitorCheck />
          <span>
            <b>Close the tab if a check asks you to run a command.</b> A fake verification code can
            hide instructions that install harmful software.
          </span>
        </li>
        <li>
          <Puzzle />
          <span>
            <b>Check app and extension permissions.</b> A simple colour theme has no reason to read
            every page you visit.
          </span>
        </li>
        <li>
          <Lock />
          <span>
            <b>Check the address as well as HTTPS.</b> A fake site can use HTTPS too. If your
            browser shows a certificate warning, go back or close the tab.
          </span>
        </li>
        <li>
          <Wifi />
          <span>
            <b>Use a trusted connection for banking.</b> A familiar Wi-Fi name doesn’t tell you who
            runs the network. If unsure, use mobile data.
          </span>
        </li>
      </ul>
    </>
  );
}

const activities = [
  CookieDemo, Tickets, SignOut, FakeCheck, Permissions, ConnectionDemo, WifiPractice, ActionPlan, Recap,
];
export default function BrowserSafety() {
  const [step, go] = useState(0);
  return (
    <LessonFrame title="Browser Safety" steps={steps} step={step} go={go} nextLesson="?email">
      {activities.map((Activity, i) => (
        <section key={steps[i]} hidden={step !== i} className="browser-lesson">
          <Activity />
        </section>
      ))}
    </LessonFrame>
  );
}
