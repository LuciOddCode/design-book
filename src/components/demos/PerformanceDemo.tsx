'use client';

import { useState } from 'react';
import { DemoShell } from './DemoShell';

export function PerformanceDemo() {
  const [reserved, setReserved] = useState(true);
  const [loaded, setLoaded] = useState(false);

  const triggerLoad = () => {
    setLoaded(false);
    setTimeout(() => setLoaded(true), 450);
  };

  return (
    <DemoShell
      title="Core Web Vitals & Layout Shift Simulator"
      subtitle="See how reserving aspect-ratio prevents CLS (Cumulative Layout Shift) when late media arrives."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* Core Web Vitals targets */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            75th-percentile field targets
          </h3>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              { name: 'LCP', target: '≤ 2.5s', desc: 'Loading' },
              { name: 'INP', target: '≤ 200ms', desc: 'Interactivity' },
              { name: 'CLS', target: '≤ 0.1', desc: 'Stability' },
            ].map((v) => (
              <div
                key={v.name}
                className="rounded-[var(--radius-sm)] border p-3"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="text-xs text-[var(--fg-muted)]">{v.name}</div>
                <div className="mt-1 font-mono text-sm font-bold tabular-nums text-[var(--success-fg)]">
                  {v.target}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--fg-subtle)]">
                  {v.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CLS simulator */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              CLS simulator
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setReserved((v) => !v)}
                aria-pressed={reserved}
                className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: reserved
                    ? 'var(--brand-soft)'
                    : 'var(--bg-subtle)',
                  color: reserved ? 'var(--brand-soft-fg)' : 'var(--fg)',
                  borderColor: 'var(--border)',
                }}
              >
                {reserved ? 'Space reserved' : 'No space reserved'}
              </button>
              <button
                type="button"
                onClick={triggerLoad}
                className="rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--brand)',
                  color: 'var(--brand-fg)',
                }}
              >
                Simulate late image
              </button>
            </div>
          </div>

          <div
            className="mt-3 rounded-[var(--radius-sm)] border p-3 text-xs"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            {(reserved || loaded) && (
              <div
                className="mb-2 flex items-center justify-center rounded-[var(--radius-sm)] border font-mono text-[11px]"
                style={{
                  aspectRatio: '16 / 5',
                  backgroundColor: loaded
                    ? 'var(--brand-soft)'
                    : 'var(--bg-muted)',
                  borderColor: 'var(--border)',
                  color: loaded ? 'var(--brand-soft-fg)' : 'var(--fg-subtle)',
                }}
              >
                {loaded ? '16:5 Media Loaded (0 CLS when reserved)' : 'Reserved 16:5 slot…'}
              </div>
            )}
            <p className="text-[var(--fg-muted)]">
              {reserved
                ? 'This paragraph stays anchored—no accidental clicks.'
                : 'Without reserved space, this paragraph jumps down when the image arrives.'}
            </p>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
