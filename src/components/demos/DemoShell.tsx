import React from 'react';
import { Sliders } from 'lucide-react';

export function DemoShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="demo-panel rounded-[var(--radius-lg)] border p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderColor: 'var(--border)',
      }}
      aria-label={title}
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--brand-soft)',
                color: 'var(--brand-soft-fg)',
              }}
            >
              <Sliders className="h-3 w-3" aria-hidden="true" />
              Interactive lab
            </span>
          </div>
          <h2 className="mt-2 text-lg font-semibold tracking-tight text-[var(--fg)]">
            {title}
          </h2>
          <p className="measure-prose mt-1 text-sm text-[var(--fg-muted)]">
            {subtitle}
          </p>
        </div>
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}
