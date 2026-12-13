import type { BridgeLayoutData } from '../types/post';

/**
 * One idea per row, and its name on each platform. The focused column (by
 * default the last: Python) is drawn in the accent, the others quieter, so the
 * eye reads "what I knew → what it is here".
 */
export function BridgeLayout({ data }: { data: BridgeLayoutData }) {
  const focus = data.focus ?? data.columns.length - 1;
  // The concept column is fixed; the focused column gets a little more room.
  const valueColumns = data.columns.map((_, index) => (index === focus ? 'minmax(0, 1.3fr)' : 'minmax(0, 1fr)'));
  const template = `180px ${valueColumns.join(' ')}`;
  return (
    <div>
      <div className="bridge-row bridge-head" style={{ gridTemplateColumns: template }}>
        <span />
        {data.columns.map((column, index) => (
          <span key={column} className={`bridge-col ${index === focus ? 'bridge-col-on' : ''}`}>
            {column}
          </span>
        ))}
      </div>
      {data.rows.map((row) => (
        <div key={row.concept} className="bridge-row" style={{ gridTemplateColumns: template }}>
          <span className="bridge-concept">{row.concept}</span>
          {row.values.map((value, index) => (
            <span key={`${row.concept}-${index}`} className="bridge-value">
              {index === focus ? <span className="bridge-value-on">{value}</span> : value}
            </span>
          ))}
        </div>
      ))}
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
