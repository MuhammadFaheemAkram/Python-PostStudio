interface SectionLabelProps {
  children: string;
  className?: string;
}

/** A small mono label with a rule running to the right edge. */
export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div className={`section-label ${className}`.trim()}>
      <span>{children}</span>
      <span className="section-label-rule" aria-hidden="true" />
    </div>
  );
}
