import { Bullet } from '../components/Bullet';
import { SectionLabel } from '../components/SectionLabel';
import type { ProjectHeroLayoutData } from '../types/post';

/** What the backend is, the apps it serves, what's inside. */
export function ProjectHeroLayout({ data }: { data: ProjectHeroLayoutData }) {
  return (
    <div className="space-y-10">
      <p className="text-lead text-py-ink">{data.description}</p>

      {data.editions?.length ? (
        <div>
          <SectionLabel>{data.editionsLabel ?? 'editions'}</SectionLabel>
          <ol className="editions" style={{ gridTemplateColumns: `repeat(${data.editions.length}, 1fr)` }}>
            {data.editions.map((edition) => (
              <li key={edition.platform} className={`edition ${edition.current ? 'edition-current' : ''}`}>
                <span className="edition-dot" aria-hidden="true" />
                <span className="edition-platform">{edition.platform}</span>
                <span className="edition-stack">{edition.stack}</span>
                {edition.current ? <span className="edition-here">this one</span> : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <div className={data.stack?.length ? 'grid grid-cols-[1.25fr_1fr] gap-12' : ''}>
        <div>
          <SectionLabel>features</SectionLabel>
          <ul className={`mt-5 ${data.stack?.length ? 'space-y-3' : 'grid grid-cols-2 gap-x-10 gap-y-3'}`}>
            {data.features.map((feature) => (
              <li key={feature} className="flex items-start gap-4 text-body text-py-ink">
                <Bullet />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        {data.stack?.length ? (
          <div>
            <SectionLabel>built with</SectionLabel>
            <ul className="mt-5 space-y-3">
              {data.stack.map((item) => (
                <li key={item} className="font-mono text-[23px] font-bold text-py-navy">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
