import { useState } from 'react';
import { Bot, Check, Copy, ExternalLink } from 'lucide-react';
import React from "react";

export default function AiDocsCallout() {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const link = new URL('/llms.txt', window.location.href).href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(link);
      } else {
        const input = document.createElement('textarea');
        input.value = link;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.append(input);
        input.select();
        const success = document.execCommand('copy');
        input.remove();
        if (!success) throw new Error('Clipboard copy was unavailable.');
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <aside className="ai-docs-callout" aria-labelledby="ai-docs-title">
      <span className="ai-docs-icon"><Bot aria-hidden="true" /></span>
      <div className="ai-docs-copy">
        <span className="docs-kicker">PLAIN TEXT REFERENCE</span>
        <h3 id="ai-docs-title">AI-ready documentation</h3>
        <p>Help AI assistants understand Camera V2.</p>
        <a href="/llms.txt" target="_blank" rel="noreferrer">
          View llms.txt <ExternalLink aria-hidden="true" />
        </a>
      </div>
      <button className="ai-docs-copy-link" type="button" onClick={copyLink}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? 'Documentation link copied to clipboard.' : ''}</span>
    </aside>
  );
}
