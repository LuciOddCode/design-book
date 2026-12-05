import { ChangelogEntry, VerificationSource } from '@/types/playbook';

export const CHANGELOG_V1_TO_V2: ChangelogEntry[] = [
  {
    category: 'Corrected',
    detail:
      'Parkinson’s Law (it concerns time, not effort), the Miller ‘7 items’ cap, the absolute Hick and choice-overload claims, and the loose use of Closure.',
  },
  {
    category: 'Contradictions resolved',
    detail:
      'The spacing scale now admits 4px and 12px steps; press-and-spring is separated from ‘no bounce on everyday UI’; high-frequency actions are exempt from motion; showpiece effects are fenced off from core workflows.',
  },
  {
    category: 'False precision replaced',
    detail:
      'iOS-specific decay and rubber-band constants became ranges and tuning guidance.',
  },
  {
    category: 'Added',
    detail:
      'Accessibility, system status and error handling, navigation and responsive design, data display, trust and ethics, internationalization, AI interface patterns, confidence tags, and a pre-ship checklist.',
  },
  {
    category: 'Reorganized',
    detail:
      'The two effect catalogs became one section with costs and constraints.',
  },
];

export const VERIFICATION_SOURCES: VerificationSource[] = [
  {
    name: 'WCAG 2.2 & WAI-ARIA Authoring Practices',
    scope: 'Accessibility standards, contrast, target size, focus, live regions, and widget patterns.',
    url: 'https://www.w3.org/TR/WCAG22/',
  },
  {
    name: 'Apple Human Interface Guidelines',
    scope: '44×44pt touch targets, platform navigation, motion, and iOS/macOS conventions.',
    url: 'https://developer.apple.com/design/human-interface-guidelines/',
  },
  {
    name: 'Material Design 3',
    scope: '48×48dp touch targets, elevation, color roles, and motion tokens.',
    url: 'https://m3.material.io/',
  },
  {
    name: 'Nielsen Norman Group (NN/g)',
    scope: 'Ten usability heuristics and response-time thresholds (100ms, 1s, 10s).',
    url: 'https://www.nngroup.com/articles/ten-usability-heuristics/',
  },
  {
    name: 'web.dev — Core Web Vitals',
    scope: 'Field targets at the 75th percentile (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1).',
    url: 'https://web.dev/explore/learn-core-web-vitals',
  },
  {
    name: 'Baymard Institute',
    scope: 'Empirical UX research on forms, validation, inline errors, and checkout flows.',
    url: 'https://baymard.com/research',
  },
  {
    name: 'Scheibehenne et al. (2010) & Chernev et al. (2015)',
    scope: 'Meta-analyses on choice overload: near-zero average effect, moderators when task/comparison is hard.',
    url: 'https://academic.oup.com/jcr/article-abstract/37/3/409/1825343',
  },
  {
    name: 'Cowan (2001) — Working-memory capacity',
    scope: 'The magical number 4 in short-term memory: why ~4 chunks is more accurate than capping UI menus at 7.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/11515286/',
  },
  {
    name: 'Laws of UX',
    scope: 'Handy index of cognitive principles—always verify primary sources before quoting a number as fact.',
    url: 'https://lawsofux.com/',
  },
];
