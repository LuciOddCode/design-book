'use client';

import { useState } from 'react';
import { Link2, Check } from 'lucide-react';
import { PlaybookRule } from '@/types/playbook';
import { TagBadge } from './TagBadge';

export function RuleCard({ rule }: { rule: PlaybookRule }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${rule.id}`;
    try {
      await navigator.clipboard.writeText(url);
      window.history.replaceState(null, '', `#${rule.id}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.hash = rule.id;
    }
  };

  return (
    <article
      id={rule.id}
      className="rule-card group rounded-[var(--radius-md)] border p-5 transition-colors"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-base font-semibold tracking-tight text-[var(--fg)]">
            {rule.title}
          </h3>
          <TagBadge tag={rule.tag} />
          {rule.threshold && (
            <span
              className="rounded px-2 py-0.5 font-mono text-xs tabular-nums"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--fg-muted)',
                border: '1px solid var(--border)',
              }}
            >
              {rule.threshold}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={`Copy link to ${rule.title}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--fg-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--fg)] focus-visible:opacity-100"
          title="Copy link to rule"
        >
          {copied ? (
            <Check className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
          ) : (
            <Link2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <p className="measure-prose text-pretty mt-2.5 text-[15px] leading-relaxed text-[var(--fg-muted)]">
        {rule.summary}
      </p>

      <span className="sr-only" aria-live="polite">
        {copied ? `Link to ${rule.title} copied to clipboard.` : ''}
      </span>
    </article>
  );
}
