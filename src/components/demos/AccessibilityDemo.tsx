'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { DemoShell } from './DemoShell';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function AccessibilityDemo() {
  const [fgColor, setFgColor] = useState('#1e293b');
  const [bgColor, setBgColor] = useState('#f8fafc');
  const [withIcons, setWithIcons] = useState(true);
  const [targetSize, setTargetSize] = useState<24 | 44 | 48>(44);
  const [announcement, setAnnouncement] = useState('');

  const ratio = contrastRatio(fgColor, bgColor);
  const passAA = ratio >= 4.5;
  const passLarge = ratio >= 3.0;

  return (
    <DemoShell
      title="Accessibility Baseline Playground"
      subtitle="Test WCAG 2.2 contrast ratios, color-plus-icon redundancy, touch target sizes, and live-region announcements."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* 1. Contrast Ratio Lab */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            1. Contrast checker (4.5:1 body · 3:1 UI/large)
          </h3>

          <div className="mt-3 flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
              <span>Text</span>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="h-8 w-10 cursor-pointer rounded border border-[var(--border)] bg-transparent"
              />
              <span className="font-mono">{fgColor}</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
              <span>Surface</span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-8 w-10 cursor-pointer rounded border border-[var(--border)] bg-transparent"
              />
              <span className="font-mono">{bgColor}</span>
            </label>
          </div>

          <div
            className="mt-3 rounded-[var(--radius-sm)] border p-4"
            style={{
              backgroundColor: bgColor,
              color: fgColor,
              borderColor: 'var(--border)',
            }}
          >
            <p className="text-base font-normal">
              Body text sample (16px regular) — must reach 4.5:1.
            </p>
            <p className="mt-1 text-lg font-bold">
              Large bold text (18px bold) — must reach 3.0:1.
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono font-semibold tabular-nums">
              {ratio.toFixed(2)}:1
            </span>
            <span
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium"
              style={{
                backgroundColor: passAA
                  ? 'var(--success-soft)'
                  : 'var(--danger-soft)',
                color: passAA ? 'var(--success-fg)' : 'var(--danger-fg)',
              }}
            >
              {passAA ? (
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Body AA (4.5:1)
            </span>
            <span
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium"
              style={{
                backgroundColor: passLarge
                  ? 'var(--success-soft)'
                  : 'var(--danger-soft)',
                color: passLarge ? 'var(--success-fg)' : 'var(--danger-fg)',
              }}
            >
              {passLarge ? (
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Large / UI (3:1)
            </span>
          </div>
        </div>

        {/* 2. Never Color Alone */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              2. Never color alone
            </h3>
            <button
              type="button"
              onClick={() => setWithIcons((v) => !v)}
              aria-pressed={withIcons}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: withIcons
                  ? 'var(--brand-soft)'
                  : 'var(--bg-subtle)',
                color: withIcons ? 'var(--brand-soft-fg)' : 'var(--fg-muted)',
                borderColor: 'var(--border)',
              }}
            >
              {withIcons ? 'Icons + text: ON' : 'Color only (bug)'}
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {[
              {
                label: 'Build passed',
                bg: 'var(--success-soft)',
                fg: 'var(--success-fg)',
                Icon: CheckCircle2,
              },
              {
                label: 'Quota at 90%',
                bg: 'var(--warning-soft)',
                fg: 'var(--warning-fg)',
                Icon: AlertTriangle,
              },
              {
                label: 'Deploy failed',
                bg: 'var(--danger-soft)',
                fg: 'var(--danger-fg)',
                Icon: XCircle,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-xs font-medium"
                style={{ backgroundColor: row.bg, color: row.fg }}
              >
                {withIcons ? (
                  <>
                    <row.Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{row.label}</span>
                  </>
                ) : (
                  <span className="inline-block h-3 w-16 rounded-full bg-current opacity-60" />
                )}
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--fg-muted)]">
            Toggle to see why color-only status dots fail under color-vision deficiency or monochrome screens.
          </p>
        </div>

        {/* 3. Target Size Visualizer */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            3. Target size &amp; 8px spacing
          </h3>
          <div className="mt-2 flex gap-2">
            {([24, 44, 48] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setTargetSize(sz)}
                aria-pressed={targetSize === sz}
                className="rounded-[var(--radius-sm)] border px-2.5 py-1 font-mono text-xs"
                style={{
                  backgroundColor:
                    targetSize === sz ? 'var(--brand)' : 'var(--bg-subtle)',
                  color: targetSize === sz ? 'var(--brand-fg)' : 'var(--fg)',
                  borderColor: 'var(--border)',
                }}
              >
                {sz}×{sz}px
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2">
            {['Save', 'Edit', 'More'].map((label) => (
              <button
                key={label}
                type="button"
                style={{
                  width: `${targetSize}px`,
                  height: `${targetSize}px`,
                  backgroundColor: 'var(--brand-soft)',
                  color: 'var(--brand-soft-fg)',
                  borderColor: 'var(--brand)',
                }}
                className="inline-flex items-center justify-center rounded-[var(--radius-sm)] border text-xs font-medium"
                title={`${label} (${targetSize}×${targetSize}px)`}
              >
                {label[0]}
              </button>
            ))}
            <span className="ml-2 text-xs text-[var(--fg-muted)]">
              {targetSize === 24
                ? 'WCAG AA floor (tight on touch)'
                : targetSize === 44
                  ? 'Apple HIG touch target'
                  : 'Material 3 touch target'}
            </span>
          </div>
        </div>

        {/* 4. Live Region Announcer */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            4. Live region announcer (aria-live=&quot;polite&quot;)
          </h3>
          <p className="mt-1 text-xs text-[var(--fg-muted)]">
            Async updates announce to screen readers without stealing focus.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                setAnnouncement(`Draft saved at ${new Date().toLocaleTimeString()}`)
              }
              className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)' }}
            >
              Trigger polite update
            </button>
            <button
              type="button"
              onClick={() => setAnnouncement('')}
              className="rounded-[var(--radius-sm)] px-2.5 py-1.5 text-xs text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)]"
            >
              Clear
            </button>
          </div>
          <div
            aria-live="polite"
            className="mt-3 flex min-h-9 items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-xs"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              color: announcement ? 'var(--fg)' : 'var(--fg-subtle)',
            }}
          >
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{announcement || 'Waiting for live region announcement…'}</span>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
