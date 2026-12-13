import type { DepsLayoutData } from '../types/post';

/**
 * The stack as an annotated dependency file: a `[section]` header, one package
 * per line under a `# concern`, and why it's there as a comment.
 */
export function DepsLayout({ data }: { data: DepsLayoutData }) {
  const file = data.file ?? 'pyproject.toml';
  return (
    <div className="deps">
      <p className="deps-file">{file}</p>
      {file.endsWith('.toml') ? (
        <p className="deps-key">
          <span className="text-py-ink3">[</span>dependencies<span className="text-py-ink3">]</span>
        </p>
      ) : null}
      <div className="deps-body">
        {data.groups.map((group) => (
          <section key={group.title}>
            <p className="deps-group-title">
              <span className="text-py-goldInk">#</span> {group.title}
            </p>
            {group.packages.map((pkg) => (
              <div key={pkg.name} className="deps-row">
                <span className="deps-name">{pkg.name}</span>
                <span className="deps-why">{pkg.why}</span>
              </div>
            ))}
          </section>
        ))}
      </div>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
