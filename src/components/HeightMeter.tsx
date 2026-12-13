import { useEffect, useState, type RefObject } from 'react';

/** LinkedIn's tallest feed format, 4:5 at 1080 wide. */
const FEED_MAX = 1350;

/**
 * The canvas's size, live, with a warning when it's taller than 4:5: LinkedIn
 * shows portrait images up to 4:5 in the feed, so anything taller risks a
 * cropped preview. Studio-only; never exported.
 */
export function HeightMeter({ target }: { target: RefObject<HTMLElement | null> }) {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const element = target.current;
    if (!element) {
      return undefined;
    }
    const observer = new ResizeObserver(() => setHeight(Math.round(element.getBoundingClientRect().height)));
    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  if (!height) {
    return null;
  }
  const over = height - FEED_MAX;
  return (
    <p className={`height-meter ${over > 0 ? 'height-meter-over' : ''}`}>
      1080 × {height}px
      {over > 0
        ? ` · ${over}px taller than 4:5 (1350): the feed may crop it. Trim the content.`
        : ' · fits LinkedIn’s 4:5 feed format'}
    </p>
  );
}
