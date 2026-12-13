import type { TimelineLayoutData } from '../types/post';

/** Versions, releases or milestones down a rail, each tagged on the left. */
export function TimelineLayout({ data }: { data: TimelineLayoutData }) {
  return (
    <div>
      <ol className="timeline">
        {data.entries.map((entry, index) => (
          <li key={`${entry.tag}-${index}`} className={`timeline-entry ${entry.highlighted ? 'timeline-entry-on' : ''}`}>
            <span className="timeline-tag">{entry.tag}</span>
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <p className="timeline-title">{entry.title}</p>
              {entry.detail ? <p className="timeline-detail">{entry.detail}</p> : null}
            </div>
          </li>
        ))}
      </ol>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
