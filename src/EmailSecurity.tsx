import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2, CircleAlert, ExternalLink, Image, Inbox, KeyRound, LockKeyhole, Mail,
  MailCheck, MailOpen, MessagesSquare, Send, ShieldCheck, ShoppingBag, Smartphone, Tv,
} from 'lucide-react';
import LessonFrame from './LessonFrame';
import './email-security.css';

const steps = ['Inbox', 'Reset email', 'Lost access', 'Protection', 'Warning signs', 'Recap'];
const recoveryGuide = 'https://www.cyber.gov.au/guidance/recover-from-email-and-online-account-compromise';
const address = 'alex@example.test';

const accounts = [
  {
    name: 'Wattle Shop', icon: ShoppingBag, type: 'Online shop', time: '9:42 am',
    subject: 'Your order is on its way',
    body: 'Hi Alex, your new walking shoes will arrive on Friday at 12 Wattle Street, Adelaide.',
    insight: 'Even a receipt can reveal where you live. Changing the shop password won’t remove the address from old emails.',
    backup: null,
  },
  {
    name: 'Lark Photos', icon: Image, type: 'Cloud photos', time: '8:15 am',
    subject: 'Your photos are backed up',
    body: 'Hi Alex, we’ve saved 84 new photos to your private album “Family holiday”.',
    insight: 'The photos are in a separate account. This inbox is where the photo service sends Alex a password reset email.',
    backup: 'Saved recovery code',
  },
  {
    name: 'Circle Chat', icon: MessagesSquare, type: 'Social media', time: 'Yesterday',
    subject: 'Jess sent you a message',
    body: 'Jess wrote, “See you at Mum’s on Sunday. I’ll bring the cake!”',
    insight: 'A message preview can reveal private conversations, even when the social media account has its own password.',
    backup: 'Verified mobile number',
  },
  {
    name: 'Movie Club', icon: Tv, type: 'Streaming', time: 'Monday',
    subject: 'Your subscription has renewed',
    body: 'Thanks, Alex. Your monthly payment of $12.99 went through. Your next payment is due on 14 June.',
    insight: 'A subscription receipt tells you where you have an account. It doesn’t mean the email alone is enough to sign in.',
    backup: null,
  },
];

function PracticeInbox() {
  const [selected, open] = useState(accounts[0]);
  return (
    <>
      <h2>How much does your inbox give away?</h2>
      <p>
        Think about the accounts you’ve opened with the same email address. Pick a message in
        Alex’s fictional inbox to see what someone with access could learn.
      </p>
      <div className="email-window">
        <div className="email-bar"><Inbox /> Practice inbox <small>{address}</small></div>
        <div className="email-panes">
          <div className="email-rows" role="group" aria-label="Inbox messages">
            {accounts.map((account) => (
              <button
                key={account.name}
                aria-pressed={selected === account}
                onClick={() => open(account)}
              >
                <account.icon />
                <span>{account.name}<small>{account.subject}</small></span>
              </button>
            ))}
          </div>
          <div className="email-reading" aria-live="polite" aria-atomic="true">
            <div className="email-byline"><b>{selected.name}</b><small>{selected.time}</small></div>
            <h3>{selected.subject}</h3>
            <p>{selected.body}</p>
            <div className="tip"><MailOpen /><p>{selected.insight}</p></div>
          </div>
        </div>
      </div>
    </>
  );
}

function useRevealResult(changed: boolean | undefined) {
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (changed !== undefined) result.current?.scrollIntoView({ block: 'nearest' });
  }, [changed]);
  return result;
}

