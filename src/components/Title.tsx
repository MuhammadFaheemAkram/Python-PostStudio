import { useLayoutEffect, useRef } from 'react';

interface TitleProps {
  title: string;
  highlightWord?: string;
}

const MIN_TITLE_SIZE = 40;

function splitByHighlight(value: string, highlightWord?: string) {
  if (!highlightWord) {
    return [value];
  }
  const escaped = highlightWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return value.split(new RegExp(`(${escaped})`, 'gi'));
}

/**
 * The title, keeping its explicit line breaks (\n), with the highlighted word
 * in the accent over a sky marker. The type scales down only if a line would
 * overflow the canvas.
 */
export function Title({ title, highlightWord }: TitleProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lines = title.split('\n').map((line) => line.trim());

  useLayoutEffect(() => {
    const element = titleRef.current;
    if (!element) {
      return undefined;
    }
    let frame = 0;
    const fit = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        element.style.fontSize = '';
        const base = Number.parseFloat(window.getComputedStyle(element).fontSize);
        const available = element.clientWidth;
        const lineEls = Array.from(element.querySelectorAll<HTMLElement>('[data-title-line]'));
        const widest = lineEls.reduce((max, line) => Math.max(max, line.scrollWidth), 0);
        if (!available || !widest || widest <= available) {
          return;
        }
        element.style.fontSize = `${Math.max(MIN_TITLE_SIZE, Math.floor((base * available) / widest))}px`;
      });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    void document.fonts?.ready?.then(fit);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [title, highlightWord]);

  return (
    <h1 ref={titleRef} className="post-title">
      {lines.map((line, lineIndex) => (
        <span key={`${line}-${lineIndex}`} data-title-line className="block whitespace-nowrap">
          {splitByHighlight(line, highlightWord).map((part, partIndex) =>
            highlightWord && part.toLowerCase() === highlightWord.toLowerCase() ? (
              <span key={partIndex} className="post-highlight">
                {part}
              </span>
            ) : (
              <span key={partIndex}>{part}</span>
            ),
          )}
        </span>
      ))}
    </h1>
  );
}
