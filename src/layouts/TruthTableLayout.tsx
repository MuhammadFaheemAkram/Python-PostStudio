import type { TruthTableLayoutData } from '../types/post';

/** A rule as a table: inputs on the left, the result in the last column. */
export function TruthTableLayout({ data }: { data: TruthTableLayoutData }) {
  const last = data.columns.length - 1;
  return (
    <div>
      <table className="truth">
        <thead>
          <tr>
            {data.columns.map((column, index) => (
              <th key={column} className={index === last ? 'truth-result-head' : ''}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={row.highlighted ? 'truth-row-on' : ''}>
              {row.cells.map((cell, index) =>
                index === last ? (
                  <td key={index} className="truth-result">
                    <span className="text-py-blue" aria-hidden="true">
                      →{' '}
                    </span>
                    {cell}
                  </td>
                ) : (
                  <td key={index}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
