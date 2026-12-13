interface QuoteCommentProps {
  quote: string;
}

/** The takeaway, set as a Python docstring: `"""` in the accent, the line, `"""`. */
export function QuoteComment({ quote }: QuoteCommentProps) {
  return (
    <figure className="post-quote">
      <span className="post-quote-mark" aria-hidden="true">
        """
      </span>
      <blockquote className="post-quote-text">
        {quote}
        <span className="post-quote-close" aria-hidden="true">
          {' '}
          """
        </span>
      </blockquote>
    </figure>
  );
}
