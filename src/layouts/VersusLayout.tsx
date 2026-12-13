import type { VersusLayoutData, VersusSide } from '../types/post';

function Side({ side, favored }: { side: VersusSide; favored: boolean }) {
  return (
    <div className={`versus-side ${favored ? 'versus-side-on' : ''}`}>
      <p className="versus-title">{side.title}</p>
      {side.tag ? <p className="versus-tag">{side.tag}</p> : null}
      <ul className="mt-7 space-y-4">
        {side.points.map((point) => (
          <li key={point} className="versus-point">
            <span className="versus-point-mark" aria-hidden="true">
              {favored ? '✓' : '·'}
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two approaches split by a rule; the favoured one carries the accent. */
export function VersusLayout({ data }: { data: VersusLayoutData }) {
  return (
    <div>
      <div className="versus">
        <Side side={data.left} favored={data.favor === 'left'} />
        <div className="versus-divider" aria-hidden="true">
          <span>vs</span>
        </div>
        <Side side={data.right} favored={data.favor === 'right'} />
      </div>
      {data.verdict ? (
        <p className="versus-verdict">
          <span className="text-py-blue" aria-hidden="true">
            →{' '}
          </span>
          {data.verdict}
        </p>
      ) : null}
    </div>
  );
}
