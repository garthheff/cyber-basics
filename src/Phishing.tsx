import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CircleCheck,
  Eye,
  EyeOff,
  Inbox,
  Landmark,
  Mail,
  MessageCircle,
  MessageSquare,
  Package,
  RotateCcw,
  TriangleAlert,
  UserRound,
} from 'lucide-react';
import Artwork from './Artwork';

const scenarios = [
  {
    channel: 'Email',
    Icon: Mail,
    avatar: Landmark,
    sender: 'River Bank',
    address: 'alerts@quick-verify.example',
    time: '9:41 am',
    subject: (
      <>
        Your account will close in <span className="clue">10 minutes!</span>
      </>
    ),
    body: null,
    clues:
      'The address doesn’t match the bank’s name. The deadline pushes you to share a password before you can check.',
    options: [
      [
        'Follow the email link',
        'A link in an unexpected email can lead to a copy of the bank’s sign-in page.',
      ],
      ['Open my usual banking app', ''],
      [
        'Reply to check if it’s real',
        'A reply goes to the sender. If that’s a scammer, they can simply say yes.',
      ],
    ],
    advice: 'Check the warning in your usual banking app or call the number on your card.',
    takeaway: 'Check a bank alert in your usual app.',
  },
  {
    channel: 'Text message',
    Icon: MessageSquare,
    avatar: Package,
    sender: 'Parcel update',
    address: 'Unknown number',
    time: '11:08 am',
    subject: 'Delivery on hold',
    body: 'A small redelivery fee is due today. Pay using the link in this text.',
    clues:
      'A small fee can seem harmless. An unexpected payment request with a deadline is a reason to stop and check.',
    options: [
      ['Check my original order in the shop’s app', ''],
      ['Pay the small fee in the text', 'Even a tiny payment can expose your card details.'],
      [
        'Text back with my address',
        'Replying shares personal details with someone you haven’t verified.',
      ],
    ],
    advice:
      'Check the original order in the shop’s app or your account on its website. Use the tracking details there.',
    takeaway: 'Check a delivery against your original order.',
  },
  {
    channel: 'Chat message',
    Icon: MessageCircle,
    avatar: UserRound,
    sender: 'Jamie',
    address: 'Saved contact',
    time: '4:20 pm',
    subject: 'A favour from a friend',
    body: 'Can you send me the sign-in code that just came to your phone? I’m locked out.',
    clues:
      'A familiar profile can be taken over. A sign-in code can give someone access to your account.',
    options: [
      ['Ask in this chat if it’s really Jamie', 'Someone using Jamie’s account could answer for them.'],
      [
        'Forward the code to help',
        'A code can approve a sign-in. Forwarding it could let someone into your account.',
      ],
      ['Keep the code private and call Jamie', ''],
    ],
    advice: 'Keep the code to yourself. Call Jamie on a number you already know to check what happened.',
    takeaway: 'Keep sign-in codes private, even with friends.',
  },
] as const;

function Message({
  index,
  answered,
  chooseLink,
}: {
  index: number;
  answered: boolean;
  chooseLink: () => void;
}) {
  const [hints, showHints] = useState(false);
  const {
    channel,
    Icon,
    avatar: Avatar,
    sender,
    address,
    time,
    subject,
    body,
    clues,
  } = scenarios[index];
  return (
    <article className={'inbox ' + (hints ? 'show-clues' : '')} aria-label="Fictional message">
      <div className="inbox-bar">
        <span>
          <Inbox />
          Practice inbox
        </span>
        <span>
          <Icon />
          {channel}
        </span>
      </div>
      <div className="message">
        <div className="sender">
          <span className={'avatar avatar-' + index}>
            <Avatar />
          </span>
          <div>
            <b>{sender}</b>
            <div>
              <span className="clue">{address}</span>
            </div>
          </div>
          <span className="time">{time}</span>
        </div>
        {body === null ? (
          <div className="email">
            <h2>{subject}</h2>
            <p>Hello Alex,</p>
            <p>
              <button
                type="button"
                className="faux-link"
                onClick={chooseLink}
                disabled={answered}
                aria-label="Choose the simulated email link"
              >
                Click here
              </button>{' '}
              to <span className="clue">confirm your password</span> immediately.
            </p>
            <p>River Bank Support</p>
          </div>
        ) : (
          <div className="chat">
            <h2>{subject}</h2>
            <p>
              <span className="clue">{body}</span>
            </p>
          </div>
        )}
      </div>
      <div className="clues">
        <button
          className="quiet"
          aria-expanded={hints}
          aria-controls="clue-text"
          onClick={() => showHints(!hints)}
        >
          {hints ? <EyeOff /> : <Eye />}
          {hints ? 'Hide clues' : 'Show clues'}
        </button>
        <p id="clue-text" hidden={!hints}>
          {clues}
        </p>
      </div>
    </article>
  );
}

