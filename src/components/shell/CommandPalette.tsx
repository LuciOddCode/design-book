'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, X } from 'lucide-react';
import { PLAYBOOK_CHAPTERS } from '@/data/chapters';
import { usePlaybook } from '@/components/PlaybookContext';
import { TagBadge } from '@/components/playbook/TagBadge';
import { RuleTag } from '@/types/playbook';

interface SearchEntry {
  type: 'chapter' | 'rule';
  id: string;
  title: string;
  subtitle: string;
  href: string;
  tag?: RuleTag;
  searchText: string;
}

export function CommandPalette() {
  const { isSearchOpen, setSearchOpen } = usePlaybook();
  if (!isSearchOpen) return null;
  return <CommandPaletteModal onClose={() => setSearchOpen(false)} />;
}

function CommandPaletteModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const entries = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [];
    for (const ch of PLAYBOOK_CHAPTERS) {
      list.push({
        type: 'chapter',
        id: `ch-${ch.slug}`,
        title: `${ch.number}. ${ch.title}`,
        subtitle: ch.description,
        href:
          ch.slug === 'pre-ship-checklist'
            ? '/checklist'
            : `/chapters/${ch.slug}`,
        searchText: `${ch.number} ${ch.title} ${ch.description}`.toLowerCase(),
      });
      for (const rule of ch.rules) {
        list.push({
          type: 'rule',
          id: `${ch.slug}#${rule.id}`,
          title: rule.title,
          subtitle: `${ch.number}. ${ch.shortTitle} — ${rule.summary}`,
          href: `/chapters/${ch.slug}#${rule.id}`,
          tag: rule.tag,
          searchText:
            `${rule.title} ${rule.tag} ${rule.summary} ${rule.threshold ?? ''} ${ch.shortTitle}`.toLowerCase(),
        });
      }
    }
    return list;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 12);
    return entries.filter((e) => e.searchText.includes(q)).slice(0, 16);
  }, [entries, query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      navigateTo(results[activeIndex].href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]"
      style={{ backgroundColor: 'oklch(0.12 0.01 255 / 0.55)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Search playbook rules and chapters"
      onClick={onClose}
    >
      {/* Zero animation on command palette (Frequency of use / Motion budget) */}
      <div
        className="w-full max-w-2xl overflow-hidden rounded-[var(--radius-lg)] border"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <Search className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" aria-hidden="true" />
          <label htmlFor="playbook-cmd-search" className="sr-only">
            Search rules, chapters, or tags
          </label>
          <input
            ref={inputRef}
            id="playbook-cmd-search"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search rules, principles, or tags (e.g. contrast, fitts, oklch)..."
            className="w-full bg-transparent text-base text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--fg-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--fg)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul
          className="max-h-[56vh] overflow-y-auto overscroll-contain p-2"
          role="listbox"
          aria-label="Search results"
        >
          {results.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-[var(--fg-muted)]">
              No matching rules or chapters found for “{query}”.
            </li>
          ) : (
            results.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => navigateTo(item.href)}
                    className="flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left"
                    style={{
                      backgroundColor: isActive ? 'var(--brand-soft)' : 'transparent',
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium text-[var(--fg)]">
                          {item.title}
                        </span>
                        {item.tag && <TagBadge tag={item.tag} />}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[var(--fg-muted)]">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[var(--fg-subtle)]"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div
          className="flex items-center justify-between border-t px-4 py-2 text-xs text-[var(--fg-subtle)]"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
        >
          <span>Use ↑↓ to navigate, Enter to open, Esc to close</span>
          <span className="font-mono">Zero animation</span>
        </div>
      </div>
    </div>
  );
}
