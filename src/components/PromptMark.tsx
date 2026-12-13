interface PromptMarkProps {
  size?: number;
  className?: string;
}

/**
 * The studio's mark: the REPL prompt `>>>` as three chevrons, two in Python
 * blue and the last in yellow. A nod to the interpreter, not to the logo.
 */
export function PromptMark({ size = 44, className = '' }: PromptMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13 L15 24 L5 35" stroke="#2F6EA5" />
        <path d="M18 13 L28 24 L18 35" stroke="#2F6EA5" />
        <path d="M31 13 L41 24 L31 35" stroke="#E2B320" />
      </g>
    </svg>
  );
}
