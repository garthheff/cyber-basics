import LessonFrame from './LessonFrame';
import PasswordLab from './PasswordLab';
import { useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  RotateCcw,
  ShoppingBag,
  ShieldCheck,
  Fingerprint,
  CircleCheck,
  TriangleAlert,
} from 'lucide-react';
import Artwork from './Artwork';

async function derive(password: string, salt: Uint8Array<ArrayBuffer>) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const result = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' },
    key,
    256,
  );
  return Array.from(new Uint8Array(result), (x) => x.toString(16).padStart(2, '0')).join('');
}
function HashDemo({
  password,
  salt,
  hash,
}: {
  password: string;
  salt: Uint8Array<ArrayBuffer>;
  hash: string;
}) {
  const [changed, toggle] = useState(false);
  const [extra, setExtra] = useState('');
  const [error, setError] = useState(false);
  const [waiting, setWaiting] = useState(false);
  async function change() {
    if (!extra) {
      setWaiting(true);
      setError(false);
      try {
        setExtra(await derive(password + 'x', salt));
      } catch {
        setError(true);
        return;
      } finally {
        setWaiting(false);
      }
    }
    toggle(!changed);
  }
  return (
    <div className="experiment">
      <p>
        Try changing a copy of your password. The salt stays the same, and your account won’t change.
      </p>
      <div className="practice-value">
        <div>
          <b>Practice password</b>
          <code>
            {password}
            {changed && <mark>x</mark>}
          </code>
        </div>
        <button type="button" disabled={waiting} onClick={change}>
          {waiting ? 'Calculating…' : changed ? 'Remove the x' : 'Add an x'}
        </button>
      </div>
      {error && <p role="alert">Couldn’t calculate the new hash. Please try again.</p>}
      <div className="split comparison">
        <div>
          <b>Saved at registration</b>
          <code>{hash}</code>
        </div>
        <div>
          <b>Practice fingerprint</b>
          <code>
            {Array.from(changed ? extra : hash, (c, i) =>
              c === hash[i] ? c : <mark key={i}>{c}</mark>,
            )}
          </code>
        </div>
      </div>
      <div className={changed ? 'outcome warning' : 'outcome safe'} aria-live="polite">
        <b>{changed ? 'Different fingerprints' : 'Matching fingerprints'}</b>
        <p>
          {changed
            ? 'Every highlighted character changed, even though you added just one letter. Remove the x to bring back the original fingerprint.'
            : 'The same password and salt produce the same fingerprint every time. That’s how the shop can recognise your password.'}
        </p>
      </div>
    </div>
  );
}

