'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { PlaybookChapter } from '@/types/playbook';
import { META_RULES, PLAYBOOK_CHAPTERS } from '@/data/chapters';
import { CHANGELOG_V1_TO_V2, VERIFICATION_SOURCES } from '@/data/sources';
import { usePlaybook } from '@/components/PlaybookContext';
import { RuleCard } from './RuleCard';
import { FoundationsDemo } from '@/components/demos/FoundationsDemo';
import { AccessibilityDemo } from '@/components/demos/AccessibilityDemo';
import { CognitiveDemo } from '@/components/demos/CognitiveDemo';
import { TypographyDemo } from '@/components/demos/TypographyDemo';
import { ColorSurfacesDemo } from '@/components/demos/ColorSurfacesDemo';
import { FormsDemo } from '@/components/demos/FormsDemo';
import { FeedbackDemo } from '@/components/demos/FeedbackDemo';
import { NavigationDemo } from '@/components/demos/NavigationDemo';
import { DataDisplayDemo } from '@/components/demos/DataDisplayDemo';
import { MotionDemo } from '@/components/demos/MotionDemo';
import { PerformanceDemo } from '@/components/demos/PerformanceDemo';
import { TrustI18nAiDemo } from '@/components/demos/TrustI18nAiDemo';
import { SurfaceEffectsDemo } from '@/components/demos/SurfaceEffectsDemo';

function renderChapterDemo(slug: string) {
  switch (slug) {
    case 'how-to-use-this':
      return <FoundationsDemo />;
    case 'accessibility':
      return <AccessibilityDemo />;
    case 'cognitive-principles':
      return <CognitiveDemo />;
    case 'layout-spacing-typography':
      return <TypographyDemo />;
    case 'color-and-surfaces':
      return <ColorSurfacesDemo />;
    case 'forms-and-input':
      return <FormsDemo />;
    case 'system-status-feedback-errors':
      return <FeedbackDemo />;
    case 'navigation-structure-responsive':
      return <NavigationDemo />;
    case 'data-display':
      return <DataDisplayDemo />;
    case 'motion':
      return <MotionDemo />;
    case 'frontend-engineering-performance':
      return <PerformanceDemo />;
    case 'trust-ethics-international':
      return <TrustI18nAiDemo />;
    case 'surface-effects-showpiece':
      return <SurfaceEffectsDemo />;
    default:
      return null;
  }
}

export function ChapterView({ chapter }: { chapter: PlaybookChapter }) {
  const { tagFilter, setTagFilter, matchesFilter } = usePlaybook();

  const currentIdx = PLAYBOOK_CHAPTERS.findIndex((c) => c.slug === chapter.slug);
  const prevChapter = currentIdx > 0 ? PLAYBOOK_CHAPTERS[currentIdx - 1] : null;
  const nextChapter =
    currentIdx < PLAYBOOK_CHAPTERS.length - 1
      ? PLAYBOOK_CHAPTERS[currentIdx + 1]
      : null;

  const filteredRules = chapter.rules.filter((r) => matchesFilter(r.tag));

  const chapterHref = (ch: PlaybookChapter) =>
    ch.slug === 'pre-ship-checklist' ? '/checklist' : `/chapters/${ch.slug}`;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Chapter Header */}
      <header className="space-y-3 border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--fg-subtle)]">
          <span>Chapter {chapter.number}</span>
          {chapter.rules.length > 0 && (
            <>
              <span>·</span>
              <span className="tabular-nums">
                {filteredRules.length} of {chapter.rules.length} rules
              </span>
            </>
          )}
        </div>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
          {chapter.title}
        </h1>
        <p className="measure-prose text-pretty text-base leading-relaxed text-[var(--fg-muted)]">
          {chapter.description}
        </p>
      </header>

      {/* Meta-rules callout for Chapter 00 */}
      {chapter.slug === 'how-to-use-this' && (
        <section aria-label="Three meta-rules" className="grid gap-4 sm:grid-cols-3">
          {META_RULES.map((m) => (
            <div
              key={m.number}
              className="rounded-[var(--radius-md)] border p-4"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border)',
              }}
            >
              <span className="font-mono text-xs font-semibold text-[var(--brand)]">
                Meta-rule {m.number}
              </span>
              <h2 className="mt-1.5 text-sm font-semibold text-[var(--fg)]">
                {m.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                {m.description}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Interactive Concept Lab */}
      {renderChapterDemo(chapter.slug)}

      {/* Rules List */}
      {chapter.rules.length > 0 && (
        <section aria-label="Chapter rules" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
              Rules &amp; guidance
            </h2>
            {tagFilter !== 'All' && (
              <button
                type="button"
                onClick={() => setTagFilter('All')}
                className="text-xs font-medium text-[var(--brand)] hover:underline"
              >
                Showing {tagFilter} only · Clear filter
              </button>
            )}
          </div>

          {filteredRules.length === 0 ? (
            <div
              className="rounded-[var(--radius-md)] border p-6 text-center"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border)',
              }}
            >
              <p className="text-sm font-medium text-[var(--fg)]">
                No rules in this chapter are tagged [{tagFilter}].
              </p>
              <button
                type="button"
                onClick={() => setTagFilter('All')}
                className="mt-2 rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--brand)',
                  color: 'var(--brand-fg)',
                }}
              >
                Show all rules
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRules.map((rule) => (
                <RuleCard key={rule.id} rule={rule} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Chapter 14: Changelog v1 -> v2 */}
      {chapter.slug === 'what-changed-from-v1' && (
        <section aria-label="Changes from version 1" className="space-y-4">
          {CHANGELOG_V1_TO_V2.map((entry) => (
            <div
              key={entry.category}
              className="rounded-[var(--radius-md)] border p-5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border)',
              }}
            >
              <h2 className="text-base font-semibold text-[var(--fg)]">
                {entry.category}
              </h2>
              <p className="measure-prose mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                {entry.detail}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Chapter 15: Where to verify */}
      {chapter.slug === 'where-to-verify' && (
        <section aria-label="Primary verification sources" className="space-y-3">
          {VERIFICATION_SOURCES.map((src) => (
            <a
              key={src.name}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-start justify-between gap-4 rounded-[var(--radius-md)] border p-4 transition-colors hover:bg-[var(--bg-subtle)]"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border)',
              }}
            >
              <div>
                <h2 className="text-sm font-semibold text-[var(--fg)]">
                  {src.name}
                </h2>
                <p className="measure-prose mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {src.scope}
                </p>
              </div>
              <ExternalLink
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-subtle)]"
                aria-hidden="true"
              />
            </a>
          ))}
        </section>
      )}

      {/* Prev / Next Footer */}
      <nav
        aria-label="Chapter pagination"
        className="flex flex-wrap items-center justify-between gap-4 border-t pt-6"
        style={{ borderColor: 'var(--border)' }}
      >
        {prevChapter ? (
          <Link
            href={chapterHref(prevChapter)}
            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border px-4 py-2.5 text-sm font-medium hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: 'var(--border)' }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {prevChapter.number}. {prevChapter.shortTitle}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextChapter && (
          <Link
            href={chapterHref(nextChapter)}
            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border px-4 py-2.5 text-sm font-medium hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: 'var(--border)' }}
          >
            <span>
              {nextChapter.number}. {nextChapter.shortTitle}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
