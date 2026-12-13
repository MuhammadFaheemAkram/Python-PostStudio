import type { PitfallLayoutData, PitfallStage } from '../types/post';

const STAGES = [
  { key: 'trap', label: 'the trap', mark: '✕', tone: 'pitfall-trap' },
  { key: 'consequence', label: 'what broke', mark: '!', tone: 'pitfall-consequence' },
  { key: 'fix', label: 'the fix', mark: '✓', tone: 'pitfall-fix' },
] as const;

/** Trap, consequence, fix, on one rail: red, amber, green. */
export function PitfallLayout({ data }: { data: PitfallLayoutData }) {
  return (
    <div>
      <ol className="pitfall">
        {STAGES.map(({ key, label, mark, tone }) => {
          const stage: PitfallStage = data[key];
          return (
            <li key={key} className={`pitfall-stage ${tone}`}>
              <span className="pitfall-mark" aria-hidden="true">
                {mark}
              </span>
              <div>
                <p className="pitfall-label">{label}</p>
                <p className="pitfall-title">{stage.title}</p>
                <p className="pitfall-body">{stage.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
