'use client';

import { useSyncExternalStore, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, RotateCcw, ExternalLink } from 'lucide-react';
import { PRE_SHIP_CHECKLIST } from '@/data/checklist';

const STORAGE_KEY = 'playbook-preship-checked-v2';
const CHECKLIST_EVENT = 'playbook-checklist-change';

function subscribeChecklist(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CHECKLIST_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHECKLIST_EVENT, callback);
  };
}

function getChecklistSnapshot(): string {
  return localStorage.getItem(STORAGE_KEY) ?? '[]';
}

function getChecklistServerSnapshot(): string {
  return '[]';
}

export default function ChecklistPage() {
  const rawChecked = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    getChecklistServerSnapshot
  );
  const checkedIds: number[] = (() => {
    try {
      const parsed = JSON.parse(rawChecked);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  })();

  const [previousIds, setPreviousIds] = useState<number[] | null>(null);
  const [copied, setCopied] = useState(false);

  const updateChecked = (next: number[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHECKLIST_EVENT));
    } catch {
      // ignore
    }
  };

  const toggleItem = (id: number) => {
    setPreviousIds(null);
    if (checkedIds.includes(id)) {
      updateChecked(checkedIds.filter((x) => x !== id));
    } else {
      updateChecked([...checkedIds, id]);
    }
  };

  const handleReset = () => {
    if (checkedIds.length === 0) return;
    setPreviousIds(checkedIds);
    updateChecked([]);
  };

  const handleUndo = () => {
    if (!previousIds) return;
    updateChecked(previousIds);
    setPreviousIds(null);
  };

  const handleCopyMarkdown = async () => {
    const lines = [
      `## UI/UX Playbook v2 — Pre-ship checklist (${checkedIds.length}/${PRE_SHIP_CHECKLIST.length})`,
      '',
      ...PRE_SHIP_CHECKLIST.map(
        (item) =>
          `- [${checkedIds.includes(item.id) ? 'x' : ' '}] ${item.id}. ${item.text}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const total = PRE_SHIP_CHECKLIST.length;
  const doneCount = checkedIds.length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header
        className="space-y-3 border-b pb-6"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-subtle)]">
          Chapter 13 · Interactive tool
        </div>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
          Pre-ship checklist
        </h1>
        <p className="measure-prose text-pretty text-base leading-relaxed text-[var(--fg-muted)]">
          Run through all 17 checks before shipping a screen or flow. Progress saves
          automatically in your browser.
        </p>
      </header>

      {/* Progress & Actions */}
      <section
        aria-label="Checklist progress"
        className="rounded-[var(--radius-md)] border p-5"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-[var(--fg)]">
              <span className="font-mono tabular-nums">
                {doneCount} / {total}
              </span>{' '}
              checks completed ({pct}%)
            </div>
            <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
              Export as Markdown to paste into pull requests or design critiques.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-xs font-medium"
              style={{
                backgroundColor: 'var(--brand)',
                color: 'var(--brand-fg)',
              }}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied Markdown' : 'Copy Markdown'}</span>
            </button>

            {previousIds ? (
              <button
                type="button"
                onClick={handleUndo}
                className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--brand-soft)',
                  color: 'var(--brand-soft-fg)',
                  borderColor: 'var(--brand)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Undo reset</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                aria-disabled={doneCount === 0}
                className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-xs font-medium hover:bg-[var(--bg-subtle)]"
                style={{
                  borderColor: 'var(--border)',
                  opacity: doneCount === 0 ? 0.5 : 1,
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--bg-muted)' }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Pre-ship checklist completion"
        >
          <div
            className="h-full rounded-full transition-[width]"
            style={{
              width: `${pct}%`,
              backgroundColor:
                pct === 100 ? 'var(--success)' : 'var(--brand)',
            }}
          />
        </div>
      </section>

      {/* Checklist Items */}
      <ul className="space-y-2.5" aria-label="17 pre-ship checks">
        {PRE_SHIP_CHECKLIST.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <li
              key={item.id}
              className="rounded-[var(--radius-md)] border p-4 transition-colors"
              style={{
                backgroundColor: checked
                  ? 'var(--bg-subtle)'
                  : 'var(--bg-elevated)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="flex items-start gap-3">
                <input
                  id={`check-${item.id}`}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--brand)]"
                />
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor={`check-${item.id}`}
                    className="block cursor-pointer text-sm leading-relaxed"
                    style={{
                      color: checked ? 'var(--fg-muted)' : 'var(--fg)',
                      textDecoration: checked ? 'line-through' : 'none',
                    }}
                  >
                    <span className="mr-2 font-mono text-xs tabular-nums text-[var(--fg-subtle)]">
                      {String(item.id).padStart(2, '0')}
                    </span>
                    {item.text}
                  </label>

                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className="rounded px-2 py-0.5 text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        color: 'var(--fg-muted)',
                      }}
                    >
                      {item.category}
                    </span>
                    <Link
                      href={`/chapters/${item.chapterSlug}`}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--brand)] hover:underline"
                    >
                      <span>{item.chapterLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
