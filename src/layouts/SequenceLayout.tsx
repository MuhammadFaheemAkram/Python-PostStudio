import type { SequenceLayoutData, SequenceStep } from '../types/post';

const SELF_WIDTH = 34; // % of the width a step inside one actor takes

function Step({ step, actors }: { step: SequenceStep; actors: string[] }) {
  const count = actors.length;
  // An actor's lifeline, as a percentage of the width.
  const lifeline = (actor: string) => ((actors.indexOf(actor) + 0.5) / count) * 100;
  const from = lifeline(step.from);
  const to = lifeline(step.to);
  const tone = step.tone ? `seq-${step.tone}` : '';

  if (step.from === step.to) {
    const left = Math.min(Math.max(from - SELF_WIDTH / 2, 0), 100 - SELF_WIDTH);
    return (
      <li className={`seq-step ${tone}`}>
        <div className="seq-self" style={{ marginLeft: `${left}%`, width: `${SELF_WIDTH}%` }}>
          <span className="seq-label">{step.label}</span>
          {step.detail ? <span className="seq-detail">{step.detail}</span> : null}
        </div>
      </li>
    );
  }

  const left = Math.min(from, to);
  return (
    <li className={`seq-step ${tone}`}>
      <div style={{ marginLeft: `${left}%`, width: `${Math.abs(to - from)}%` }}>
        <span className="seq-label">{step.label}</span>
        <span className={`seq-line ${to > from ? 'seq-line-right' : 'seq-line-left'}`} aria-hidden="true" />
        {step.detail ? <span className="seq-detail">{step.detail}</span> : null}
      </div>
    </li>
  );
}

/** Actors on dashed lifelines, and each message between them, top to bottom. */
export function SequenceLayout({ data }: { data: SequenceLayoutData }) {
  const count = data.actors.length;
  return (
    <div>
      <div className="seq-heads" style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
        {data.actors.map((actor) => (
          <span key={actor} className="seq-actor">
            {actor}
          </span>
        ))}
      </div>
      <div className="seq-body">
        {data.actors.map((actor, index) => (
          <span
            key={actor}
            className="seq-lifeline"
            style={{ left: `${((index + 0.5) / count) * 100}%` }}
            aria-hidden="true"
          />
        ))}
        <ol className="seq-steps">
          {data.steps.map((step, index) => (
            <Step key={index} step={step} actors={data.actors} />
          ))}
        </ol>
      </div>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
