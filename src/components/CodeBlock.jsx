import { useEffect, useMemo, useRef, useState } from 'react';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';
import json from 'highlight.js/lib/languages/json';
import css from 'highlight.js/lib/languages/css';
import bash from 'highlight.js/lib/languages/bash';
import typescript from 'highlight.js/lib/languages/typescript';
import { Check, Copy } from 'lucide-react';
import React from "react";

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('json', json);
hljs.registerLanguage('css', css);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('plaintext', () => ({ name: 'Plain text', contains: [] }));

export default function CodeBlock({ code, language = 'javascript', label, wrap = false }) {
  const highlighted = useMemo(() => hljs.highlight(code, { language }).value, [code, language]);
  const [copyState, setCopyState] = useState('idle');
  const copyTimer = useRef(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  async function copyCode() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.append(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        textarea.remove();
        if (!copied) throw new Error('Clipboard copy failed');
      }

      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }

    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyState('idle'), 1800);
  }

  return <div className="docs-code-block">
    <div className="docs-code-header">
      {label && <div className="docs-code-label">{label}</div>}
      <button className="docs-code-copy" type="button" onClick={copyCode} aria-label={copyState === 'copied' ? 'Code copied' : 'Copy code'}>
        {copyState === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span>{copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy'}</span>
      </button>
      <span className="sr-only" aria-live="polite">{copyState === 'copied' ? 'Code copied to clipboard.' : copyState === 'failed' ? 'Could not copy code.' : ''}</span>
    </div>
    <pre className={wrap ? 'docs-code-wrap' : undefined}><code className={`hljs language-${language}`} dangerouslySetInnerHTML={{ __html: highlighted }} /></pre>
  </div>;
}
