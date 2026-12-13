import type { BroadcastLayoutData } from '../types/post';

/** One source at the top, a bus line, and every listener hanging off it. */
export function BroadcastLayout({ data }: { data: BroadcastLayoutData }) {
  const count = data.listeners.length;
  const inset = `${100 / (2 * count)}%`;
  return (
    <div>
      <div className="broadcast-source">
        <span className="broadcast-source-title">{data.source.title}</span>
        {data.source.detail ? <span className="broadcast-source-detail">{data.source.detail}</span> : null}
      </div>
      <div className="broadcast-stem" aria-hidden="true" />
      <div className="relative">
        <div className="broadcast-bus" style={{ left: inset, right: inset }} aria-hidden="true" />
        <ul className="broadcast-listeners" style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
          {data.listeners.map((listener) => (
            <li key={listener.title} className="broadcast-listener">
              <span className="broadcast-drop" aria-hidden="true" />
              <span className="broadcast-listener-title">{listener.title}</span>
              {listener.detail ? <span className="broadcast-listener-detail">{listener.detail}</span> : null}
            </li>
          ))}
        </ul>
      </div>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
