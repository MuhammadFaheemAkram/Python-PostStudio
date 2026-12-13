import type { SeriesGridLayoutData } from '../types/post';

/** A series at a glance: numbered tiles on hairlines, row by row. */
export function SeriesGridLayout({ data }: { data: SeriesGridLayoutData }) {
  const columns = data.columns ?? 4;
  return (
    <div>
      <div className="series-grid" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {data.items.map((item) => (
          <div key={item.number} className={`series-tile ${item.highlighted ? 'series-tile-on' : ''}`}>
            <span className="series-number">{item.number}</span>
            <p className="series-name">{item.name}</p>
            <p className="series-concept">{item.concept}</p>
          </div>
        ))}
      </div>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
