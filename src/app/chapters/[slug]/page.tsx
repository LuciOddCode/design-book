import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getChapterBySlug, PLAYBOOK_CHAPTERS } from '@/data/chapters';
import { ChapterView } from '@/components/playbook/ChapterView';

export function generateStaticParams() {
  return PLAYBOOK_CHAPTERS.filter((c) => c.slug !== 'pre-ship-checklist').map(
    (c) => ({
      slug: c.slug,
    })
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) {
    return { title: 'Chapter not found — UI/UX Playbook v2' };
  }
  return {
    title: `${chapter.number}. ${chapter.shortTitle} — UI/UX Playbook v2`,
    description: chapter.description,
  };
}

async function ChapterContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) notFound();

  return <ChapterView chapter={chapter} />;
}

export default function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl space-y-6 animate-pulse">
          <div className="h-8 w-48 rounded bg-[var(--bg-muted)]" />
          <div className="h-10 w-96 max-w-full rounded bg-[var(--bg-muted)]" />
          <div className="h-48 w-full rounded-[var(--radius-lg)] bg-[var(--bg-subtle)]" />
        </div>
      }
    >
      <ChapterContent params={params} />
    </Suspense>
  );
}
