'use client';

import { useState } from 'react';
import { DemoShell } from './DemoShell';

export function MotionDemo() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [staggerTrigger, setStaggerTrigger] = useState(0);
  const [springy, setSpringy] = useState(false);
  const [pressed, setPressed] = useState(false);

  const items = ['Contrast', 'Focus ring', 'Target size', 'Live regions', 'Measure'];

  return (
    <DemoShell
      title="Motion Timing, Easing & Stagger Playground"
      subtitle="Compare entrance vs shorter exit durations, utility press vs playful overshoot, and 30ms capped stagger."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* 1. Entrance vs Shorter Exit */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              1. Enter (260ms ease-out) vs Exit (190ms ease-in)
            </h3>
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              className="rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--brand)',
                color: 'var(--brand-fg)',
              }}
            >
              {drawerOpen ? 'Collapse' : 'Expand'}
            </button>
          </div>

          <div className="mt-4 flex h-24 items-center justify-center rounded-[var(--radius-sm)] border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="rounded-[var(--radius-sm)] border px-4 py-2.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-md)',
                transform: drawerOpen ? 'scale(1)' : 'scale(0.92)',
                opacity: drawerOpen ? 1 : 0,
                pointerEvents: drawerOpen ? 'auto' : 'none',
                transitionProperty: 'transform, opacity',
                transitionDuration: drawerOpen ? '260ms' : '190ms',
                transitionTimingFunction: drawerOpen
                  ? 'cubic-bezier(0.16, 1, 0.3, 1)'
                  : 'cubic-bezier(0.7, 0, 0.84, 0)',
              }}
            >
              Popover scales from 0.95 → 1 (transform &amp; opacity only)
            </div>
          </div>
        </div>

        {/* 2. Utility Press vs Playful Spring */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              2. Press feedback (80–120ms)
            </h3>
            <button
              type="button"
              onClick={() => setSpringy((v) => !v)}
              aria-pressed={springy}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{ borderColor: 'var(--border)' }}
            >
              {springy ? 'Playful overshoot' : 'Utility (no bounce)'}
            </button>
          </div>

          <div className="mt-4 flex h-24 flex-col items-center justify-center gap-2 rounded-[var(--radius-sm)] border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
            <button
              type="button"
              onPointerDown={() => setPressed(true)}
              onPointerUp={() => setPressed(false)}
              onPointerLeave={() => setPressed(false)}
              className="rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--brand)',
                color: 'var(--brand-fg)',
                transform: pressed ? 'scale(0.96)' : 'scale(1)',
                transitionProperty: 'transform',
                transitionDuration: pressed ? '90ms' : '220ms',
                transitionTimingFunction: springy
                  ? 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                  : 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              Press &amp; hold me
            </button>
            <span className="text-[11px] text-[var(--fg-muted)]">
              Keep utility UI free of bounce.
            </span>
          </div>
        </div>

        {/* 3. Stagger (30ms offset, <=300ms total) */}
        <div
          className="rounded-[var(--radius-md)] border p-4 md:col-span-2"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              3. Stagger (30ms sibling offset, capped ≤300ms)
            </h3>
            <button
              type="button"
              onClick={() => setStaggerTrigger((n) => n + 1)}
              className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)' }}
            >
              Replay stagger
            </button>
          </div>

          <div key={staggerTrigger} className="mt-3 flex flex-wrap gap-2">
            {items.map((item, idx) => (
              <span
                key={item}
                className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                  animation: 'fadeSlideIn 220ms cubic-bezier(0.16, 1, 0.3, 1) backwards',
                  animationDelay: `${idx * 30}ms`,
                }}
              >
                {item}
              </span>
            ))}
          </div>
          <style>{`
            @keyframes fadeSlideIn {
              from { opacity: 0; transform: translateY(6px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      </div>
    </DemoShell>
  );
}
