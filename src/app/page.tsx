import Link from 'next/link';
import { ArrowRight, CheckSquare } from 'lucide-react';
import {
  META_RULES,
  PLAYBOOK_CHAPTERS,
  TAG_DESCRIPTIONS,
} from '@/data/chapters';
import { TagBadge } from '@/components/playbook/TagBadge';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12">
      {/* Hero */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium text-[var(--fg-muted)]" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
          <span className="font-mono text-[var(--brand)]">Version 2</span>
          <span>·</span>
          <span>Living UI/UX reference</span>
        </div>

        <h1 className="text-balance text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
          UI/UX Playbook, Version 2
        </h1>

        <p className="measure-prose text-pretty text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
          Rebuilt from the critique of the first playbook. Every rule says what to do,
          why, and where it stops applying. Rules are tagged by how much weight they
          can bear—and demonstrated live inside each chapter.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/chapters/accessibility"
            className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] px-4 text-sm font-medium"
            style={{
              backgroundColor: 'var(--brand)',
              color: 'var(--brand-fg)',
            }}
          >
            <span>Start with Accessibility</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/checklist"
            className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border px-4 text-sm font-medium hover:bg-[var(--bg-subtle)]"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
              color: 'var(--fg)',
            }}
          >
            <CheckSquare className="h-4 w-4" aria-hidden="true" />
            <span>Open Pre-ship checklist (17)</span>
          </Link>
        </div>
      </section>

      {/* Weight Tags */}
      <section aria-label="Rule confidence tags" className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
          0. How to use this
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(['Standard', 'Evidence', 'Convention', 'Taste'] as const).map(
            (tag) => (
              <div
                key={tag}
                className="rounded-[var(--radius-md)] border p-4"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border)',
                }}
              >
                <TagBadge tag={tag} />
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {TAG_DESCRIPTIONS[tag]}
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* Three Meta-Rules */}
      <section aria-label="Three meta-rules" className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
          Three meta-rules
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {META_RULES.map((m) => (
            <div
              key={m.number}
              className="rounded-[var(--radius-md)] border p-5"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border)',
              }}
            >
              <span className="font-mono text-xs font-semibold text-[var(--brand)]">
                0{m.number}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold text-[var(--fg)]">
                {m.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter Index */}
      <section aria-label="Playbook chapters" className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
          All chapters (00–15)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PLAYBOOK_CHAPTERS.map((ch) => {
            const href =
              ch.slug === 'pre-ship-checklist'
                ? '/checklist'
                : `/chapters/${ch.slug}`;
            return (
              <Link
                key={ch.slug}
                href={href}
                className="group flex flex-col justify-between rounded-[var(--radius-md)] border p-4 transition-colors hover:bg-[var(--bg-subtle)]"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--brand)]">
                      {ch.number}
                    </span>
                    {ch.rules.length > 0 && (
                      <span className="font-mono text-[11px] tabular-nums text-[var(--fg-subtle)]">
                        {ch.rules.length} rules
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--brand)]">
                    {ch.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {ch.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
