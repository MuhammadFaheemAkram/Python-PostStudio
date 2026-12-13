import { useState } from 'react';

/**
 * The post's ready-to-paste LinkedIn text, beside the canvas. Outside
 * `.post-canvas`, so it is never in the exported image or screenshot mode.
 */
export function CaptionPanel({ text }: { text: string }) {
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');
  const hashtags = text.match(/#[\p{L}\p{N}_]+/gu)?.length ?? 0;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied('copied');
    } catch {
      setCopied('failed');
    }
    window.setTimeout(() => setCopied('idle'), 1600);
  };

  return (
    <section className="caption-panel" aria-label="LinkedIn post text">
      <div className="caption-head">
        <div>
          <p className="caption-title">LinkedIn post</p>
          <p className="caption-note">Paste under the image. Not part of the export.</p>
        </div>
        <button className="button-secondary" type="button" onClick={handleCopy}>
          {copied === 'copied' ? 'Copied ✓' : 'Copy text'}
        </button>
      </div>
      <pre className="caption-text">{text}</pre>
      <p className="caption-meta">
        {text.length} characters · {hashtags} hashtags
        {text.length > 3000 ? ' · over LinkedIn’s 3,000 limit' : ''}
        {copied === 'failed' ? ' · clipboard blocked: select the text instead' : ''}
      </p>
    </section>
  );
}
