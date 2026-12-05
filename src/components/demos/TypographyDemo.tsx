'use client';

import { useEffect, useState } from 'react';
import { DemoShell } from './DemoShell';

export function TypographyDemo() {
  const [measure, setMeasure] = useState(62);
  const [tabular, setTabular] = useState(true);
  const [counter, setCounter] = useState(1048.25);
  const [squint, setSquint] = useState(false);
  const [density, setDensity] = useState<'tight' | 'default' | 'relaxed'>('default');

  useEffect(() => {
    const id = setInterval(() => {
      setCounter((c) => +(c + 0.17).toFixed(2));
    }, 120);
    return () => clearInterval(id);
  }, []);

  const outerRadius = 16;
  const padding = density === 'tight' ? 8 : density === 'default' ? 12 : 16;
  const innerRadius = Math.max(0, outerRadius - padding);

  return (
    <DemoShell
      title="Layout, Spacing & Typography Sandbox"
      subtitle="Test 45–75ch line measure, tabular-nums stability, nested radii math, semantic density tokens, and the squint test."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* 1. Measure & Squint Test */}
        <div
          className="rounded-[var(--radius-md)] border p-4 md:col-span-2"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <label htmlFor="measure-range" className="text-xs font-medium text-[var(--fg)]">
                Measure: <span className="font-mono tabular-nums">{measure}ch</span>
              </label>
              <input
                id="measure-range"
                type="range"
                min={35}
                max={90}
                value={measure}
                onChange={(e) => setMeasure(Number(e.target.value))}
              />
            </div>

            <button
              type="button"
              onClick={() => setSquint((v) => !v)}
              aria-pressed={squint}
              className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: squint ? 'var(--brand-soft)' : 'var(--bg-subtle)',
                color: squint ? 'var(--brand-soft-fg)' : 'var(--fg)',
                borderColor: 'var(--border)',
              }}
            >
              {squint ? 'Squint test: BLURRED' : 'Run squint test'}
            </button>
          </div>

          <div
            className="mt-4 rounded-[var(--radius-sm)] border p-4 transition-[filter]"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg)',
              filter: squint ? 'blur(3.5px)' : 'none',
            }}
          >
            <h4 className="text-balance text-lg font-bold tracking-tight text-[var(--fg)]">
              Hierarchy holds even when details blur
            </h4>
            <p
              className="text-pretty mt-2 text-base leading-relaxed text-[var(--fg-muted)]"
              style={{ maxWidth: `${measure}ch` }}
            >
              Readable body copy sits between 45 and 75 characters per line, with
              about 65ch as the sweet spot. Too narrow breaks rhythm; too wide makes
              the eye lose its place on the return sweep.
            </p>
          </div>
        </div>

        {/* 2. Tabular vs Proportional Numbers */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              Tabular figures
            </h3>
            <button
              type="button"
              onClick={() => setTabular((v) => !v)}
              aria-pressed={tabular}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: tabular ? 'var(--brand-soft)' : 'var(--bg-subtle)',
                color: tabular ? 'var(--brand-soft-fg)' : 'var(--fg)',
                borderColor: 'var(--border)',
              }}
            >
              {tabular ? 'tabular-nums: ON' : 'proportional (jitters)'}
            </button>
          </div>
          <div
            className="mt-4 rounded-[var(--radius-sm)] border p-4 text-center text-2xl font-semibold"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-subtle)',
              fontVariantNumeric: tabular ? 'tabular-nums' : 'proportional-nums',
            }}
          >
            ${counter.toFixed(2)}
          </div>
        </div>

        {/* 3. Nested Radii & Density Tokens */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              Nested radii &amp; density
            </h3>
            <div className="flex gap-1">
              {(['tight', 'default', 'relaxed'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDensity(d)}
                  aria-pressed={density === d}
                  className="rounded px-2 py-1 text-xs capitalize"
                  style={{
                    backgroundColor:
                      density === d ? 'var(--brand)' : 'var(--bg-subtle)',
                    color: density === d ? 'var(--brand-fg)' : 'var(--fg)',
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div
            className="mt-4 border"
            style={{
              borderRadius: `${outerRadius}px`,
              padding: `${padding}px`,
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            <div
              className="border p-3 text-xs"
              style={{
                borderRadius: `${innerRadius}px`,
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <span className="font-mono tabular-nums">
                outer ({outerRadius}px) − pad ({padding}px) = inner ({innerRadius}px)
              </span>
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
