import { Bullet } from '../components/Bullet';
import type { StatsLayoutData } from '../types/post';

function toneClass(tone: 'bad' | 'good' | undefined, index: number): string {
  if (tone === 'bad') {
    return 'text-py-coral';
  }
  if (tone === 'good') {
    return 'text-py-green';
  }
  return index === 0 ? 'text-py-blue' : 'text-py-navy';
}

/** Big numbers split by rules, then what they mean. */
export function StatsLayout({ data }: { data: StatsLayoutData }) {
  return (
    <div className="space-y-12">
      <dl className="stats" style={{ gridTemplateColumns: `repeat(${data.stats.length}, 1fr)` }}>
        {data.stats.map((stat, index) => (
          <div key={`${stat.label}-${index}`} className="stat">
            <dt className="stat-label">{stat.label}</dt>
            <dd className={`stat-value ${toneClass(stat.tone, index)}`}>{stat.value}</dd>
          </div>
        ))}
      </dl>
      {data.points?.length ? (
        <ul className="space-y-4">
          {data.points.map((point) => (
            <li key={point} className="flex items-start gap-4 text-body text-py-ink">
              <Bullet />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
