import BreachReport from './BreachReport';
import { useState } from 'react';
import {
  ArrowRight,
  ShoppingBag,
  Mail,
  Camera,
  Lock,
  LockOpen,
  KeyRound,
  ShieldCheck,
  Smartphone,
  Fingerprint,
  Vault,
  Laptop,
  Globe,
  MailWarning,
} from 'lucide-react';

const accounts = [
  { name: 'Online shop', icon: ShoppingBag, phrase: 'orbit fern canoe velvet' },
  { name: 'Email', icon: Mail, phrase: 'cobalt plum fog engine' },
  { name: 'Photos', icon: Camera, phrase: 'saddle coral kite moon' },
];

export default function PasswordLab({
  name,
  password,
  step,
}: {
  name: string;
  password: string;
  step: number;
}) {
  const [unique, setUnique] = useState(false);
  const [visible, setVisible] = useState(false);
  const [retry, setRetry] = useState<'ready' | 'code' | 'blocked'>('ready');
  const [separate, setSeparate] = useState(false);
  return (
    <>
      <section className="lab" hidden={step !== 4}>
        <h2>How could someone get your password?</h2>
        <p>
          When a shop leaks readable passwords, anyone can see the password for <b>{name}</b>. If it
          stores fingerprints, someone with a stolen copy can still check guesses. Finding a match is
          called <b>hash cracking</b>.
        </p>
        <div className="split">
          <div className="draw">
            <h3>
              <Globe />
              Online at the shop
            </h3>
            <p>The shop can slow down or temporarily block sign-in after several wrong guesses.</p>
          </div>
          <div className="draw">
            <h3>
              <Laptop />
              Offline with a stolen copy
            </h3>
            <p>
              Someone with the saved hashes and salts can check guesses on their own computer. The shop
              can’t see or block these checks.
            </p>
          </div>
        </div>
        <p>
          <b>Offline guessing can be much faster.</b> A long, random password is hard to predict. A good
          shop also uses a slow calculation so each guess takes time.
        </p>
        <details>
          <summary>
            <MailWarning />
            What if someone sends a fake sign-in link?
          </summary>
          <p>
            A fake shop can collect a password as soon as you type it. Use your usual app or bookmark to
            check unexpected messages about an order.
          </p>
        </details>
      </section>
      <section className="lab" hidden={step !== 5}>
        <h2>How far does one leak spread?</h2>
        <p>
          The shop leaked your password. Compare what happens when all three sites use the same username
          and only ask for a password.
        </p>
        <div className="options" role="group" aria-label="Password setup">
          <button aria-pressed={!unique} onClick={() => setUnique(false)}>
            Reuse one password
          </button>
          <button aria-pressed={unique} onClick={() => setUnique(true)}>
            Different passwords
          </button>
        </div>
        <div className="accounts">
          {accounts.map(({ name, icon: Icon, phrase }, i) => {
            const exposed = !unique || i === 0;
            const State = exposed ? LockOpen : Lock;
            return (
              <div key={name} className={exposed ? 'exposed' : 'protected'}>
                <b>
                  <Icon />
                  {name}
                </b>
                <span>
                  {unique && i ? (phrase === password ? phrase + ' extra' : phrase) : password}
                </span>
                <small>
                  <State />
                  {i === 0
                    ? 'Password leaked'
                    : exposed
                      ? 'Same password works'
                      : 'Leaked password fails'}
                </small>
              </div>
            );
          })}
        </div>
        <div aria-live="polite">
          <div className="outcome">
            <h3>{unique ? '1 of 3 accounts at risk' : '3 of 3 accounts at risk'}</h3>
            <p>
              {unique
                ? 'Change the shop password. The leaked password can’t open your email or photos.'
                : 'The shop password also opens your email and photos. Anyone in your inbox could use password reset links to take over more accounts.'}
            </p>
          </div>
        </div>
        <p className="note">Keep these example passwords for practice only.</p>
      </section>
      <section className="lab mfa" hidden={step !== 6}>
        <div>
          <ShieldCheck className="mfa-icon" />
          <h2>Try logging in again with MFA</h2>
          <p>
            Multi-factor authentication (MFA) adds a second check. You have the leaked password, but you
            don’t have the owner’s phone. Try to sign in.
          </p>
        </div>
        <div className="shop-stage">
          <div className="shop-login">
            <div className="shop-brand">
              <ShoppingBag size={22} /> Practice Shop
            </div>
            <div className="progress" aria-hidden="true">
              <span />
              <span className={retry === 'ready' ? 'pending' : ''} />
            </div>
            {retry === 'ready' ? (
              <form
                key="credentials"
                autoComplete="off"
                onSubmit={(event) => {
                  event.preventDefault();
                  setVisible(false);
                  setRetry('code');
                }}
              >
                <small>Step 1 of 2</small>
                <h3>Sign in to your account</h3>
                <label>
                  Shop username
                  <input readOnly value={name} />
                </label>
                <label htmlFor="shop-secret">Shop password</label>
                <div className="secret-field">
                  <input
                    id="shop-secret"
                    type={visible ? 'text' : 'password'}
                    readOnly
                    value={password}
                  />
                  <button type="button" className="text-action" onClick={() => setVisible(!visible)}>
                    {visible ? 'Hide' : 'Show'}
                  </button>
                </div>
                <button type="submit">
                  Log in again <ArrowRight size={18} />
                </button>
              </form>
            ) : retry === 'code' ? (
              <form
                key="verification"
                autoComplete="off"
                onSubmit={(event) => {
                  event.preventDefault();
                  setRetry('blocked');
                }}
              >
                <small>
                  Step 2 of 2 · <b>Password accepted</b>
                </small>
                <h3>Verify your identity</h3>
                <p>
                  Open your authenticator app and enter the code for <b>{name}</b>.
                </p>
                <label>
                  6-digit code
                  <input
                    autoFocus
                    className="shop-code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="000000"
                    required
                    aria-describedby="practice-only"
                  />
                </label>
                <p id="practice-only">Practice only. Never enter a real code here.</p>
                <button type="submit">Verify code</button>
                <button type="button" className="text-action" onClick={() => setRetry('blocked')}>
                  I don’t have the code
                </button>
              </form>
            ) : (
              <div role="alert">
                <h3 className="failure notice">
                  <Lock size={21} /> Sign-in blocked
                </h3>
                <p>
                  The password was correct. Without a valid code from the owner’s phone, you can’t access
                  the account.
                </p>
                <button onClick={() => setRetry('ready')}>Reset this example</button>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="lab" hidden={step !== 7}>
        <h2>Let a password manager remember them</h2>
        <p>
          A password manager creates different passwords for you and keeps them in a locked collection
          called a <b>vault</b>.
        </p>
        <div className="tip">
          <Smartphone />
          <p>
            <b>Check your phone.</b> You may already have Apple’s Passwords app on iPhone or Google
            Password Manager on Android. Bitwarden and 1Password are two other options.
          </p>
        </div>
        <h3>Start with email</h3>
        <p>Other accounts often send password reset links to your inbox.</p>
        <ol className="guide">
          <li>
            Open your email account’s security settings and choose <b>Change password</b>.
          </li>
          <li>
            Generate a random password of at least 15 characters. Save it for the correct site and
            confirm the change.
          </li>
          <li>Check that autofill works. Repeat with a fresh password for each account.</li>
        </ol>
        <details>
          <summary>
            <Vault />
            Can the password manager company read my passwords?
          </summary>
          <p>
            Look for end-to-end encryption with a zero-knowledge design. Your device locks the vault
            before syncing. The provider stores the locked copy without the key needed to read it.
          </p>
          <p>
            A shop only needs a hash to check your password. Your manager needs the original to fill it
            in, so it encrypts the password and unlocks it on your device.
          </p>
        </details>
      </section>
      <section className="lab" hidden={step !== 8}>
        <h2>Keep your passwords and MFA separate</h2>
        <p>
          <b>Keep your MFA code generator outside your password vault.</b> Use a separate authenticator
          app or a physical security key.
        </p>
        <p>
          Imagine someone opens your vault and sees your email password. Can they get the next code too?
        </p>
        <div className="options" role="group" aria-label="Email code storage">
          <button aria-pressed={!separate} onClick={() => setSeparate(false)}>
            In the same vault
          </button>
          <button aria-pressed={separate} onClick={() => setSeparate(true)}>
            Separate authenticator
          </button>
        </div>
        <div className={separate ? 'outcome safe' : 'outcome warning'} aria-live="polite">
          <h3>
            {separate ? 'Email still asks for a code they don’t have' : 'Both sign-in steps are exposed'}
          </h3>
          <p>
            {separate
              ? 'The code is in a separate app. Access to the vault alone won’t get them into your email.'
              : 'Yes. The vault can generate the next code too. Waiting for the current code to expire won’t help.'}
          </p>
        </div>
        <h3>Protect the password manager too</h3>
        <p>
          Choose a long, unique master passphrase and enable MFA where available. Keep a spare key or
          printed recovery codes somewhere safe outside the vault so you can get back in if you lose your
          phone.
        </p>
      </section>
      <section className="lab" hidden={step !== 9}>
        <h2>What we’ve learnt and why it matters</h2>
        <ul className="summary-list">
          <li>
            <Fingerprint />
            <span>
              <b>A hash is a fingerprint.</b> The shop can check your password without saving a readable
              copy.
            </span>
          </li>
          <li>
            <KeyRound />
            <span>
              <b>Choose long, random passwords.</b> They’re harder to guess, even when someone has a
              stolen hash.
            </span>
          </li>
          <li>
            <Lock />
            <span>
              <b>Use a different password for each account.</b> A leak at the shop won’t open your email.
            </span>
          </li>
          <li>
            <ShieldCheck />
            <span>
              <b>Turn on MFA.</b> The correct password alone couldn’t get you into the shop.
            </span>
          </li>
          <li>
            <Vault />
            <span>
              <b>Use a password manager.</b> It remembers each login for you. Keep your second factor
              separate so opening the vault doesn’t give someone both.
            </span>
          </li>
        </ul>
      </section>
      <section className="lab" hidden={step !== 10}>
        <BreachReport />
      </section>
    </>
  );
}
