export type RuleTag =
  | 'Standard'
  | 'Evidence'
  | 'Evidence, contested'
  | 'Convention'
  | 'Taste';

export interface PlaybookRule {
  id: string;
  title: string;
  tag: RuleTag;
  summary: string;
  /** Optional key metric or starting threshold shown as a subtle chip */
  threshold?: string;
}

export interface PlaybookChapter {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  introNote?: string;
  rules: PlaybookRule[];
}

export interface ChecklistItem {
  id: number;
  text: string;
  chapterSlug: string;
  chapterLabel: string;
  category: 'Accessibility' | 'States & Feedback' | 'Forms & Copy' | 'Performance & Ethics' | 'Testing';
}

export interface ChangelogEntry {
  category: 'Corrected' | 'Contradictions resolved' | 'False precision replaced' | 'Added' | 'Reorganized';
  detail: string;
}

export interface VerificationSource {
  name: string;
  scope: string;
  url: string;
}
