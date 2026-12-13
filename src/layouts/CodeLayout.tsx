import { CodeBlock } from '../components/CodeBlock';
import type { CodeLayoutData } from '../types/post';

/** A snippet with numbered pins on its key lines, and a note for each pin. */
export function CodeLayout({ data }: { data: CodeLayoutData }) {
  return (
    <div className="space-y-6">
      <CodeBlock
        code={data.code}
        language={data.language}
        filename={data.filename}
        highlightLines={data.highlightLines}
      />
      {data.notes?.length ? (
        <ol className="space-y-3">
          {data.notes.map((note, index) => (
            <li key={note} className="flex items-start gap-5 text-body text-py-ink">
              <span className="code-pin code-pin-note">{index + 1}</span>
              <span>{note}</span>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
