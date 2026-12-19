import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

const findings = [
  {
    title: 'Finding 1 · Common passwords',
    count: 120000,
    noMfa: 80000,
    detail:
      'These customers chose common passwords, including words seen in earlier leaks. A salt changes the fingerprint but can’t make a familiar password unpredictable.',
  },
  {
    title: 'Finding 2 · Personal details in the same database',
    count: 30000,
    noMfa: 10000,
    detail:
      'These customers used personal details in their passwords. The same details were readable in the stolen records.',
  },
  {
    title: 'Finding 3 · Password reuse across sites',
    count: 50000,
    noMfa: 30000,
    detail:
      'An earlier leak at a photo site included 100,000 usernames also found among the remaining shop accounts. A matching username alone doesn’t tell us whether the passwords match.',
  },
];
const format = (n: number) => n.toLocaleString('en-AU');

export default function BreachReport() {
  const [step, advance] = useState(0);
  const [allMfa, protect] = useState(false);
  const reports = findings.slice(0, step);
  const total = reports.reduce((sum, item) => sum + item.count, 0);
  const exposed = reports.reduce((sum, item) => sum + item.noMfa, 0);
  const final = step > findings.length;
  const risk = allMfa ? 0 : exposed;
  return (
    <div className="breach">
      <div className="report-label">Fictional breach report · Illustrative figures</div>
      <h2>How many of the shop’s 1,000,000 passwords were exposed?</h2>
      {step === 0 && (
        <>
          <p>
            The stolen database contained salted hashes. Reveal each finding to see how many passwords
            became known, then check how much difference MFA made.
          </p>
          <div className="finding">
            <h3>How could anyone find a password?</h3>
            <p>
              Someone with a copy can compare fingerprints offline, just as the shop did when you signed
              in. The salt is saved alongside the hash.
            </p>
            <p>
              <b>A match means the hash has been cracked.</b> It doesn’t tell us whether the password
              alone will get someone in.
            </p>
          </div>
        </>
      )}
      <div aria-live="polite">
        {!final &&
          reports.slice(-1).map((item) => (
            <div className="finding" key={item.title}>
              <h3>{item.title}</h3>
              <b>
                +{format(item.count)} {step === 3 ? 'additional passwords exposed' : 'hashes cracked'}
              </b>
              <p>{item.detail}</p>
              {step === 2 && (
                <div className="record-example">
                  <b>One fictional customer record</b>
                  <dl>
                    <dt>Customer</dt>
                    <dd>Sam Taylor</dd>
                    <dt>Date of birth</dt>
                    <dd>14 May 1988</dd>
                    <dt>Password hash</dt>
                    <dd>7bc4…e91a (shortened)</dd>
                  </dl>
                  <p>
                    <b>Password recovered later</b> · <code>SamT1988</code>
                  </p>
                  <p>Sam’s name and birth year were already visible in the record.</p>
                </div>
              )}
              {step === 3 && (
                <div className="record-example">
                  <b>What happened to those 100,000 accounts?</b>
                  <dl>
                    <dt>50,000</dt>
                    <dd>Different password · No new exposure</dd>
                    <dt>50,000</dt>
                    <dd>Reused password · Shop password exposed too</dd>
                  </dl>
                  <p>
                    Even a strong password can leak elsewhere. Using a different password at each site
                    keeps one leak from spreading.
                  </p>
                </div>
              )}
            </div>
          ))}
        {step > 0 && (
          <div className="tally">
            <b>
              {format(total)} of 1,000,000 {step >= 3 ? 'passwords exposed' : 'hashes cracked'}
            </b>
            <div className="track">
              <span style={{ width: total / 10000 + '%' }} />
            </div>
            {format(1000000 - total)} passwords still unknown
          </div>
        )}
        {final && (
          <>
            <h3>Does an exposed password mean someone can sign in?</h3>
            <p>Assume the passwords still work and the person has no second factor.</p>
            <div className="impact">
              <div>
                <b>{format(risk)}</b>Password alone lets someone in
              </div>
              <div>
                <b>{format(total - risk)}</b>MFA still blocks sign-in
              </div>
            </div>
            <p>
              {allMfa
                ? 'The same passwords are exposed, but every sign-in now needs another check.'
                : 'In this example, 60% of the exposed accounts had no MFA.'}
            </p>
          </>
        )}
      </div>
      {final ? (
        <>
          <button onClick={() => protect(!allMfa)}>
            {allMfa ? 'Show original results' : 'What if everyone used MFA?'}
          </button>
          <p>
            <b>If this happens to you</b>, open the official app, change the exposed password everywhere
            you used it and turn on MFA.
          </p>
          <button
            className="replay"
            onClick={() => {
              advance(0);
              protect(false);
            }}
          >
            <RotateCcw size={17} /> Replay report
          </button>
        </>
      ) : (
        <button onClick={() => advance(step + 1)}>
          {
            [
              'Reveal first finding',
              'Reveal next finding',
              'Reveal password reuse',
              'Check MFA coverage',
            ][step]
          }{' '}
          <ArrowRight size={18} />
        </button>
      )}
      <p className="note">Each account counts once. These figures are made up for practice.</p>
    </div>
  );
}
