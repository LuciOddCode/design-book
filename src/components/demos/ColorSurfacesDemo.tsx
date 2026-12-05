'use client';

import { useState } from 'react';
import { DemoShell } from './DemoShell';

const LIGHTNESS_STEPS = [0.97, 0.91, 0.82, 0.70, 0.56, 0.44, 0.32, 0.22];

export function ColorSurfacesDemo() {
  const [hue, setHue] = useState(258);
  const [tintedNeutrals, setTintedNeutrals] = useState(true);

  const neutralChroma = tintedNeutrals ? 0.015 : 0;

  return (
    <DemoShell
      title="OKLCH Ramps & Surface Elevation"
      subtitle="Explore perceptually uniform OKLCH steps, brand-tinted neutrals, and semantic roles."
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <label htmlFor="oklch-hue" className="text-xs font-medium text-[var(--fg)]">
            Brand hue: <span className="font-mono tabular-nums">{hue}°</span>
          </label>
          <input
            id="oklch-hue"
            type="range"
            min={0}
            max={360}
            value={hue}
            onChange={(e) => setHue(Number(e.target.value))}
          />
        </div>

        <button
          type="button"
          onClick={() => setTintedNeutrals((v) => !v)}
          aria-pressed={tintedNeutrals}
          className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium"
          style={{
            backgroundColor: tintedNeutrals
              ? 'var(--brand-soft)'
              : 'var(--bg-elevated)',
            color: tintedNeutrals ? 'var(--brand-soft-fg)' : 'var(--fg)',
            borderColor: 'var(--border)',
          }}
        >
          {tintedNeutrals ? 'Tinted neutrals (0.015c)' : 'Pure gray (0c)'}
        </button>
      </div>

      {/* Brand & Neutral Ramps */}
      <div className="space-y-3">
        <div>
          <p className="mb-1.5 text-xs font-medium text-[var(--fg-muted)]">
            Brand ramp (oklch L · 0.16c · {hue}°)
          </p>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
            {LIGHTNESS_STEPS.map((l) => {
              const chroma = l > 0.85 ? 0.06 : l < 0.35 ? 0.12 : 0.17;
              const color = `oklch(${l} ${chroma} ${hue})`;
              return (
                <div
                  key={`brand-${l}`}
                  className="flex h-12 items-end rounded-[var(--radius-sm)] p-1.5 font-mono text-[10px]"
                  style={{
                    backgroundColor: color,
                    color: l > 0.62 ? 'oklch(0.2 0.02 255)' : 'oklch(0.98 0 0)',
                  }}
                >
                  {Math.round(l * 100)}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-medium text-[var(--fg-muted)]">
            Neutral ramp ({tintedNeutrals ? `tinted toward ${hue}°` : 'achromatic'})
          </p>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
            {LIGHTNESS_STEPS.map((l) => {
              const color = `oklch(${l} ${neutralChroma} ${hue})`;
              return (
                <div
                  key={`neutral-${l}`}
                  className="flex h-12 items-end rounded-[var(--radius-sm)] border p-1.5 font-mono text-[10px]"
                  style={{
                    backgroundColor: color,
                    borderColor: 'var(--border)',
                    color: l > 0.62 ? 'oklch(0.2 0.01 255)' : 'oklch(0.96 0 0)',
                  }}
                >
                  {Math.round(l * 100)}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Elevation Levels */}
      <div>
        <p className="mb-2 text-xs font-medium text-[var(--fg-muted)]">
          Elevation (layered shadows in light mode · lighter surfaces in dark mode)
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: 'Level 1 (Card)', shadow: 'var(--shadow-sm)', bg: 'var(--bg)' },
            { label: 'Level 2 (Popover)', shadow: 'var(--shadow-md)', bg: 'var(--bg-subtle)' },
            { label: 'Level 3 (Modal)', shadow: 'var(--shadow-lg)', bg: 'var(--bg-elevated)' },
          ].map((lvl) => (
            <div
              key={lvl.label}
              className="rounded-[var(--radius-md)] border p-4 text-xs font-medium"
              style={{
                backgroundColor: lvl.bg,
                borderColor: 'var(--border)',
                boxShadow: lvl.shadow,
              }}
            >
              {lvl.label}
            </div>
          ))}
        </div>
      </div>
    </DemoShell>
  );
}
