'use client';

import { useEffect, useRef, useState } from 'react';
import { Heart, Loader2, RotateCcw } from 'lucide-react';
import { DemoShell } from './DemoShell';

export function FeedbackDemo() {
  // Smart spinner delay demo
  const [spinnerState, setSpinnerState] = useState<'idle' | 'pending' | 'spinning' | 'done'>('idle');
  const [spinnerLog, setSpinnerLog] = useState('Click a latency to observe spinner behavior.');

  // Optimistic update demo
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(42);
  const [failNext, setFailNext] = useState(false);
  const [optimisticMsg, setOptimisticMsg] = useState('');

  // Accessible toast demo
  const [toastOpen, setToastOpen] = useState(false);
  const [toastPaused, setToastPaused] = useState(false);
  const [toastSeconds, setToastSeconds] = useState(5);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const runSmartSpinner = (durationMs: number) => {
    setSpinnerState('pending');
    setSpinnerLog(`Request started (${durationMs}ms)… waiting 300ms before showing spinner.`);
    let shownAt = 0;

    const showTimer = setTimeout(() => {
      shownAt = Date.now();
      setSpinnerState('spinning');
      setSpinnerLog('Wait exceeded 300ms — spinner shown (will hold ≥400ms).');
    }, 300);

    setTimeout(() => {
      clearTimeout(showTimer);
      if (shownAt > 0) {
        const elapsed = Date.now() - shownAt;
        const remain = Math.max(0, 400 - elapsed);
        setTimeout(() => {
          setSpinnerState('done');
          setSpinnerLog(`Finished (${durationMs}ms). Spinner held at least 400ms to prevent flash.`);
        }, remain);
      } else {
        setSpinnerState('done');
        setSpinnerLog(`Finished in ${durationMs}ms (<300ms) — no spinner flashed!`);
      }
    }, durationMs);
  };

  const handleLike = () => {
    const prevLiked = liked;
    const prevCount = likeCount;
    setLiked(!prevLiked);
    setLikeCount(prevLiked ? prevCount - 1 : prevCount + 1);
    setOptimisticMsg('Applied optimistically…');

    setTimeout(() => {
      if (failNext) {
        setLiked(prevLiked);
        setLikeCount(prevCount);
        setOptimisticMsg('Server error: rolled back to previous state.');
      } else {
        setOptimisticMsg('Synced with server.');
      }
    }, 600);
  };

  useEffect(() => {
    if (!toastOpen || toastPaused) return;
    timerRef.current = setInterval(() => {
      setToastSeconds((s) => {
        if (s <= 1) {
          setToastOpen(false);
          return 5;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [toastOpen, toastPaused]);

  return (
    <DemoShell
      title="Status, Loading & Recovery Simulator"
      subtitle="Test smart spinner delays (<300ms no flash), optimistic UI with rollback, and hover/focus-pausing toasts."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* 1. Smart Spinner */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <h3 className="text-sm font-semibold text-[var(--fg)]">
            1. Anti-flash spinner (&lt;300ms skip, ≥400ms hold)
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => runSmartSpinner(180)}
              className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)' }}
            >
              Fast (180ms)
            </button>
            <button
              type="button"
              onClick={() => runSmartSpinner(650)}
              className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border)' }}
            >
              Slow (650ms)
            </button>
          </div>
          <div
            className="mt-3 flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-xs"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            {spinnerState === 'spinning' && (
              <Loader2 className="h-4 w-4 animate-spin text-[var(--brand)]" aria-hidden="true" />
            )}
            <span className="text-[var(--fg-muted)]">{spinnerLog}</span>
          </div>
        </div>

        {/* 2. Optimistic Update */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              2. Optimistic update &amp; rollback
            </h3>
            <label className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
              <input
                type="checkbox"
                checked={failNext}
                onChange={(e) => setFailNext(e.target.checked)}
              />
              Simulate failure
            </label>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={liked}
              className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border px-3.5 text-xs font-medium"
              style={{
                backgroundColor: liked ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                color: liked ? 'var(--danger-fg)' : 'var(--fg)',
                borderColor: liked ? 'var(--danger)' : 'var(--border)',
              }}
            >
              <Heart
                className="h-4 w-4"
                fill={liked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span className="tabular-nums">{likeCount}</span>
            </button>
            <span className="text-xs text-[var(--fg-muted)]" aria-live="polite">
              {optimisticMsg || 'Click to toggle immediately'}
            </span>
          </div>
        </div>

        {/* 3. Accessible Toast */}
        <div
          className="rounded-[var(--radius-md)] border p-4 md:col-span-2"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-[var(--fg)]">
                3. Accessible toast (pauses on hover &amp; focus)
              </h3>
              <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                Low-stakes confirmation only. Hover or focus the toast to pause its countdown.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setToastSeconds(5);
                setToastOpen(true);
              }}
              className="rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--brand)',
                color: 'var(--brand-fg)',
              }}
            >
              Show confirmation toast
            </button>
          </div>

          {toastOpen && (
            <div
              role="status"
              aria-live="polite"
              tabIndex={0}
              onMouseEnter={() => setToastPaused(true)}
              onMouseLeave={() => setToastPaused(false)}
              onFocus={() => setToastPaused(true)}
              onBlur={() => setToastPaused(false)}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border px-4 py-2.5 text-xs"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <span>
                Archived 1 item ·{' '}
                <span className="font-mono tabular-nums text-[var(--fg-muted)]">
                  {toastPaused ? 'Paused' : `Dismisses in ${toastSeconds}s`}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setToastOpen(false)}
                className="inline-flex items-center gap-1 rounded px-2 py-1 font-semibold text-[var(--brand)] hover:bg-[var(--brand-soft)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Undo
              </button>
            </div>
          )}
        </div>
      </div>
    </DemoShell>
  );
}
