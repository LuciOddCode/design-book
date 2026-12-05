'use client';

import { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { DemoShell } from './DemoShell';

const ROWS = [
  { metric: 'Landing Page', lcp: 1.42, inp: 64, cls: 0.02 },
  { metric: 'Checkout Flow', lcp: 2.18, inp: 148, cls: 0.05 },
  { metric: 'Search Results', lcp: 1.85, inp: 92, cls: 0.01 },
];

export function DataDisplayDemo() {
  const [sortAsc, setSortAsc] = useState(true);
  const [compact, setCompact] = useState(false);
  const [chartAsTable, setChartAsTable] = useState(false);
  const [locale, setLocale] = useState<'en-US' | 'de-DE' | 'ja-JP'>('en-US');

  const sorted = [...ROWS].sort((a, b) =>
    sortAsc ? a.lcp - b.lcp : b.lcp - a.lcp
  );

  const sampleNumber = 12480.5;
  const formattedNum = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: locale === 'en-US' ? 'USD' : locale === 'de-DE' ? 'EUR' : 'JPY',
  }).format(sampleNumber);

  return (
    <DemoShell
      title="Tables, Charts & Intl Formatting"
      subtitle="Right-aligned tabular figures, units in headers, zero-baseline direct-labeled bars with table fallback, and Intl locale formatting."
    >
      <div className="space-y-6">
        {/* 1. Reference Table */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              1. Reference table (units in headers · tabular-nums)
            </h3>
            <button
              type="button"
              onClick={() => setCompact((v) => !v)}
              aria-pressed={compact}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{ borderColor: 'var(--border)' }}
            >
              Density: {compact ? 'Compact' : 'Comfortable'}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr
                  className="border-b text-[var(--fg-muted)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <th className="py-2 pr-4 font-semibold">Route</th>
                  <th className="py-2 px-3 text-right font-semibold">
                    <button
                      type="button"
                      onClick={() => setSortAsc((v) => !v)}
                      className="inline-flex items-center gap-1 hover:text-[var(--fg)]"
                    >
                      <span>LCP (s)</span>
                      <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-2 px-3 text-right font-semibold">INP (ms)</th>
                  <th className="py-2 pl-3 text-right font-semibold">CLS</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((r) => (
                  <tr
                    key={r.metric}
                    className="border-b last:border-b-0"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <td className={`${compact ? 'py-1.5' : 'py-2.5'} pr-4 font-medium`}>
                      {r.metric}
                    </td>
                    <td
                      className={`${compact ? 'py-1.5' : 'py-2.5'} px-3 text-right font-mono tabular-nums`}
                    >
                      {r.lcp.toFixed(2)}
                    </td>
                    <td
                      className={`${compact ? 'py-1.5' : 'py-2.5'} px-3 text-right font-mono tabular-nums`}
                    >
                      {r.inp}
                    </td>
                    <td
                      className={`${compact ? 'py-1.5' : 'py-2.5'} pl-3 text-right font-mono tabular-nums`}
                    >
                      {r.cls.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Chart + Accessible Table Fallback */}
        <div className="grid gap-6 md:grid-cols-2">
          <div
            className="rounded-[var(--radius-md)] border p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[var(--fg)]">
                2. Direct-labeled bars (zero baseline)
              </h3>
              <button
                type="button"
                onClick={() => setChartAsTable((v) => !v)}
                aria-pressed={chartAsTable}
                className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
                style={{ borderColor: 'var(--border)' }}
              >
                {chartAsTable ? 'View chart' : 'View data table'}
              </button>
            </div>

            {chartAsTable ? (
              <table className="mt-3 w-full text-xs">
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.metric} className="border-b last:border-0" style={{ borderColor: 'var(--border)' }}>
                      <td className="py-1.5">{r.metric}</td>
                      <td className="py-1.5 text-right font-mono tabular-nums">{r.inp} ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="mt-3 space-y-2.5">
                {ROWS.map((r) => (
                  <div key={r.metric} className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[var(--fg-muted)]">{r.metric}</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {r.inp} ms
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[var(--bg-muted)]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(r.inp / 200) * 100}%`,
                          backgroundColor: 'var(--brand)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. Intl API */}
          <div
            className="rounded-[var(--radius-md)] border p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
            }}
          >
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              3. Locale-aware Intl formatting
            </h3>
            <div className="mt-3 flex gap-1.5">
              {(['en-US', 'de-DE', 'ja-JP'] as const).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  aria-pressed={locale === loc}
                  className="rounded-[var(--radius-sm)] border px-2.5 py-1 font-mono text-xs"
                  style={{
                    backgroundColor:
                      locale === loc ? 'var(--brand)' : 'var(--bg-subtle)',
                    color: locale === loc ? 'var(--brand-fg)' : 'var(--fg)',
                    borderColor: 'var(--border)',
                  }}
                >
                  {loc}
                </button>
              ))}
            </div>
            <div
              className="mt-3 rounded-[var(--radius-sm)] p-3 font-mono text-lg font-semibold tabular-nums"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              {formattedNum}
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
