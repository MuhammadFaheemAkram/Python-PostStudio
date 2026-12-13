import type { ChecklistLayoutData } from '../types/post';

/** A heading, then checks on hairline-separated rows. */
export function ChecklistLayout({ data }: { data: ChecklistLayoutData }) {
  return (
    <div>
      {data.heading ? <p className="text-lead text-py-navy">{data.heading}</p> : null}
      <ul className="checklist">
        {data.items.map((item) => (
          <li key={item} className="checklist-item">
            <span className="checklist-mark" aria-hidden="true">
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
