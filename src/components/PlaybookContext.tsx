'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';
import { RuleTag } from '@/types/playbook';

export type TagFilter = 'All' | 'Standard' | 'Evidence' | 'Convention' | 'Taste';

interface PlaybookContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  tagFilter: TagFilter;
  setTagFilter: (tag: TagFilter) => void;
  matchesFilter: (tag: RuleTag) => boolean;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const PlaybookContext = createContext<PlaybookContextValue | null>(null);
const PREFS_EVENT = 'playbook-prefs-change';

function subscribePrefs(cb: () => void) {
  window.addEventListener('storage', cb);
  window.addEventListener(PREFS_EVENT, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(PREFS_EVENT, cb);
  };
}

function getThemeSnapshot(): 'light' | 'dark' {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getMotionSnapshot(): boolean {
  return localStorage.getItem('playbook-reduced-motion') === 'true';
}

export function PlaybookProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribePrefs,
    getThemeSnapshot,
    () => 'light' as const
  );
  const reducedMotion = useSyncExternalStore(
    subscribePrefs,
    getMotionSnapshot,
    () => false
  );
  const [tagFilter, setTagFilter] = useState<TagFilter>('All');
  const [isSearchOpen, setSearchOpen] = useState(false);

  // Sync reduced-motion attribute to DOM
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-reduced-motion',
      reducedMotion ? 'true' : 'false'
    );
  }, [reducedMotion]);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem('playbook-theme', next);
    window.dispatchEvent(new Event(PREFS_EVENT));
  };

  const toggleReducedMotion = () => {
    const next = !reducedMotion;
    localStorage.setItem('playbook-reduced-motion', String(next));
    document.documentElement.setAttribute(
      'data-reduced-motion',
      next ? 'true' : 'false'
    );
    window.dispatchEvent(new Event(PREFS_EVENT));
  };

  const matchesFilter = (tag: RuleTag) => {
    if (tagFilter === 'All') return true;
    if (tagFilter === 'Evidence') {
      return tag === 'Evidence' || tag === 'Evidence, contested';
    }
    return tag === tagFilter;
  };

  return (
    <PlaybookContext.Provider
      value={{
        theme,
        toggleTheme,
        reducedMotion,
        toggleReducedMotion,
        tagFilter,
        setTagFilter,
        matchesFilter,
        isSearchOpen,
        setSearchOpen,
      }}
    >
      {children}
    </PlaybookContext.Provider>
  );
}

export function usePlaybook() {
  const ctx = useContext(PlaybookContext);
  if (!ctx) {
    throw new Error('usePlaybook must be used within PlaybookProvider');
  }
  return ctx;
}
