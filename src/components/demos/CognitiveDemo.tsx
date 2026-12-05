'use client';

import { useState } from 'react';
import { DemoShell } from './DemoShell';

export function CognitiveDemo() {
  const [latencyStatus, setLatencyStatus] = useState<string>('Idle');
  const [latencyMode, setLatencyMode] = useState<'instant' | 'thought' | 'progress'>('instant');
  const [loading, setLoading] = useState(false);

  const [onePrimary, setOnePrimary] = useState(true);
  const [proxGrouped, setProxGrouped] = useState(true);
  const [rawCode, setRawCode] = useState('4155550192');

  const runLatency = (mode: 'instant' | 'thought' | 'progress') => {
    setLatencyMode(mode);
    setLoading(true);
    setLatencyStatus('Pending (acknowledged <100ms)…');
    const ms = mode === 'instant' ? 80 : mode === 'thought' ? 850 : 2200;
    setTimeout(() => {
      setLoading(false);
      setLatencyStatus(`Done in ${ms}ms`);
    }, ms);
  };

  const chunked = rawCode
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d{3})(\d{0,4})/, (_, a, b, c) =>
      [a, b, c].filter(Boolean).join(' ')
    );

  return (
    <DemoShell
      title="Cognitive Principles Sandbox"
      subtitle="Compare response-time thresholds, Von Restorff emphasis, Gestalt proximity, and 4-chunk working-memory formatting."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* 1. Response Time Thresholds */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            1. Response time (100ms · 1s · 10s)
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => runLatency('instant')}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)' }}
            >
              ~80ms (Instant)
            </button>
            <button
              type="button"
              onClick={() => runLatency('thought')}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)' }}
            >
              ~850ms (Train of thought)
            </button>
            <button
              type="button"
              onClick={() => runLatency('progress')}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)' }}
            >
              ~2.2s (Show progress)
            </button>
          </div>
          <div
            className="mt-3 rounded-[var(--radius-sm)] p-3 text-xs"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            <p className="font-mono tabular-nums text-[var(--fg)]">
              Status: {latencyStatus}
            </p>
            {loading && latencyMode === 'progress' && (
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
                <div
                  className="h-full w-2/3 animate-pulse rounded-full"
                  style={{ backgroundColor: 'var(--brand)' }}
                />
              </div>
            )}
          </div>
        </div>

        {/* 2. Von Restorff (One Primary CTA) */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              2. Isolation (Von Restorff)
            </h3>
            <button
              type="button"
              onClick={() => setOnePrimary((v) => !v)}
              aria-pressed={onePrimary}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: onePrimary
                  ? 'var(--brand-soft)'
                  : 'var(--bg-subtle)',
                color: onePrimary ? 'var(--brand-soft-fg)' : 'var(--fg-muted)',
                borderColor: 'var(--border)',
              }}
            >
              {onePrimary ? '1 primary CTA' : 'All emphasized'}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {['Export PDF', 'Duplicate', 'Publish'].map((label, idx) => {
              const isPrimary = !onePrimary || idx === 2;
              return (
                <button
                  key={label}
                  type="button"
                  className="rounded-[var(--radius-sm)] border px-3 py-2 text-xs font-medium"
                  style={
                    isPrimary
                      ? {
                          backgroundColor: 'var(--brand)',
                          color: 'var(--brand-fg)',
                          borderColor: 'var(--brand)',
                        }
                      : {
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--fg)',
                          borderColor: 'var(--border)',
                        }
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-[var(--fg-muted)]">
            If everything is emphasized, nothing stands out.
          </p>
        </div>

        {/* 3. Gestalt Proximity */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              3. Gestalt proximity vs dividers
            </h3>
            <button
              type="button"
              onClick={() => setProxGrouped((v) => !v)}
              aria-pressed={proxGrouped}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{ borderColor: 'var(--border)' }}
            >
              {proxGrouped ? 'Grouped by space' : 'Equal spacing'}
            </button>
          </div>

          <div className="mt-3 rounded-[var(--radius-sm)] border p-3 text-xs" style={{ borderColor: 'var(--border)' }}>
            <div className={proxGrouped ? 'space-y-4' : 'space-y-2'}>
              <div className={proxGrouped ? 'space-y-1' : 'space-y-2'}>
                <div className="font-semibold text-[var(--fg)]">Billing email</div>
                <div className="text-[var(--fg-muted)]">design@studio.example</div>
              </div>
              <div className={proxGrouped ? 'space-y-1' : 'space-y-2'}>
                <div className="font-semibold text-[var(--fg)]">Invoice cycle</div>
                <div className="text-[var(--fg-muted)]">Monthly on the 1st</div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Working Memory Chunker */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            4. Working memory (~4 chunks)
          </h3>
          <label
            htmlFor="chunk-input"
            className="mt-2 block text-xs text-[var(--fg-muted)]"
          >
            Enter digits to compare unchunked vs chunked recall:
          </label>
          <input
            id="chunk-input"
            type="text"
            inputMode="numeric"
            value={rawCode}
            onChange={(e) => setRawCode(e.target.value.slice(0, 12))}
            className="mt-1.5 w-full rounded-[var(--radius-sm)] border px-3 py-1.5 font-mono text-sm"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
            }}
          />
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-[var(--fg-muted)]">Chunked display:</span>
            <span className="font-mono font-semibold tabular-nums text-[var(--fg)]">
              {chunked || '—'}
            </span>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