function ResetEmail() {
  const [sent, setSent] = useState(false);
  const explanation = useRevealResult(sent);
  return (
    <>
      <h2>Where does “Forgot password?” lead?</h2>
      <p>
        Alex has forgotten the password for the family photos. Request a reset in the practice
        app and watch the inbox. Nothing leaves this page.
      </p>
      <div className="split email-demo">
        <div className="email-window">
          <div className="email-bar"><Image /> Lark Photos</div>
          <div className="email-reading">
            <h3>Forgot your password?</h3>
            <p>We’ll send instructions to the email address on your account.</p>
            <b className="email-address">{address}</b>
            <button disabled={sent} onClick={() => setSent(true)}>
              {sent ? <><MailCheck /> Reset email sent</> : <><Send /> Send reset email</>}
            </button>
          </div>
        </div>
        <div className="email-window">
          <div className="email-bar"><Inbox /> Practice inbox <small>{sent ? '1 new message' : 'No new mail'}</small></div>
          <div className="email-reading" aria-live="polite">
            {sent ? (
              <>
                <div className="email-byline"><b>Lark Photos</b><small>Just now</small></div>
                <h3>Reset your Lark Photos password</h3>
                <p>Hi Alex, we received your request to choose a new password. If you didn’t ask for this, leave the link alone.</p>
                <small className="email-sample">Example only · No live reset link</small>
              </>
            ) : (
              <div className="email-empty"><Mail />Your reset email will appear here.</div>
            )}
          </div>
        </div>
      </div>
      {sent && (
        <div className="tip" ref={explanation}>
          <KeyRound />
          <p>
            <b>Why does the inbox matter?</b> Lark Photos treats access to this email as proof
            it’s Alex. Anyone reading the inbox could get the same reset link. Some services ask
            for a second check too.
          </p>
        </div>
      )}
    </>
  );
}

function LostAccess() {
  const [lost, setLost] = useState(false);
  const [backups, setBackups] = useState(false);
  const available = accounts.filter((a) => !lost || (backups && a.backup)).length;
  return (
    <>
      <h2>One inbox, four accounts</h2>
      <p>
        Alex uses a different password for each service, but all four send resets to the same
        inbox. If Alex forgets a password, which accounts still have a way back in?
      </p>
      <div className="email-options">
        <button onClick={() => setLost(!lost)}>
          {lost ? <MailCheck /> : <LockKeyhole />}
          {lost ? 'Restore inbox access' : 'Lose inbox access'}
        </button>
        <button className="replay" onClick={() => setBackups(!backups)}>
          <KeyRound /> {backups ? 'Compare without backups' : 'Compare with backups'}
        </button>
      </div>
      <div className="email-window" aria-live="polite" aria-atomic="true">
        <div className="email-bar">
          <Inbox /> {lost ? 'Inbox unavailable' : 'Inbox available'}
          <b>{available} of {accounts.length} have a reset option</b>
        </div>
        {accounts.map(({ name, icon: Icon, type, backup }) => {
          const alternative = backups && backup;
          const blocked = lost && !alternative;
          return (
            <div className="email-account" key={name}>
              <Icon />
              <div><b>{name}</b><small>{type}</small></div>
              <span className={blocked ? 'blocked' : ''}>
                {blocked ? <CircleAlert /> : <CheckCircle2 />}
                {blocked ? 'No reset available' : alternative ? (lost ? alternative : 'Email or ' + alternative.toLowerCase()) : 'Email reset'}
              </span>
            </div>
          );
        })}
      </div>
      <p className="email-note">
        <b>Existing passwords still work.</b>
        {backups
          ? ' In this example, Alex set up two backup options in advance. Each service offers different ways to get back in.'
          : ' Only the reset options change. Compare what happens if Alex set up other ways to recover two accounts in advance.'}
      </p>
    </>
  );
}

const protections = [
  {
    icon: KeyRound, action: 'Use a unique email password',
    question: 'The online shop leaks its passwords.',
    before: 'Alex reused the shop password for email. That same password now puts the inbox at risk.',
    after: 'The leaked shop password won’t work for email. Use a password manager to create and save a long, unique one.',
  },
  {
    icon: Smartphone, action: 'Turn on MFA',
    question: 'Someone knows the email password.',
    before: 'The password alone could be enough to sign in on a new device.',
    after: 'This sign-in also needs approval on Alex’s phone. Only approve a sign-in you started yourself.',
  },
  {
    icon: MailCheck, action: 'Save a backup code offline',
    question: 'Alex loses the phone used for sign-in.',
    before: 'Alex can’t approve the sign-in and may need help from the email provider to get back in.',
    after: 'Alex can use a one-time backup code instead. If your provider offers codes, keep them somewhere safe outside the inbox, such as a locked drawer.',
  },
];

