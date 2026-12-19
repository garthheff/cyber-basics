import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type LessonProps = {
  title: string;
  steps: readonly string[];
  step: number;
  go: (step: number) => void;
  children: ReactNode;
  navigation?: boolean;
  busy?: boolean;
  nextLesson?: string;
};

export default function LessonFrame({
  title,
  steps,
  step,
  go,
  children,
  navigation = true,
  busy = false,
  nextLesson,
}: LessonProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step]);
  return (
    <div className="guided-course">
      <div className="lesson-top">
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        {navigation && (
          <select
            aria-label="Jump to step"
            disabled={busy}
            value={step}
            onChange={(e) => go(Number(e.target.value))}
          >
            {steps.map((label, i) => (
              <option key={label} value={i}>
                {i + 1}. {label === 'Password managers' ? 'Managers' : label}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="lesson-progress">
        <span aria-live="polite">
          Step {step + 1} of {steps.length}
        </span>
        <progress aria-label="Lesson progress" value={step + 1} max={steps.length} />
      </div>
      <div className="lesson">{children}</div>
      {navigation && (
        <div className="lesson-controls">
          <button disabled={busy || step === 0} onClick={() => go(step - 1)}>
            <ArrowLeft /> Back
          </button>
          {step < steps.length - 1 ? (
            <button disabled={busy} onClick={() => go(step + 1)}>
              Next · {steps[step + 1]} <ArrowRight />
            </button>
          ) : (
            <a href={nextLesson ?? './'}>
              {nextLesson ? 'Next lesson' : 'All lessons'} <ArrowRight />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
