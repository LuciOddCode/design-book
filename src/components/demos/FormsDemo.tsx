'use client';

import { useState } from 'react';
import { Eye, EyeOff, AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { DemoShell } from './DemoShell';

export function FormsDemo() {
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [code, setCode] = useState('0042');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Destructive action state
  const [projectDeleted, setProjectDeleted] = useState(false);
  const [emptyKind, setEmptyKind] = useState<'first-run' | 'no-results' | 'error'>('first-run');

  const emailError =
    emailTouched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? 'Enter an email address like name@company.com.'
      : '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    if (submitting) return;
    setSubmitting(true);
    setSubmitted(false);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  return (
    <DemoShell
      title="Reference Form & Destructive Patterns"
      subtitle="Top-aligned labels, blur-then-live validation, inputmode='numeric' preserving leading zeros, aria-disabled submit, and Undo vs empty states."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* Reference Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            Accessible sign-in / invite form
          </h3>

          <div>
            <label
              htmlFor="demo-email"
              className="block text-xs font-medium text-[var(--fg)]"
            >
              Work email
            </label>
            <input
              id="demo-email"
              type="email"
              autoComplete="email"
              placeholder="alex@studio.example"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
              onBlur={() => setEmailTouched(true)}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? 'demo-email-err' : undefined}
              className="mt-1.5 w-full rounded-[var(--radius-sm)] border px-3 py-2 text-base"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: emailError ? 'var(--danger)' : 'var(--border)',
              }}
            />
            {emailError && (
              <p
                id="demo-email-err"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--danger-fg)]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{emailError}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-code"
              className="block text-xs font-medium text-[var(--fg)]"
            >
              Invite code (preserves leading zeros)
            </label>
            <input
              id="demo-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="mt-1.5 w-full rounded-[var(--radius-sm)] border px-3 py-2 font-mono text-base tabular-nums"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
              }}
            />
          </div>

          <div>
            <label
              htmlFor="demo-pw"
              className="block text-xs font-medium text-[var(--fg)]"
            >
              Password (min 8 characters, paste allowed)
            </label>
            <div className="relative mt-1.5">
              <input
                id="demo-pw"
                type={showPw ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[var(--radius-sm)] border py-2 pl-3 pr-11 text-base"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded text-[var(--fg-muted)] hover:bg-[var(--bg-muted)]"
              >
                {showPw ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            aria-disabled={submitting}
            className="inline-flex h-10 w-full items-center justify-center rounded-[var(--radius-sm)] px-4 text-sm font-medium"
            style={{
              backgroundColor: 'var(--brand)',
              color: 'var(--brand-fg)',
              opacity: submitting ? 0.75 : 1,
            }}
          >
            {submitting ? 'Creating account…' : 'Create account'}
          </button>

          {submitted && (
            <p
              aria-live="polite"
              className="flex items-center gap-1.5 text-xs font-medium text-[var(--success-fg)]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Account created (repeat clicks ignored while busy).
            </p>
          )}
        </form>

        {/* Destructive Undo + Distinct Empty States */}
        <div className="space-y-4">
          <div
            className="rounded-[var(--radius-md)] border p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
            }}
          >
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              Prefer Undo over confirmation dialogs
            </h3>
            <div className="mt-3 flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border p-3" style={{ borderColor: 'var(--border)' }}>
              {projectDeleted ? (
                <>
                  <span className="text-xs text-[var(--fg-muted)]">
                    “Design System v2” archived.
                  </span>
                  <button
                    type="button"
                    onClick={() => setProjectDeleted(false)}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--brand-soft)',
                      color: 'var(--brand-soft-fg)',
                    }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Undo
                  </button>
                </>
              ) : (
                <>
                  <span className="text-xs font-medium text-[var(--fg)]">
                    Design System v2
                  </span>
                  <button
                    type="button"
                    onClick={() => setProjectDeleted(true)}
                    className="rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--danger-soft)',
                      color: 'var(--danger-fg)',
                    }}
                  >
                    Archive project
                  </button>
                </>
              )}
            </div>
          </div>

          <div
            className="rounded-[var(--radius-md)] border p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[var(--fg)]">
                Three distinct empty states
              </h3>
              <div className="flex gap-1">
                {(['first-run', 'no-results', 'error'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setEmptyKind(k)}
                    aria-pressed={emptyKind === k}
                    className="rounded px-2 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor:
                        emptyKind === k ? 'var(--brand)' : 'var(--bg-subtle)',
                      color: emptyKind === k ? 'var(--brand-fg)' : 'var(--fg)',
                    }}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
            <div
              className="mt-3 rounded-[var(--radius-sm)] border p-4 text-center"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              {emptyKind === 'first-run' && (
                <>
                  <p className="text-sm font-semibold">No tokens yet</p>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    Color and spacing tokens you create will appear here.
                  </p>
                </>
              )}
              {emptyKind === 'no-results' && (
                <>
                  <p className="text-sm font-semibold">No matching tokens</p>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    No tokens match “elevation-9”. Clear filters to see all 24.
                  </p>
                </>
              )}
              {emptyKind === 'error' && (
                <>
                  <p className="text-sm font-semibold text-[var(--danger-fg)]">
                    Couldn’t load tokens
                  </p>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    Your local edits are safe. Check your connection and retry.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
