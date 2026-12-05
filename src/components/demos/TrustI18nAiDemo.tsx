'use client';

import { useState } from 'react';
import { Bot, Square, RefreshCw, ExternalLink } from 'lucide-react';
import { DemoShell } from './DemoShell';

const I18N_SAMPLES = {
  en: {
    dir: 'ltr' as const,
    label: 'English',
    heading: 'Save your design tokens',
    cta: 'Export tokens',
    note: 'Baseline length. Logical properties (margin-inline, padding-block) keep spacing consistent.',
  },
  de: {
    dir: 'ltr' as const,
    label: 'Deutsch (+35% length)',
    heading: 'Design-Tokens dauerhaft speichern',
    cta: 'Design-Tokens jetzt exportieren',
    note: 'Expect 30–40% text expansion in German and similar languages—buttons and cards must wrap cleanly.',
  },
  ar: {
    dir: 'rtl' as const,
    label: 'العربية (RTL)',
    heading: 'احفظ رموز التصميم الخاصة بك',
    cta: 'تصدير الرموز',
    note: 'Right-to-left layout mirrors alignment and reading order automatically when using logical CSS properties.',
  },
};

export function TrustI18nAiDemo() {
  const [lang, setLang] = useState<'en' | 'de' | 'ar'>('en');
  const [streaming, setStreaming] = useState(false);
  const [aiText, setAiText] = useState(
    'WCAG 2.2 AA requires 4.5:1 contrast for normal text and 3:1 for large text and UI components.'
  );

  const sample = I18N_SAMPLES[lang];

  const handleRegenerate = () => {
    setStreaming(true);
    setAiText('Checking contrast thresholds…');
    setTimeout(() => {
      setStreaming(false);
      setAiText(
        'WCAG 2.2 AA requires 4.5:1 contrast for normal text and 3:1 for large text and UI components. Always verify both light and dark themes.'
      );
    }, 900);
  };

  return (
    <DemoShell
      title="Trust, i18n/RTL & Calibrated AI Patterns"
      subtitle="Compare equal-weight consent choices, 35% text expansion + RTL mirroring, and transparent AI controls."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* 1. Fair Consent */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            1. Fair consent (no dark patterns)
          </h3>
          <p className="mt-1.5 text-xs text-[var(--fg-muted)]">
            We use optional analytics to fix crashes. Essential cookies only are always active.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="flex-1 rounded-[var(--radius-sm)] border px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
              }}
            >
              Reject all
            </button>
            <button
              type="button"
              className="flex-1 rounded-[var(--radius-sm)] border px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
              }}
            >
              Accept all
            </button>
          </div>
          <p className="mt-2 text-[11px] text-[var(--fg-subtle)]">
            Equal visual weight, no confirmshaming, no pre-checked boxes.
          </p>
        </div>

        {/* 2. Internationalization & RTL */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              2. Expansion &amp; RTL
            </h3>
            <div className="flex gap-1">
              {(['en', 'de', 'ar'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setLang(k)}
                  aria-pressed={lang === k}
                  className="rounded px-2 py-1 font-mono text-xs uppercase"
                  style={{
                    backgroundColor:
                      lang === k ? 'var(--brand)' : 'var(--bg-subtle)',
                    color: lang === k ? 'var(--brand-fg)' : 'var(--fg)',
                  }}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div
            dir={sample.dir}
            className="mt-3 rounded-[var(--radius-sm)] border p-3"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            <div className="text-[11px] font-medium text-[var(--fg-subtle)]">
              {sample.label}
            </div>
            <p className="mt-1 text-sm font-semibold text-[var(--fg)]">
              {sample.heading}
            </p>
            <button
              type="button"
              className="mt-2.5 rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--brand)',
                color: 'var(--brand-fg)',
              }}
            >
              {sample.cta}
            </button>
            <p className="mt-2 text-[11px] text-[var(--fg-muted)]">{sample.note}</p>
          </div>
        </div>

        {/* 3. Calibrated AI Output */}
        <div
          className="rounded-[var(--radius-md)] border p-4 md:col-span-2"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--info-soft)',
                  color: 'var(--info-fg)',
                }}
              >
                <Bot className="h-3 w-3" aria-hidden="true" />
                AI-generated summary
              </span>
              <span className="text-xs text-[var(--fg-subtle)]">
                Verify against primary source
              </span>
            </div>

            <div className="flex gap-2">
              {streaming ? (
                <button
                  type="button"
                  onClick={() => setStreaming(false)}
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--danger-soft)',
                    color: 'var(--danger-fg)',
                    borderColor: 'var(--danger)',
                  }}
                >
                  <Square className="h-3 w-3" aria-hidden="true" />
                  Stop
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRegenerate}
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium hover:bg-[var(--bg-subtle)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  Regenerate
                </button>
              )}
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--fg)]" aria-live="polite">
            {aiText}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[var(--fg-muted)]">
            <span>Source:</span>
            <a
              href="https://www.w3.org/TR/WCAG22/#contrast-minimum"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--brand)] underline"
            >
              WCAG 2.2 §1.4.3 Contrast (Minimum)
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