export default function Phishing() {
  const [index, go] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const finished = index === scenarios.length;
  const item = scenarios[index];
  const selected = answers[index];
  const answered = selected !== undefined;
  const reason = answered ? item.options[selected][1] : '';
  const feedback = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (answered) {
      feedback.current?.focus({ preventScroll: true });
      feedback.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [answered]);
  const correct = answers.filter((answer, i) => !scenarios[i].options[answer][1]).length;
  function navigate(next: number) {
    if (!next) setAnswers([]);
    go(next);
    title.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  return (
    <>
      <div className="quiz-heading">
        <Artwork kind="mail" />
        <div>
          <h1 ref={title} tabIndex={-1}>
            Spotting Phishing
          </h1>
          <p>
            In a phishing scam, someone pretends to be a person or business you trust to get your money
            or personal details.
          </p>
        </div>
        <div className="scenario-meter" aria-live="polite">
          {finished ? (
            'Practice complete'
          ) : (
            <>
              Scenario {index + 1} of {scenarios.length}
            </>
          )}
          <div>
            {scenarios.map((s, i) => (
              <span key={s.channel} className={index >= i ? 'active' : ''} />
            ))}
          </div>
        </div>
      </div>
      {finished ? (
        <section className="finish">
          <div className="finish-score">
            <CircleCheck />
            <h2>Practice complete</h2>
            <p>
              You chose the safest response in {correct} of {scenarios.length} scenarios.
            </p>
          </div>
          <div className="review">
            <h2>What to remember</h2>
            {scenarios.map(({ takeaway, Icon }, i) => (
              <p key={i}>
                <Icon />
                {takeaway}
              </p>
            ))}
            <div className="actions">
              <button onClick={() => navigate(0)}>
                <RotateCcw />
                Try again
              </button>
              <a href="?browser">
                Browser Safety <ArrowRight />
              </a>
            </div>
          </div>
        </section>
      ) : (
        <div className="quiz-grid">
          <Message
            key={index}
            index={index}
            answered={answered}
            chooseLink={() => setAnswers([...answers, 0])}
          />
          <div className="question">
            <h2>What would you do?</h2>
            <p>Choose the safest response.</p>
            <div className="choices">
              {item.options.map(([label, explanation], i) => {
                const best = answered && !explanation;
                const wrong = selected === i && explanation;
                return (
                  <button
                    key={label}
                    className={best ? 'right' : wrong ? 'wrong' : ''}
                    aria-pressed={selected === i}
                    disabled={answered}
                    onClick={() => setAnswers([...answers, i])}
                  >
                    <span aria-hidden="true">
                      {best ? <Check /> : wrong ? <TriangleAlert /> : 'ABC'[i]}
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>
            <div ref={feedback} tabIndex={-1} className="answer-result" aria-live="polite">
              {answered && (
                <>
                  <div className={reason ? 'feedback warning' : 'feedback safe'}>
                    <b>{reason ? 'Take a closer look' : 'Good choice'}</b>
                    <p>
                      {reason && reason + ' '}
                      {item.advice}
                    </p>
                  </div>
                  <button className="next-scenario" onClick={() => navigate(index + 1)}>
                    {index === scenarios.length - 1 ? 'See my results' : 'Next scenario'}
                    <ArrowRight />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