function ProtectInbox() {
  const [enabled, setEnabled] = useState<string[]>([]);
  return (
    <>
      <h2>How would you protect the inbox?</h2>
      <p>
        Try switching on each protection in these three separate examples.
        Multi-factor authentication (MFA) means proving it’s you in more than one way.
      </p>
      <div className="email-settings">
        {protections.map(({ icon: Icon, action, question, before, after }) => {
          const on = enabled.includes(action);
          return (
            <div key={action}>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label={action}
                onClick={() => setEnabled(on ? enabled.filter((item) => item !== action) : [...enabled, action])}
              >
                <Icon /> {action} <span>{on ? 'On' : 'Off'}</span>
              </button>
              <div aria-live="polite">
                <b>{question}</b>
                <p>{on ? after : before}</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="email-note">
        <b>On your own account,</b> open your email provider’s security settings. Check that you
        still control the recovery phone number or email address on file.
      </p>
    </>
  );
}

function WarningSigns() {
  const [safe, setSafe] = useState<boolean>();
  const response = useRevealResult(safe);
  return (
    <>
      <h2>“Did you really send me this?”</h2>
      <p>
        A friend calls Alex about a strange email. Alex opens the usual mail app and finds
        this message in the Sent folder. Alex didn’t send it. What would you do?
      </p>
      <div className="email-window">
        <div className="email-bar"><Send /> Sent <small>Today, 10:03 am</small></div>
        <div className="email-reading">
          <div className="email-byline"><b>To Jess</b><small>From {address}</small></div>
          <h3>Can you help me out?</h3>
          <p>Hi Jess, I’m stuck at the shops. Can you pay a bill for me? I’ll pay you back tonight.</p>
        </div>
      </div>
      <div className="email-options">
        <button className="replay" onClick={() => setSafe(false)}>Just delete the email</button>
        <button className="replay" onClick={() => setSafe(true)}>Warn Jess and secure the account</button>
      </div>
      {safe !== undefined && (
        <div className="email-response" ref={response}>
          <div role="status" className={safe ? '' : 'failure'}>
            {safe ? <CheckCircle2 /> : <CircleAlert />}
            {safe
              ? 'Good call. Jess knows to ignore the request, and Alex can act to stop more messages.'
              : 'Deleting the sent copy won’t remove it from Jess’s inbox or stop someone sending more.'}
          </div>
          <ol>
            <li><b>Call Jess</b> and warn other contacts. If money has been sent, contact the bank immediately.</li>
            <li><b>Use a trusted device.</b> Open the email provider’s usual app or website, change the password and sign out other devices. If locked out, use the provider’s recovery service.</li>
            <li><b>Check what changed.</b> Review MFA and recovery details. Remove unfamiliar forwarding rules that could send copies of mail elsewhere. Check connected accounts too.</li>
          </ol>
          <GuideLink />
        </div>
      )}
    </>
  );
}

function GuideLink() {
  return (
    <a className="email-guide" href={recoveryGuide} target="_blank" rel="noopener noreferrer">
      Australian Cyber Security Centre recovery guide <ExternalLink aria-hidden="true" />
    </a>
  );
}

function Recap() {
  return (
    <>
      <h2>What we’ve learnt and why it matters</h2>
      <ul className="summary-list">
        <li><Inbox /><span><b>Your inbox can be a way back into other accounts.</b> It holds reset messages as well as private details in receipts and conversations.</span></li>
        <li><ShieldCheck /><span><b>Give email its own strong password and turn on MFA.</b> A leak elsewhere is less likely to put your inbox at risk.</span></li>
        <li><KeyRound /><span><b>Plan for a lost phone.</b> Keep recovery details up to date and store backup codes somewhere safe that you can reach without your email.</span></li>
        <li><Mail /><span><b>Unexpected reset email?</b> It doesn’t prove someone got in. Leave the link alone and check account activity through the usual app or website.</span></li>
        <li><Send /><span><b>Sent mail you don’t recognise?</b> Warn contacts and secure your account. Friends may trust a message because it came from you.</span></li>
      </ul>
      <GuideLink />
    </>
  );
}

const activities = [PracticeInbox, ResetEmail, LostAccess, ProtectInbox, WarningSigns, Recap];

export default function EmailSecurity() {
  const [step, go] = useState(0);
  return (
    <LessonFrame title="Email Security" steps={steps} step={step} go={go}>
      {activities.map((Activity, i) => (
        <section className="email-lesson" key={steps[i]} hidden={step !== i}>
          <Activity />
        </section>
      ))}
    </LessonFrame>
  );
}