const example = 'Mango train 42!';
const steps = [
  'Register',
  'Storage',
  'Try hashing',
  'Log in',
  'Password theft',
  'Password reuse',
  'MFA',
  'Password managers',
  'Vault safety',
  'Recap',
  'Breach report',
];
export default function Passwords() {
  const [step, go] = useState(0);
  const loginForm = useRef<HTMLFormElement>(null);

  const [account, save] = useState<{
    name: string;
    password: string;
    salt: Uint8Array<ArrayBuffer>;
    hash: string;
  }>();
  const [attempt, compare] = useState('');
  const [result, show] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('nickname')),
      password = String(data.get('practice'));
    setBusy(true);
    compare('');
    show('');
    try {
      const salt = account?.salt ?? crypto.getRandomValues(new Uint8Array(16));
      const hash = await derive(password, salt);
      if (!account) {
        save({ name, password, salt, hash });
        go(1);
      } else {
        if (name === account.name) compare(hash);
        show(
          name !== account.name
            ? 'No account with that username.'
            : hash === account.hash
              ? 'The hashes match. You’re signed in!'
              : 'The hashes differ. Login failed. Try again.',
        );
      }
    } catch {
      show('Unable to run the password check. Open this lesson on localhost or HTTPS.');
    } finally {
      setBusy(false);
    }
  }
  function clearResult() {
    compare('');
    show('');
  }
  function form(login = false) {
    return (
      <form
        className="account-form"
        ref={login ? loginForm : undefined}
        key={String(login)}
        onInput={clearResult}
        onSubmit={submit}
        autoComplete="off"
      >
        <label>
          Fake username
          <input
            disabled={busy}
            required
            maxLength={40}
            name="nickname"
            defaultValue={account?.name ?? 'SunnyFox'}
          />
        </label>
        <label>
          Fake password
          <input
            disabled={busy}
            required
            maxLength={128}
            name="practice"
            spellCheck={false}
            defaultValue={login ? account?.password : example}
            placeholder="Type your fake password"
          />
        </label>
        <button disabled={busy}>
          {busy ? 'Checking…' : login ? 'Log in' : 'Register'} <ArrowRight size={18} />
        </button>
      </form>
    );
  }
  return (
    <LessonFrame
      title="Password Security"
      steps={steps}
      step={step}
      go={go}
      navigation={!!account}
      busy={busy}
      nextLesson="?phishing"
    >
      <section hidden={step !== 0}>
        {account ? (
          <>
            <h2>Practice account ready</h2>
            <p>
              You registered as <b>{account.name}</b>. Continue with this account or start over to clear
              the details and reset the activities.
            </p>
            <button
              onClick={() => {
                save(undefined);
                clearResult();
              }}
              disabled={busy}
            >
              <RotateCcw /> Start over
            </button>
          </>
        ) : (
          <div className="registration">
            <div className="register-intro">
              <Artwork kind="lock" />
              <h2>Register at the shop</h2>
              <p>
                Where does your password go when you register? Create a pretend account to see what the
                shop saves.
              </p>
            </div>
            <div className="register-form">
              <div className="shop-brand">
                <ShoppingBag /> Practice Shop
              </div>
              <p>Use the example or make up your own details.</p>
              {form()}
              <p className="privacy">
                <ShieldCheck />
                Use fake details only. They’re visible in this lesson and clear when you refresh.
              </p>
            </div>
          </div>
        )}
      </section>
      <section hidden={step !== 1}>
        <h2>What the shop saves</h2>
        <p>
          A <b>hash</b> is a digital fingerprint of your password. Imagine leaving a thumbprint on paper.
          You can compare two prints, but you can’t turn the ink back into a thumb.
        </p>
        <div className="split">
          {['Poor security · Plaintext', 'Better security · Salted hash'].map((title, i) => (
            <table key={title}>
              <caption>{title}</caption>
              <tbody>
                <tr>
                  <th>Username</th>
                  <td>{account?.name ?? '—'}</td>
                </tr>
                <tr>
                  <th>{i ? 'Hash' : 'Password'}</th>
                  <td>
                    <code>{(i ? account?.hash : account?.password) ?? '—'}</code>
                  </td>
                </tr>
                {i === 1 && account && (
                  <tr>
                    <th>Salt</th>
                    <td>
                      <code>
                        {Array.from(account.salt, (x) => x.toString(16).padStart(2, '0')).join('')}
                      </code>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          ))}
        </div>
        <p>
          Anyone who sees the plaintext table can read your password. <b>With a hash, the shop
          can check your password without keeping a copy of it.</b> When you sign in, the shop
          makes a fingerprint of what you type and compares it with the one it saved.
          That’s why, if you forget your password, the shop can help you reset it but can’t
          tell you what it was.
        </p>
        <div className="tip">
          <Fingerprint />
          <p>
            <b>What’s the salt?</b> Each account gets a random value. The shop mixes it with the password
            so identical passwords get different fingerprints.
          </p>
        </div>
      </section>
      {account && (
        <section hidden={step !== 2}>
          <h2>What changes a fingerprint?</h2>
          <HashDemo {...account} />
        </section>
      )}
      {account && (
        <section hidden={step !== 3}>
          <h2>Log in to the shop</h2>
          <p>
            Change one letter, then try the original. The shop uses the same salt to make a new
            fingerprint and compares it with the saved one.
          </p>
          {form(true)}
          {result && (
            <div role="status" className={attempt === account.hash ? 'success' : 'failure'}>
              {attempt === account.hash ? <CircleCheck /> : <TriangleAlert />}
              {result}
            </div>
          )}
          {attempt && (
            <div className="split comparison">
              <div>
                <b>Saved when you registered</b>
                <code>{account.hash}</code>
              </div>
              <div>
                <b>Made from your login attempt</b>
                <code>{attempt}</code>
              </div>
            </div>
          )}
          {attempt === account.hash ? (
            <p>
              <b>Exact match</b> · The shop can confirm your password without storing a readable copy.
            </p>
          ) : (
            result && (
              <button
                className="quiet"
                onClick={() => {
                  loginForm.current?.reset();
                  clearResult();
                }}
              >
                <RotateCcw />
                Restore original details
              </button>
            )
          )}
        </section>
      )}
      {!account && result && (
        <div role="status" className="failure">
          {result}
        </div>
      )}
      {account && <PasswordLab step={step} name={account.name} password={account.password} />}
    </LessonFrame>
  );
}
