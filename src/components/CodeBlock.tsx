import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-toml';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-docker';
import 'prismjs/components/prism-http';
import 'prismjs/components/prism-kotlin';
import 'prismjs/components/prism-swift';
import type { SupportedLanguage } from '../types/post';

interface CodeBlockProps {
  code: string;
  language: SupportedLanguage;
  filename?: string;
  /** 1-based lines to mark, each with a numbered pin matching its note. */
  highlightLines?: number[];
}

/**
 * A light editor panel: a file tab, line numbers, and marked lines. Each line
 * is highlighted on its own, so a marked line is a plain row (good enough for
 * the short snippets a post can hold).
 */
export function CodeBlock({ code, language, filename, highlightLines = [] }: CodeBlockProps) {
  const grammar = Prism.languages[language] ?? Prism.languages.python;
  const lines = code.replace(/\s+$/, '').split('\n');

  return (
    <div className="code-panel">
      {filename ? (
        <div className="code-tab-row">
          <span className="code-tab">{filename}</span>
        </div>
      ) : null}
      <div className="code-body">
        {lines.map((line, index) => {
          const number = index + 1;
          const pin = highlightLines.indexOf(number);
          return (
            <div key={number} className={`code-line ${pin >= 0 ? 'code-line-marked' : ''}`}>
              <span className="code-gutter">{pin >= 0 ? <span className="code-pin">{pin + 1}</span> : number}</span>
              <code
                className={`language-${language} code-text`}
                dangerouslySetInnerHTML={{ __html: Prism.highlight(line || ' ', grammar, language) }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
