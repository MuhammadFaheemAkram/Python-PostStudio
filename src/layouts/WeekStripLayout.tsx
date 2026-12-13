import type { DayState, WeekStripLayoutData } from '../types/post';

const MARKS: Record<DayState, string> = {
  done: '✓',
  skipped: '↷',
  missed: '✕',
  notDue: '',
  open: '',
};

const LEGEND: [DayState, string][] = [
  ['done', 'done'],
  ['skipped', 'skipped'],
  ['missed', 'missed'],
  ['notDue', 'not due'],
];

/** Rows of days, each a small state mark, and a result at the end of the row. */
export function WeekStripLayout({ data }: { data: WeekStripLayoutData }) {
  const columns = `minmax(0, 1fr) repeat(${data.dayLabels.length}, 62px) 132px`;
  return (
    <div>
      <div className="week-row week-head" style={{ gridTemplateColumns: columns }}>
        <span />
        {data.dayLabels.map((day, index) => (
          <span key={index} className="week-day-label">
            {day}
          </span>
        ))}
        <span className="week-result-label">{data.resultLabel ?? ''}</span>
      </div>
      {data.rows.map((row) => (
        <div key={row.label} className="week-row" style={{ gridTemplateColumns: columns }}>
          <div className="min-w-0">
            <p className="week-label">{row.label}</p>
            {row.detail ? <p className="week-detail">{row.detail}</p> : null}
          </div>
          {row.days.map((state, index) => (
            <span key={index} className={`week-cell week-${state}`} aria-label={state}>
              {MARKS[state]}
            </span>
          ))}
          <span className={`week-result ${row.broken ? 'week-result-broken' : ''}`}>{row.result}</span>
        </div>
      ))}
      <div className="week-legend">
        {LEGEND.map(([state, label]) => (
          <span key={state} className="week-legend-item">
            <span className={`week-cell week-cell-small week-${state}`}>{MARKS[state]}</span>
            {label}
          </span>
        ))}
      </div>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
