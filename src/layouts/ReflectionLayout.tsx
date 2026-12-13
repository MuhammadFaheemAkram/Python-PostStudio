import { padNumber } from '../lib/factories';
import type { ReflectionLayoutData } from '../types/post';

/** A statement, then the numbered points behind it. */
export function ReflectionLayout({ data }: { data: ReflectionLayoutData }) {
  return (
    <div className="space-y-12">
      <p className="reflection-statement">{data.statement}</p>
      <ol className="reflection-points">
        {data.points.map((point, index) => (
          <li key={point} className="reflection-point">
            <span className="reflection-index">{padNumber(index + 1)}</span>
            <span>{point}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
