import type { ForkLayoutData } from '../types/post';

/** An action, what happens at once, then the two ways it can end. */
export function ForkLayout({ data }: { data: ForkLayoutData }) {
  const count = data.outcomes.length;
  const inset = `${100 / (2 * count)}%`;
  return (
    <div>
      <div className="fork-node">
        <span className="fork-title">{data.trigger.title}</span>
        {data.trigger.detail ? <span className="fork-detail">{data.trigger.detail}</span> : null}
      </div>
      {data.immediate ? (
        <>
          <span className="fork-stem" aria-hidden="true" />
          <div className="fork-node fork-node-now">
            <span className="fork-now-tag">at once</span>
            <span className="fork-title">{data.immediate.title}</span>
            {data.immediate.detail ? <span className="fork-detail">{data.immediate.detail}</span> : null}
          </div>
        </>
      ) : null}
      <span className="fork-stem fork-stem-long" aria-hidden="true">
        {data.question ? <span className="fork-question">{data.question}</span> : null}
      </span>
      <div className="relative">
        <span className="fork-bus" style={{ left: inset, right: inset }} aria-hidden="true" />
        <ul className="fork-outcomes" style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
          {data.outcomes.map((outcome) => (
            <li key={outcome.title} className={`fork-outcome fork-${outcome.tone}`}>
              <span className="fork-drop" aria-hidden="true" />
              <span className="fork-mark" aria-hidden="true">
                {outcome.tone === 'ok' ? '✓' : '✕'}
              </span>
              <span className="fork-outcome-title">{outcome.title}</span>
              {outcome.detail ? <span className="fork-outcome-detail">{outcome.detail}</span> : null}
            </li>
          ))}
        </ul>
      </div>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
