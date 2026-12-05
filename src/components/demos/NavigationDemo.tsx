'use client';

import { useRef, useState } from 'react';
import { Home, Compass, Bell, User, Sparkles } from 'lucide-react';
import { DemoShell } from './DemoShell';

export function NavigationDemo() {
  const [showLabels, setShowLabels] = useState(true);
  const [activeTab, setActiveTab] = useState('Home');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const tabs = [
    { name: 'Home', Icon: Home },
    { name: 'Explore', Icon: Compass },
    { name: 'Alerts', Icon: Bell },
    { name: 'Profile', Icon: User },
  ];

  return (
    <DemoShell
      title="Navigation, Disclosure & Native Dialog"
      subtitle="Compare labeled vs mystery-icon mobile tabs, progressive disclosure, and a native <dialog> modal."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* 1. Mobile Bottom Tab Bar */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              1. Mobile tab bar (3–5 destinations)
            </h3>
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              aria-pressed={showLabels}
              className="rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-medium"
              style={{ borderColor: 'var(--border)' }}
            >
              {showLabels ? 'Labels: ON' : 'Mystery icons'}
            </button>
          </div>

          <div
            className="mt-4 flex justify-around rounded-[var(--radius-md)] border p-1.5"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
            role="tablist"
            aria-label="Mobile navigation preview"
          >
            {tabs.map(({ name, Icon }) => {
              const active = activeTab === name;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={name}
                  onClick={() => setActiveTab(name)}
                  className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-1 rounded-[var(--radius-sm)] px-3 py-1.5 text-xs"
                  style={{
                    backgroundColor: active ? 'var(--brand-soft)' : 'transparent',
                    color: active ? 'var(--brand-soft-fg)' : 'var(--fg-muted)',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {showLabels && <span>{name}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Native <dialog> & Progressive Disclosure */}
        <div
          className="space-y-4 rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div>
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              2. Native &lt;dialog&gt; modal (Esc &amp; focus restore)
            </h3>
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              className="mt-2.5 rounded-[var(--radius-sm)] border px-3 py-2 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)' }}
            >
              Open native modal
            </button>
          </div>

          <div className="border-t pt-3" style={{ borderColor: 'var(--border)' }}>
            <button
              type="button"
              onClick={() => setAdvancedOpen((v) => !v)}
              aria-expanded={advancedOpen}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--brand)]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {advancedOpen ? 'Hide advanced export options' : 'Show advanced export options'}
            </button>
            {advancedOpen && (
              <p className="mt-2 rounded-[var(--radius-sm)] p-2.5 text-xs text-[var(--fg-muted)]" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                Include source maps and OKLCH fallbacks (disclosed only when needed).
              </p>
            )}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="m-auto w-full max-w-md rounded-[var(--radius-lg)] border p-6 backdrop:bg-black/50"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          color: 'var(--fg)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <h4 className="text-base font-semibold">Native &lt;dialog&gt;</h4>
        <p className="mt-2 text-sm text-[var(--fg-muted)]">
          Browser-native modals automatically dim the backdrop, trap focus, close on{' '}
          <kbd className="rounded bg-[var(--bg-muted)] px-1 font-mono text-xs">Esc</kbd>,
          and return focus to the trigger button.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-[var(--radius-sm)] px-4 py-2 text-xs font-medium"
            style={{
              backgroundColor: 'var(--brand)',
              color: 'var(--brand-fg)',
            }}
          >
            Close dialog
          </button>
        </div>
      </dialog>
    </DemoShell>
  );
}
