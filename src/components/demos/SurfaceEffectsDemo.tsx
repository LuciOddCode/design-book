'use client';

import { useState } from 'react';
import { DemoShell } from './DemoShell';
import { usePlaybook } from '@/components/PlaybookContext';

export function SurfaceEffectsDemo() {
  const [grainOn, setGrainOn] = useState(true);
  const [revealed, setRevealed] = useState(true);
  const { reducedMotion } = usePlaybook();

  return (
    <DemoShell
      title="Fenced Showpiece Gallery (Marketing & Brand Moments)"
      subtitle="Seasoning only—never in core workflows. Notice how film grain hides gradient banding and clip-path reveals respect reduced motion."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* 1. Grain on Gradient */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              1. Grain over gradient (low cost)
            </h3>
            <button
              type="button"
              onClick={() => setGrainOn((v) => !v)}
              aria-pressed={grainOn}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{ borderColor: 'var(--border)' }}
            >
              {grainOn ? 'Grain: ON' : 'Grain: OFF'}
            </button>
          </div>

          <div
            className="relative mt-3 flex h-28 items-end overflow-hidden rounded-[var(--radius-sm)] p-4"
            style={{
              background:
                'linear-gradient(135deg, oklch(0.32 0.14 258), oklch(0.50 0.17 290))',
            }}
          >
            {grainOn && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.45) 0.5px, transparent 0.5px)',
                  backgroundSize: '4px 4px',
                }}
              />
            )}
            <span className="relative text-sm font-semibold text-white">
              Contrast-checked text over textured gradient
            </span>
          </div>
        </div>

        {/* 2. Clip-path reveal */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              2. Clip-path reveal (skips under reduced motion)
            </h3>
            <button
              type="button"
              onClick={() => setRevealed((v) => !v)}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{ borderColor: 'var(--border)' }}
            >
              {revealed ? 'Hide' : 'Reveal'}
            </button>
          </div>

          <div
            className="mt-3 flex h-28 items-center justify-center rounded-[var(--radius-sm)] border p-4"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            <div
              className="rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--brand)',
                color: 'var(--brand-fg)',
                clipPath: revealed ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                transition: reducedMotion
                  ? 'none'
                  : 'clip-path 320ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {reducedMotion
                ? 'Reduced motion active: instant reveal'
                : 'Mask reveal (never blocks content)'}
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
