'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  CheckSquare,
  Compass,
  FlaskConical,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Wind,
  X,
} from 'lucide-react';
import { PLAYBOOK_CHAPTERS } from '@/data/chapters';
import { TagFilter, usePlaybook } from '@/components/PlaybookContext';
import { CommandPalette } from './CommandPalette';

const FILTER_OPTIONS: {
  value: TagFilter;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { value: 'All', label: 'All', icon: BookOpen },
  { value: 'Standard', label: 'Standard', icon: ShieldCheck },
  { value: 'Evidence', label: 'Evidence', icon: FlaskConical },
  { value: 'Convention', label: 'Convention', icon: Compass },
  { value: 'Taste', label: 'Taste', icon: Sparkles },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    reducedMotion,
    toggleReducedMotion,
    tagFilter,
    setTagFilter,
    setSearchOpen,
  } = usePlaybook();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileNavOpen]);

  const navContent = (
    <nav
      aria-label="Playbook chapters"
      className="space-y-1 p-3"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) {
          setMobileNavOpen(false);
        }
      }}
    >
      <Link
        href="/"
        className="flex items-center gap-2.5 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium transition-colors"
        style={{
          backgroundColor: pathname === '/' ? 'var(--brand-soft)' : 'transparent',
          color: pathname === '/' ? 'var(--brand-soft-fg)' : 'var(--fg)',
        }}
        aria-current={pathname === '/' ? 'page' : undefined}
      >
        <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Overview &amp; meta-rules</span>
      </Link>

      <div
        className="my-2 border-t pt-2"
        style={{ borderColor: 'var(--border)' }}
      >
        <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">
          Chapters
        </p>
      </div>

      {PLAYBOOK_CHAPTERS.map((ch) => {
        const href =
          ch.slug === 'pre-ship-checklist'
            ? '/checklist'
            : `/chapters/${ch.slug}`;
        const active = pathname === href;
        const isChecklist = ch.slug === 'pre-ship-checklist';

        return (
          <Link
            key={ch.slug}
            href={href}
            aria-current={active ? 'page' : undefined}
            className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm transition-colors"
            style={{
              backgroundColor: active ? 'var(--brand-soft)' : 'transparent',
              color: active ? 'var(--brand-soft-fg)' : 'var(--fg-muted)',
              fontWeight: active ? 600 : 400,
            }}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="font-mono text-xs tabular-nums text-[var(--fg-subtle)]">
                {ch.number}
              </span>
              <span className="truncate">{ch.shortTitle}</span>
            </span>
            {isChecklist ? (
              <CheckSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              ch.rules.length > 0 && (
                <span className="font-mono text-xs tabular-nums text-[var(--fg-subtle)]">
                  {ch.rules.length}
                </span>
              )
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: 'var(--brand)',
          color: 'var(--brand-fg)',
        }}
      >
        Skip to main content
      </a>

      {/* Sticky Top Utility Bar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in oklch, var(--bg) 88%, transparent)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open chapter navigation"
              aria-expanded={mobileNavOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] text-[var(--fg)] hover:bg-[var(--bg-muted)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-[var(--radius-sm)] px-1.5 py-1"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] font-mono text-xs font-bold"
                style={{
                  backgroundColor: 'var(--brand)',
                  color: 'var(--brand-fg)',
                }}
              >
                v2
              </span>
              <span className="text-sm font-semibold tracking-tight text-[var(--fg)] sm:text-base">
                UI/UX Playbook
              </span>
            </Link>
          </div>

          {/* Center: Tag Filter Pills (desktop) */}
          <div
            className="hidden items-center gap-1 rounded-full border p-1 xl:flex"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
            role="group"
            aria-label="Filter rules by confidence tag"
          >
            {FILTER_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const selected = tagFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTagFilter(opt.value)}
                  aria-pressed={selected}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: selected
                      ? 'var(--bg-elevated)'
                      : 'transparent',
                    color: selected ? 'var(--fg)' : 'var(--fg-muted)',
                    boxShadow: selected ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Search, Reduced Motion, Theme */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border px-3 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border)',
              }}
              aria-label="Search playbook (Command K)"
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd
                className="hidden rounded px-1.5 py-0.5 font-mono text-[11px] sm:inline"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--fg-subtle)',
                }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              title="Toggle reduced motion simulation"
              className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-xs font-medium"
              style={{
                backgroundColor: reducedMotion
                  ? 'var(--brand-soft)'
                  : 'var(--bg-elevated)',
                borderColor: reducedMotion ? 'var(--brand)' : 'var(--border)',
                color: reducedMotion ? 'var(--brand-soft-fg)' : 'var(--fg-muted)',
              }}
            >
              <Wind className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden md:inline">
                {reducedMotion ? 'Motion reduced' : 'Reduce motion'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border text-[var(--fg)] hover:bg-[var(--bg-subtle)]"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border)',
              }}
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body: Sidebar + Content */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-1">
        {/* Desktop Sidebar */}
        <aside
          className="hidden w-68 shrink-0 border-r lg:block"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="sticky top-[57px] max-h-[calc(100dvh-57px)] overflow-y-auto overscroll-contain py-2">
            {navContent}
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div
            className="fixed inset-0 z-40 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Chapter navigation"
          >
            <div
              className="fixed inset-0"
              style={{ backgroundColor: 'oklch(0.12 0.01 255 / 0.5)' }}
              onClick={() => setMobileNavOpen(false)}
            />
            <div
              className="relative z-10 flex h-full w-76 max-w-[85vw] flex-col border-r"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
              }}
            >
              <div
                className="flex items-center justify-between border-b px-4 py-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="text-sm font-semibold">Chapters</span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close chapter navigation"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] text-[var(--fg-muted)] hover:bg-[var(--bg-muted)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto overscroll-contain">
                {navContent}
              </div>
            </div>
          </div>
        )}

        <main
          id="main-content"
          className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12"
        >
          {children}
        </main>
      </div>

      <CommandPalette />
    </div>
  );
}
