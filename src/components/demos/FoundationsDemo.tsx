'use client';

import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Inbox,
  Loader2,
  WifiOff,
} from 'lucide-react';
import { DemoShell } from './DemoShell';

const STATES = [
  'default',
  'hover',
  'focus',
  'pressed',
  'disabled',
  'loading',
  'empty',
  'error',
  'success',
  'offline',
] as const;

type ComponentState = (typeof STATES)[number];

export function FoundationsDemo() {
  const [activeState, setActiveState] = useState<ComponentState>('default');

  return (
    <DemoShell
      title="10-State Component Inspector"
      subtitle="Meta-rule 2: Design every state, not just the happy path. Select a state to inspect how a publish-action card responds."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Component states">
        {STATES.map((st) => {
          const selected = activeState === st;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setActiveState(st)}
              aria-pressed={selected}
              className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium capitalize"
              style={{
                backgroundColor: selected ? 'var(--brand)' : 'var(--bg-elevated)',
                color: selected ? 'var(--brand-fg)' : 'var(--fg)',
                borderColor: selected ? 'var(--brand)' : 'var(--border)',
              }}
            >
              {st}
            </button>
          );
        })}
      </div>

      <div
        className="rounded-[var(--radius-md)] border p-5"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor:
            activeState === 'error'
              ? 'var(--danger)'
              : activeState === 'success'
                ? 'var(--success)'
                : 'var(--border)',
          boxShadow: activeState === 'hover' ? 'var(--shadow-md)' : 'var(--shadow-sm)',
          outline: activeState === 'focus' ? '2.5px solid var(--brand)' : 'none',
          outlineOffset: '2px',
          opacity: activeState === 'disabled' ? 0.55 : 1,
          transform: activeState === 'pressed' ? 'scale(0.985)' : 'scale(1)',
        }}
      >
        {activeState === 'empty' ? (
          <div className="flex flex-col items-center py-6 text-center">
            <Inbox className="h-8 w-8 text-[var(--fg-subtle)]" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-[var(--fg)]">
              No releases queued
            </p>
            <p className="mt-1 text-xs text-[var(--fg-muted)]">
              Draft a release note to prepare your next deployment.
            </p>
            <button
              type="button"
              onClick={() => setActiveState('default')}
              className="mt-3 rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium"
              style={{ backgroundColor: 'var(--brand)', color: 'var(--brand-fg)' }}
            >
              Create draft
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[var(--fg)]">
                  Release v2.4.0
                </span>
                <span className="rounded px-2 py-0.5 font-mono text-[11px] uppercase"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    color: 'var(--fg-muted)',
                  }}
                >
                  {activeState}
                </span>
              </div>

              {activeState === 'error' && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--danger-fg)]">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Could not publish release. Your draft is safe—retry in a moment.
                </p>
              )}

              {activeState === 'success' && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--success-fg)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Published to production.
                </p>
              )}

              {activeState === 'offline' && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--warning-fg)]">
                  <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                  You’re offline. Action queued and will sync when reconnected.
                </p>
              )}

              {['default', 'hover', 'focus', 'pressed', 'disabled', 'loading'].includes(
                activeState
              ) && (
                <p className="mt-1 text-xs text-[var(--fg-muted)]">
                  14 rules updated · Ready for review
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={activeState === 'disabled'}
              aria-disabled={activeState === 'loading' || activeState === 'disabled'}
              className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] px-4 text-sm font-medium"
              style={{
                backgroundColor:
                  activeState === 'hover'
                    ? 'var(--brand-hover)'
                    : 'var(--brand)',
                color: 'var(--brand-fg)',
                outline:
                  activeState === 'focus' ? '2.5px solid var(--brand)' : 'none',
                outlineOffset: '2px',
              }}
            >
              {activeState === 'loading' && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              <span>
                {activeState === 'loading'
                  ? 'Publishing…'
                  : activeState === 'error'
                    ? 'Retry publish'
                    : 'Publish release'}
              </span>
            </button>
          </div>
        )}
      </div>
    </DemoShell>
  );
}
