import { PlaybookChapter } from '@/types/playbook';

export const META_RULES = [
  {
    number: 1,
    title: 'Rules are defaults, not laws.',
    description: 'When two conflict, the user’s task beats polish.',
  },
  {
    number: 2,
    title: 'Design every state, not just the happy path.',
    description:
      'Default, hover, focus, pressed, disabled, loading, empty, error, success, offline.',
  },
  {
    number: 3,
    title: 'Numbers here (ms, px, ratios) are starting points.',
    description: 'Tune them on real devices with real content.',
  },
] as const;

export const TAG_DESCRIPTIONS: Record<
  'Standard' | 'Evidence' | 'Convention' | 'Taste',
  string
> = {
  Standard:
    'Required by WCAG 2.2 or a platform guideline. Treat a violation as a bug.',
  Evidence: 'Supported by research, with the limits stated.',
  Convention: 'Widely used and works in practice, with little formal evidence.',
  Taste:
    'A style opinion. Choose it deliberately, test it, drop it if it fights your brand.',
};

export const PLAYBOOK_CHAPTERS: PlaybookChapter[] = [
  {
    number: '00',
    slug: 'how-to-use-this',
    title: 'How to use this',
    shortTitle: 'How to use',
    description:
      'Every rule says what to do, why, and where it stops applying. Rules are tagged by how much weight they can bear.',
    rules: [
      {
        id: 'tag-standard',
        title: 'Standard',
        tag: 'Standard',
        summary:
          'Required by WCAG 2.2 or a platform guideline. Treat a violation as a bug.',
      },
      {
        id: 'tag-evidence',
        title: 'Evidence',
        tag: 'Evidence',
        summary: 'Supported by research, with the limits stated.',
      },
      {
        id: 'tag-convention',
        title: 'Convention',
        tag: 'Convention',
        summary:
          'Widely used and works in practice, with little formal evidence.',
      },
      {
        id: 'tag-taste',
        title: 'Taste',
        tag: 'Taste',
        summary:
          'A style opinion. Choose it deliberately, test it, drop it if it fights your brand.',
      },
    ],
  },
  {
    number: '01',
    slug: 'accessibility',
    title: 'Accessibility (the foundation)',
    shortTitle: 'Accessibility',
    description:
      'Non-negotiable baselines from WCAG 2.2 and platform guidelines. Accessibility is the floor, not a polish pass.',
    rules: [
      {
        id: 'contrast',
        title: 'Contrast',
        tag: 'Standard',
        threshold: '4.5:1 / 3:1',
        summary:
          '4.5:1 for body text, 3:1 for large text (18pt, or 14pt bold) and for UI parts such as input borders and icons. Check both themes, and text over images or textures.',
      },
      {
        id: 'never-color-alone',
        title: 'Never color alone',
        tag: 'Standard',
        summary:
          'Pair color with an icon, text or pattern for errors, status, chart series and inline links.',
      },
      {
        id: 'visible-focus',
        title: 'Visible focus',
        tag: 'Standard',
        threshold: ':focus-visible',
        summary:
          'Every interactive element has a clear focus ring (use :focus-visible), and sticky headers must not cover the focused element. Never remove an outline without a replacement.',
      },
      {
        id: 'keyboard-complete',
        title: 'Keyboard complete',
        tag: 'Standard',
        summary:
          'Everything reachable and operable by keyboard, in logical order, with no traps. Modals trap focus while open and return it on close.',
      },
      {
        id: 'semantic-html-first',
        title: 'Semantic HTML first',
        tag: 'Standard',
        summary:
          'Use button, a, label, dialog, headings and landmarks before ARIA. A clickable div is a bug.',
      },
      {
        id: 'target-size',
        title: 'Target size',
        tag: 'Standard',
        threshold: '24px AA / 44–48px touch',
        summary:
          'WCAG 2.2 AA minimum is 24×24 CSS px. Aim for 44×44 (Apple) or 48×48 (Material) on touch, with at least 8px between neighbors. Grow the hit area with padding or a pseudo-element, not the icon.',
      },
      {
        id: 'reduced-motion',
        title: 'Reduced motion',
        tag: 'Standard',
        threshold: '>5s needs pause',
        summary:
          'Honor prefers-reduced-motion. Replace large movement, parallax, zoom and spin with fades or nothing; keep small functional feedback. Anything that moves by itself for over 5 seconds needs a pause control.',
      },
      {
        id: 'reflow-and-zoom',
        title: 'Reflow and zoom',
        tag: 'Standard',
        threshold: '320px / 200% zoom',
        summary:
          'Usable at 320px width and 200% zoom without two-way scrolling. Never disable pinch zoom. Size type in rem so user font settings work.',
      },
      {
        id: 'names-and-labels',
        title: 'Names and labels',
        tag: 'Standard',
        summary:
          'Every input has a programmatic label, every icon-only button an accessible name, every informative image alt text (empty alt if decorative).',
      },
      {
        id: 'announce-changes',
        title: 'Announce changes',
        tag: 'Standard',
        threshold: 'aria-live=polite',
        summary:
          'Toasts, inline errors and async results go through live regions (aria-live=polite; role=alert only for urgent errors). In single-page apps, move focus and update the title on route change.',
      },
      {
        id: 'time',
        title: 'Time',
        tag: 'Standard',
        summary:
          'Don’t auto-dismiss messages that need reading or action, and let people extend any timeout.',
      },
      {
        id: 'test-it',
        title: 'Test it',
        tag: 'Convention',
        summary:
          'Tab through everything, zoom to 200%, try VoiceOver or NVDA, run an automated checker. Automation catches only a fraction of issues, so the manual pass matters.',
      },
    ],
  },
  {
    number: '02',
    slug: 'cognitive-principles',
    title: 'Cognitive principles, stated accurately',
    shortTitle: 'Cognitive principles',
    description:
      'How human attention, memory, and decision-making actually behave—without pop-psychology myths or false precision.',
    rules: [
      {
        id: 'jakobs-law',
        title: 'Jakob’s Law',
        tag: 'Convention',
        summary:
          'People spend most of their time in other products, so reuse familiar patterns. Be novel only where novelty is your product’s value.',
      },
      {
        id: 'fitts-law',
        title: 'Fitts’s Law',
        tag: 'Evidence',
        summary:
          'Time to hit a target grows with distance and shrinks with size. Make frequent and primary targets larger and closer to where the pointer or thumb already is. On desktop, screen edges are easy to hit because the cursor stops there.',
      },
      {
        id: 'hick-hyman-law',
        title: 'Hick–Hyman Law',
        tag: 'Evidence',
        summary:
          'Decision time grows with the number of equally likely options. It does not mean fewer is always better, since hiding options costs navigation time. Group, prioritize and disclose progressively; surface the common choices.',
      },
      {
        id: 'choice-overload',
        title: 'Choice overload',
        tag: 'Evidence, contested',
        summary:
          'Too many options can cause deferral or regret, but a large meta-analysis found the average effect near zero. It appears when options are hard to compare, preferences are unclear, or the task is hard. Add filters, sorting, comparison and defaults before cutting options.',
      },
      {
        id: 'working-memory',
        title: 'Working memory',
        tag: 'Evidence',
        threshold: '~4 chunks',
        summary:
          'Miller’s 7±2 described recall span, and later work puts capacity nearer four chunks. Don’t cap menus or dashboards at 7. Use it to chunk things people must remember (phone numbers, codes) and to avoid making them carry information between screens.',
      },
      {
        id: 'response-time',
        title: 'Response time',
        tag: 'Evidence',
        threshold: '100ms / 1s / 10s',
        summary:
          'Under about 100ms feels instant, around 1s keeps the train of thought, 10s is the limit of attention. Acknowledge every action within ~100ms, show progress past about a second, and aim for under 400ms on routine results.',
      },
      {
        id: 'gestalt-grouping',
        title: 'Gestalt grouping',
        tag: 'Evidence',
        summary:
          'Proximity, common region (a shared card or background), similarity and uniform connectedness (a line joining steps) tell the eye what belongs together. Prefer space and common region over dividers and borders.',
      },
      {
        id: 'aesthetic-usability-effect',
        title: 'Aesthetic–usability effect',
        tag: 'Evidence',
        summary:
          'Attractive interfaces feel easier to use and get forgiven more, which can also hide real problems. Don’t let polish replace usability testing.',
      },
      {
        id: 'peak-end-rule',
        title: 'Peak–end rule',
        tag: 'Evidence',
        summary:
          'People judge an experience mostly by its most intense moment and its ending. Invest in first-run, success and error recovery.',
      },
      {
        id: 'goal-gradient',
        title: 'Goal gradient',
        tag: 'Evidence',
        summary:
          'Effort rises as a goal nears. Show progress in multi-step flows, and give onboarding bars a small head start.',
      },
      {
        id: 'isolation-von-restorff',
        title: 'Isolation (Von Restorff)',
        tag: 'Evidence',
        summary:
          'The item that differs is remembered. One primary button per view; if everything is emphasized, nothing is.',
      },
      {
        id: 'teslers-law',
        title: 'Tesler’s Law',
        tag: 'Convention',
        summary:
          'Complexity can’t be removed, only moved. Prefer the system carrying it (autofill, defaults, forgiving parsing).',
      },
      {
        id: 'banner-blindness',
        title: 'Banner blindness',
        tag: 'Evidence',
        summary:
          'People skip content that looks like advertising. The fix isn’t burying critical notices in body copy. Put important messages next to what they concern, in plain styling, and keep them until dealt with. Reserve top banners for site-wide status.',
      },
      {
        id: 'postels-law',
        title: 'Postel’s Law',
        tag: 'Convention',
        summary:
          'Accept messy input (spaces, dashes, case, pasted formatting), then normalize it, without silently changing meaning.',
      },
      {
        id: 'frequency-of-use',
        title: 'Frequency of use',
        tag: 'Convention',
        summary:
          'The more often an action repeats, the less decoration it carries. Command palettes, list navigation and shortcuts get no animation.',
      },
    ],
  },
  {
    number: '03',
    slug: 'layout-spacing-typography',
    title: 'Layout, spacing and typography',
    shortTitle: 'Layout & type',
    description:
      'Spatial rhythm, readable measures, optical alignment, and typographic discipline.',
    rules: [
      {
        id: 'spacing-scale',
        title: 'Spacing scale',
        tag: 'Convention',
        threshold: '4, 8, 12, 16, 24, 32, 48, 64px',
        summary:
          'A 4px base unit with an 8px rhythm for layout. Use tokens such as 4, 8, 12, 16, 24, 32, 48, 64 instead of ad hoc numbers. The point is a small finite set, not strictly multiples of 8.',
      },
      {
        id: 'semantic-spacing-tokens',
        title: 'Semantic spacing tokens',
        tag: 'Convention',
        summary:
          'Name spacing by role (tight, default, section) mapped onto the scale, so changing density is a token change.',
      },
      {
        id: 'proximity',
        title: 'Proximity',
        tag: 'Evidence',
        summary:
          'Gaps inside a group are smaller than gaps between groups. A label sits closer to its own field than to the previous one. More space above a heading than below it.',
      },
      {
        id: 'line-length',
        title: 'Line length',
        tag: 'Evidence',
        threshold: '45–75ch (~65 ideal)',
        summary:
          '45–75 characters for body text, about 65 ideal. Cap with max-width in ch.',
      },
      {
        id: 'line-height',
        title: 'Line height',
        tag: 'Convention',
        threshold: '1.4–1.6 body / 1.1–1.3 head',
        summary:
          'Body 1.4–1.6, headings 1.1–1.3. Scripts such as Sinhala, Tamil, Thai, Devanagari and Arabic have tall or stacked marks and often need 1.6–1.8; test with real text.',
      },
      {
        id: 'alignment',
        title: 'Alignment',
        tag: 'Convention',
        summary:
          'Start-align paragraphs. Center only short, isolated lines. Align mixed sizes on the baseline.',
      },
      {
        id: 'type-system',
        title: 'Type system',
        tag: 'Convention',
        threshold: '1.125–1.333 / ≥16px body',
        summary:
          'A modular scale (ratios 1.125–1.333), at most two typefaces, 16px minimum body on web (also stops iOS zooming into inputs), body at weight 400 and bold reserved for real emphasis.',
      },
      {
        id: 'numbers',
        title: 'Numbers',
        tag: 'Convention',
        threshold: 'tabular-nums',
        summary:
          'Use font-variant-numeric: tabular-nums for anything that updates, counts or aligns in columns, so digits don’t jitter.',
      },
      {
        id: 'text-wrapping',
        title: 'Text wrapping',
        tag: 'Convention',
        threshold: 'balance / pretty',
        summary:
          'text-wrap: balance on headings and pretty on paragraphs avoid lopsided lines and orphans.',
      },
      {
        id: 'radii',
        title: 'Radii',
        tag: 'Taste',
        threshold: 'inner = outer − padding',
        summary:
          'One radius per size class, with nested radii correct (inner = outer minus padding). Squircle corners are a refinement, not a requirement.',
      },
      {
        id: 'hierarchy-check',
        title: 'Hierarchy check',
        tag: 'Evidence',
        summary:
          'Size, weight, color and space work together. Squint test: blur the screen and see whether the most important thing is still first.',
      },
    ],
  },
  {
    number: '04',
    slug: 'color-and-surfaces',
    title: 'Color and surfaces',
    shortTitle: 'Color & surfaces',
    description:
      'Role-based perceptual color ramps, surface elevation in light and dark modes, and system color preferences.',
    rules: [
      {
        id: 'build-from-roles',
        title: 'Build from roles',
        tag: 'Convention',
        summary:
          'Define neutral, brand and semantic (success, warning, danger, info) ramps, each with steps for background, border, text and fill. A single-hue palette can’t carry status, so don’t force it.',
      },
      {
        id: 'perceptual-ramps',
        title: 'Perceptual ramps',
        tag: 'Convention',
        threshold: 'OKLCH',
        summary:
          'Generate ramps in OKLCH or a similar space so equal steps look equal and contrast is predictable.',
      },
      {
        id: 'tinted-neutrals-and-text-on-color',
        title: 'Tinted neutrals and text on color',
        tag: 'Taste',
        summary:
          'Neutrals nudged toward the brand hue, and button labels in a dark or light shade of the fill’s own hue, often look richer than pure gray, black or white. Verify contrast after tinting.',
      },
      {
        id: 'dark-mode',
        title: 'Dark mode',
        tag: 'Convention',
        summary:
          'Avoid pure black with pure white text; use dark grays and off-white text. Desaturate and lighten accents so they don’t vibrate. Show elevation with lighter surfaces, since shadows vanish. Re-check contrast rather than inverting.',
      },
      {
        id: 'shadows',
        title: 'Shadows',
        tag: 'Convention',
        threshold: '3–5 levels',
        summary:
          'Layer a tight contact shadow with a soft ambient one, keep one light direction, and use only 3 to 5 elevation levels.',
      },
      {
        id: 'one-dominant-action',
        title: 'One dominant action',
        tag: 'Evidence',
        summary:
          'One clearly dominant color use per view. Keep the danger color for destructive actions.',
      },
      {
        id: 'system-settings',
        title: 'System settings',
        tag: 'Convention',
        summary:
          'Support color-scheme, prefers-color-scheme and forced-colors (high contrast) mode.',
      },
    ],
  },
  {
    number: '05',
    slug: 'forms-and-input',
    title: 'Forms and input',
    shortTitle: 'Forms & input',
    description:
      'High-completion form design: clear labels, forgiving input, honest validation timing, and safe destructive actions.',
    rules: [
      {
        id: 'labels',
        title: 'Labels',
        tag: 'Standard',
        summary:
          'Always visible, top-aligned by default, single column. A placeholder is an example, never the label, and is usually too low in contrast.',
      },
      {
        id: 'right-input-right-keyboard',
        title: 'Right input, right keyboard',
        tag: 'Convention',
        summary:
          'Set type, inputmode and autocomplete (one-time-code, email, tel, postal-code, current-password, new-password). For codes and IDs use a text input with inputmode=numeric, not type=number, which drops leading zeros and reacts to scroll wheels. Keep type=number for true quantities.',
      },
      {
        id: 'ask-for-less',
        title: 'Ask for less',
        tag: 'Evidence',
        summary:
          'Every field costs completion. Remove optional fields, derive what you can (postcode lookup, country from locale), support autofill, and mark optional or required consistently.',
      },
      {
        id: 'validation-timing',
        title: 'Validation timing',
        tag: 'Convention',
        summary:
          'Validate on blur, not each keystroke. Once a field shows an error, re-validate live so it clears the moment it’s fixed. Don’t flag fields that are empty and untouched.',
      },
      {
        id: 'errors',
        title: 'Errors',
        tag: 'Standard',
        summary:
          'Message next to the field, in text, saying what went wrong and how to fix it. For long forms add a summary on top and move focus to it. Never clear what the person typed.',
      },
      {
        id: 'submit-behavior',
        title: 'Submit behavior',
        tag: 'Convention',
        summary:
          'On submit show a loading state and ignore repeat clicks (use aria-disabled or a busy state so focus isn’t lost), and make the server idempotent for payments and creates. Don’t disable submit on an invalid form without explaining why; let people press it and explain the problems.',
      },
      {
        id: 'enter-submits',
        title: 'Enter submits',
        tag: 'Convention',
        summary:
          'Single-line forms submit on Enter. In multiline fields, Enter adds a line and Cmd/Ctrl+Enter submits.',
      },
      {
        id: 'passwords-dates-phones-names',
        title: 'Passwords, dates, phones, names',
        tag: 'Convention',
        summary:
          'Allow paste and password managers, offer show/hide, state rules up front. Let people type dates, not only pick them. Accept any phone format. Don’t assume first/last names; one full-name field is often better.',
      },
      {
        id: 'preserve-progress',
        title: 'Preserve progress',
        tag: 'Convention',
        summary:
          'Keep form state across back navigation, refresh and errors, and autosave long drafts.',
      },
      {
        id: 'destructive-actions',
        title: 'Destructive actions',
        tag: 'Evidence',
        summary:
          'Prefer undo to confirmation dialogs, since people click through confirmations on autopilot. When an action truly can’t be undone, name the object and consequence, label buttons ‘Delete project’ and ‘Keep project’, and keep Delete visually apart from Save.',
      },
      {
        id: 'microcopy',
        title: 'Microcopy',
        tag: 'Convention',
        summary:
          'Sentence case, buttons that say what they do (‘Create account’, not ‘Submit’), plain words, no blame (‘We couldn’t find that email’, not ‘You entered an invalid email’), key words first in links and headings, never ‘click here’.',
      },
      {
        id: 'empty-states',
        title: 'Empty states',
        tag: 'Convention',
        summary:
          'Say what belongs here, why it’s empty, and offer one clear action. Treat first-run empty, no-results and error as different states.',
      },
    ],
  },
  {
    number: '06',
    slug: 'system-status-feedback-errors',
    title: 'System status, feedback and errors',
    shortTitle: 'Status & feedback',
    description:
      'Keep people informed at every latency tier, recover gracefully from failures, and respect attention.',
    rules: [
      {
        id: 'acknowledge-instantly',
        title: 'Acknowledge instantly',
        tag: 'Evidence',
        threshold: '~100ms',
        summary:
          'Show a pressed or pending state on touch-down or key-down, within about 100ms, even if the result takes longer.',
      },
      {
        id: 'loading',
        title: 'Loading',
        tag: 'Convention',
        threshold: '<300ms skip / ≥400ms hold',
        summary:
          'Don’t show a spinner for waits under about 300ms, since it flashes; delay it, then keep it up at least ~400ms. Use skeletons for content-shaped waits and determinate progress with an estimate beyond about 10 seconds.',
      },
      {
        id: 'optimistic-updates',
        title: 'Optimistic updates',
        tag: 'Convention',
        summary:
          'Apply low-risk actions (likes, reorders, toggles) immediately and roll back with a clear message on failure. Not for payments or irreversible actions.',
      },
      {
        id: 'toasts',
        title: 'Toasts',
        tag: 'Convention',
        summary:
          'Low-stakes confirmation only. Never for errors needing action or anything needed later. Pause the timer on hover and focus, leave them up long enough to read (longer with an Undo action), and announce them politely to screen readers.',
      },
      {
        id: 'error-recovery',
        title: 'Error recovery',
        tag: 'Convention',
        summary:
          'Say what happened, whether the person’s work is safe, and what to do next, with a retry. Don’t blame, and don’t show a raw code as the only content.',
      },
      {
        id: 'offline-and-slow-networks',
        title: 'Offline and slow networks',
        tag: 'Convention',
        summary:
          'Show connection state, queue actions where safe, and test on throttled networks.',
      },
      {
        id: 'permissions',
        title: 'Permissions',
        tag: 'Convention',
        summary:
          'Ask for notifications, location or camera in context, after explaining the benefit, never on first load. Handle ‘denied’ gracefully.',
      },
    ],
  },
  {
    number: '07',
    slug: 'navigation-structure-responsive',
    title: 'Navigation, structure and responsive design',
    shortTitle: 'Navigation & responsive',
    description:
      'Clear orientation, honest linkability, touch-and-keyboard parity, and content-driven responsiveness.',
    rules: [
      {
        id: 'show-where-you-are',
        title: 'Show where you are',
        tag: 'Evidence',
        summary:
          'Highlight the current location, keep navigation consistent, and use breadcrumbs for deep hierarchies.',
      },
      {
        id: 'labels-over-mystery-icons',
        title: 'Labels over mystery icons',
        tag: 'Evidence',
        summary:
          'Icon-only controls are ambiguous except a few universal ones (close, search, home). Add text labels, especially in primary navigation.',
      },
      {
        id: 'mobile-navigation',
        title: 'Mobile navigation',
        tag: 'Convention',
        threshold: '3–5 tabs',
        summary:
          'Bottom tab bars with 3–5 destinations suit primary navigation on phones. Put frequent actions in easy thumb reach. Thumb-zone maps vary by device and grip, so treat them as guidance.',
      },
      {
        id: 'search',
        title: 'Search',
        tag: 'Convention',
        summary:
          'Add search once content passes a few dozen items; make it forgiving (typo tolerance, recents, a helpful no-results page).',
      },
      {
        id: 'progressive-disclosure',
        title: 'Progressive disclosure',
        tag: 'Evidence',
        summary:
          'Show the common path and tuck advanced options behind a clear control, but never hide what people need often.',
      },
      {
        id: 'back-and-deep-links',
        title: 'Back and deep links',
        tag: 'Convention',
        summary:
          'The back button works, URLs reflect state, every meaningful view is linkable. Don’t hijack scroll or native gestures.',
      },
      {
        id: 'no-hover-only-features',
        title: 'No hover-only features',
        tag: 'Standard',
        summary:
          'Touch and keyboard users can’t hover. Anything revealed on hover must also appear on focus and tap.',
      },
      {
        id: 'responsive',
        title: 'Responsive',
        tag: 'Convention',
        threshold: 'dvh / container queries',
        summary:
          'Content-first, breakpoints where the content breaks, container queries for components, safe-area insets respected, dvh instead of vh on mobile.',
      },
      {
        id: 'modals-and-drawers',
        title: 'Modals and drawers',
        tag: 'Convention',
        summary:
          'Use for decisions that must interrupt. Dim or blur the backdrop (figure–ground) so attention goes to the active layer; trap and restore focus, close on Esc, lock background scroll, make the background inert, never stack them. Prefer inline or non-modal UI otherwise. Native dialog and popover handle much of this.',
      },
    ],
  },
  {
    number: '08',
    slug: 'data-display',
    title: 'Data display',
    shortTitle: 'Data display',
    description:
      'Scannable tables, honest charts, decision-focused dashboards, and locale-accurate formatting.',
    rules: [
      {
        id: 'tables',
        title: 'Tables',
        tag: 'Convention',
        summary:
          'Right-align numbers with tabular figures and consistent decimals, left-align text, put units in headers, show sort state, keep headers sticky on long tables, offer density options for power users.',
      },
      {
        id: 'truncation',
        title: 'Truncation',
        tag: 'Convention',
        summary:
          'Ellipsize only when the full value is available another way (tooltip, expand, detail view), and never for values people need to copy.',
      },
      {
        id: 'charts',
        title: 'Charts',
        tag: 'Convention',
        summary:
          'Label directly instead of leaning on legends, start bars at zero, use few series, don’t rely on color alone, and provide an accessible alternative such as a data table.',
      },
      {
        id: 'dashboards',
        title: 'Dashboards',
        tag: 'Convention',
        summary:
          'Lead with the few numbers that drive decisions, show change with comparison, and make empty, loading and stale-data states explicit.',
      },
      {
        id: 'dates-and-numbers',
        title: 'Dates and numbers',
        tag: 'Convention',
        threshold: 'Intl APIs',
        summary:
          'Use the Intl APIs for locale-correct formats, relative times (‘3 hours ago’) with the absolute time available, and state the time zone when it matters.',
      },
    ],
  },
  {
    number: '09',
    slug: 'motion',
    title: 'Motion',
    shortTitle: 'Motion',
    description:
      'Motion should orient, give feedback, preserve continuity or direct attention. If it does none of those, remove it.',
    introNote:
      'Motion should orient, give feedback, preserve continuity or direct attention. If it does none of those, remove it.',
    rules: [
      {
        id: 'durations',
        title: 'Durations',
        tag: 'Convention',
        threshold: '80–400ms',
        summary:
          'Press feedback 80–120ms; small state changes and dropdowns 150–250ms; cards, sheets and panels 250–350ms; full-screen transitions up to ~400ms. Over 500ms is rarely justified. Larger or farther-traveling elements get more time.',
      },
      {
        id: 'easing',
        title: 'Easing',
        tag: 'Convention',
        summary:
          'ease-out (decelerate) for entering, ease-in (accelerate) for leaving, ease-in-out for moving across the screen, linear only for continuous loops like spinners. Don’t default to plain ease for everything.',
      },
      {
        id: 'exits-shorter-than-entrances',
        title: 'Exits shorter than entrances',
        tag: 'Convention',
        threshold: '20–30% shorter',
        summary:
          'Roughly 20–30% shorter, since people have already moved on.',
      },
      {
        id: 'origin',
        title: 'Origin',
        tag: 'Convention',
        threshold: 'scale 0.95 → 1',
        summary:
          'Scale popovers and menus from their trigger (start near 0.95 scale with opacity) and collapse back into it. Modals scale from center.',
      },
      {
        id: 'press-feedback',
        title: 'Press feedback',
        tag: 'Convention',
        threshold: 'scale ~0.96–0.98',
        summary:
          'On press, scale to ~0.96–0.98 or darken instantly; on release, return with ease-out. A spring overshoot is fine on playful consumer surfaces, but keep utility UI (toolbars, forms, tables) free of bounce.',
      },
      {
        id: 'springs',
        title: 'Springs',
        tag: 'Convention',
        summary:
          'Use for gesture-driven, interruptible or physical motion where velocity should carry over (sheets, drag release). Define them by stiffness, damping and mass (or duration and bounce) in your library; there is no universal constant. Timed easing is fine for simple state changes.',
      },
      {
        id: 'interruptible',
        title: 'Interruptible',
        tag: 'Convention',
        summary:
          'Motion should reverse or retarget mid-flight. CSS transitions do this by default and keyframe animations don’t, so use transitions for interactive state.',
      },
      {
        id: 'direct-manipulation',
        title: 'Direct manipulation',
        tag: 'Convention',
        threshold: '1:1 tracking',
        summary:
          'While a finger or pointer is down, follow it 1:1 with no easing. Add resistance only at boundaries, and leave scrolling to native physics unless you build a custom scroller.',
      },
      {
        id: 'stagger',
        title: 'Stagger',
        tag: 'Convention',
        threshold: '20–40ms / ≤300ms total',
        summary:
          'Offset siblings by 20–40ms, animate only the first 8–10, keep the total under ~300ms, and never delay content people are waiting for.',
      },
      {
        id: 'performance',
        title: 'Performance',
        tag: 'Convention',
        threshold: 'transform & opacity',
        summary:
          'Animate transform and opacity only; avoid animating width, height, top or left. Use will-change sparingly. Test on a low-end phone.',
      },
      {
        id: 'shared-element-transitions',
        title: 'Shared-element transitions',
        tag: 'Convention',
        summary:
          'Morph between compact and expanded states to keep context (list to detail). Use the View Transitions API or your framework’s layout animations, and check current browser support.',
      },
      {
        id: 'counters-and-celebration',
        title: 'Counters and celebration',
        tag: 'Taste',
        threshold: '200–500ms',
        summary:
          'Roll digits only when the change is the point (balance, price, score), with tabular figures, animated digits hidden from assistive tech and the final value exposed. Success confirmations are a short check or pulse (200–500ms); save big animation for rare milestones.',
      },
      {
        id: 'motion-budget',
        title: 'Motion budget',
        tag: 'Convention',
        summary:
          'The more often someone does something, the less it animates. Zero animation for keyboard-driven and high-frequency actions; rich motion for first-run, milestones and marketing surfaces.',
      },
      {
        id: 'disneys-principles',
        title: 'Disney’s principles',
        tag: 'Taste',
        summary:
          'A vocabulary for animators, not a UI checklist. The ones that translate are slow-in/slow-out (easing), follow-through and overlap (children settle after the parent, stagger), staging (dim the rest, focus on one thing), and a little anticipation for large actions. Squash and stretch, arcs and secondary action suit expressive moments, not utility UI.',
      },
    ],
  },
  {
    number: '10',
    slug: 'frontend-engineering-performance',
    title: 'Frontend engineering and performance',
    shortTitle: 'Performance',
    description:
      'Field metrics, layout stability, asset discipline, zero-flash theming, and real-device test matrices.',
    rules: [
      {
        id: 'core-web-vitals',
        title: 'Core Web Vitals',
        tag: 'Evidence',
        threshold: 'LCP ≤2.5s · INP ≤200ms · CLS ≤0.1',
        summary:
          'Good targets at the 75th percentile are LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. Measure field data on real devices, not only your laptop.',
      },
      {
        id: 'no-layout-shift',
        title: 'No layout shift',
        tag: 'Evidence',
        summary:
          'Set width and height or aspect-ratio on images, video and embeds, reserve space for late content, and use scrollbar-gutter: stable.',
      },
      {
        id: 'images',
        title: 'Images',
        tag: 'Convention',
        summary:
          'Responsive srcset, modern formats, lazy-load below the fold, and prioritize (don’t lazy-load) the largest above-the-fold image.',
      },
      {
        id: 'fonts',
        title: 'Fonts',
        tag: 'Convention',
        summary:
          'Subset, preload the critical file, set font-display, use a size-adjusted fallback, and limit families and weights.',
      },
      {
        id: 'no-theme-flash',
        title: 'No theme flash',
        tag: 'Convention',
        summary:
          'Set the theme class with a tiny blocking inline script in the head before first paint, and set color-scheme so native controls match.',
      },
      {
        id: 'anchors-and-scroll',
        title: 'Anchors and scroll',
        tag: 'Convention',
        summary:
          'scroll-margin-top (or scroll-padding-top on the root) so sticky headers don’t cover jump targets; overscroll-behavior: contain in modals and inner scrollers.',
      },
      {
        id: 'share-previews',
        title: 'Share previews',
        tag: 'Convention',
        threshold: '1200×630 og:image',
        summary:
          'Set og:image (about 1200×630), title and description so links render as cards.',
      },
      {
        id: 'resilience',
        title: 'Resilience',
        tag: 'Convention',
        summary:
          'Core content and actions work before JavaScript finishes, and failures show a visible message instead of a blank screen.',
      },
      {
        id: 'test-matrix',
        title: 'Test matrix',
        tag: 'Convention',
        summary:
          'Small phone, large phone, tablet, desktop, one slow network, one low-end device, keyboard-only, screen reader, 200% zoom.',
      },
    ],
  },
  {
    number: '11',
    slug: 'trust-ethics-international',
    title: 'Trust, ethics and international use',
    shortTitle: 'Trust, i18n & AI',
    description:
      'Fair consent, honest pricing, global-ready layouts, and calibrated AI interfaces.',
    rules: [
      {
        id: 'no-dark-patterns',
        title: 'No dark patterns',
        tag: 'Evidence',
        summary:
          'No confirmshaming, hidden costs, pre-checked add-ons, or fake urgency and scarcity. Cancelling is about as easy as signing up. ‘Reject all’ carries equal weight to ‘Accept all’. Many of these practices are now regulated.',
      },
      {
        id: 'privacy-and-honesty',
        title: 'Privacy and honesty',
        tag: 'Convention',
        summary:
          'Collect the minimum, explain why you need each permission, make deleting data easy, and state costs, renewals and data use before people commit.',
      },
      {
        id: 'internationalization',
        title: 'Internationalization',
        tag: 'Convention',
        threshold: '+30–40% text growth',
        summary:
          'Expect text to grow 30–40% in some languages, never build sentences by concatenation, use locale-aware formats, use logical properties (margin-inline, padding-block) so right-to-left works, mirror layouts for RTL but not every icon, and test your fonts against every script you ship.',
      },
      {
        id: 'ai-features',
        title: 'AI features',
        tag: 'Convention',
        summary:
          'Mark generated content, show sources and uncertainty where it matters, give a stop button while streaming, allow edit and regenerate, make agent actions reviewable and undoable, and ask before irreversible steps. Don’t make a system sound more human, confident or certain than it is.',
      },
    ],
  },
  {
    number: '12',
    slug: 'surface-effects-showpiece',
    title: 'Surface effects and showpiece patterns',
    shortTitle: 'Surface effects',
    description:
      'These belong on marketing sites, portfolios and brand moments, not in core workflows (see the motion budget). Each costs performance, battery and often accessibility, so treat them as seasoning.',
    introNote:
      'These belong on marketing sites, portfolios and brand moments, not in core workflows (see the motion budget). Each costs performance, battery and often accessibility, so treat them as seasoning.',
    rules: [
      {
        id: 'static-textures-and-gradients',
        title: 'Static textures and gradients',
        tag: 'Taste',
        summary:
          'Felt, paper, graphite, halftone, dither, stipple, film grain, blueprint and dot grids, contour lines, blurred photos, soft sky, thermal gradients: cheap as small tiled images, CSS gradients or SVG filters. Keep them subtle and check text contrast over them. Grain on gradients is the best-justified use, since it hides banding.',
      },
      {
        id: 'reveal-and-transition-effects',
        title: 'Reveal and transition effects',
        tag: 'Taste',
        summary:
          'Clip-path and mask reveals, dot-matrix reveal, rift, genie, particle morph and disintegration: clip-path and masks are inexpensive, canvas particles are not. Keep them short, never block content behind them, and skip them under reduced motion.',
      },
      {
        id: 'webgl-and-shader-effects',
        title: 'WebGL and shader effects',
        tag: 'Taste',
        summary:
          'Liquid distortion, ripples, liquid cursor, fluted glass, 3D flythrough, cylinder carousel, product flip, hyperspace tunnel, iridescent shapes: highest cost and risk. Lazy-load, pause offscreen, cap pixel ratio, provide a static fallback for low-power and reduced-motion users, and keep content reachable without them.',
      },
      {
        id: 'novel-navigation',
        title: 'Novel navigation',
        tag: 'Taste',
        summary:
          'Record wall, book flip, walkthrough zoom, grid collage: these trade Jakob’s Law for memorability. Use only where exploration is the product, and keep standard navigation available.',
      },
      {
        id: 'developer-flavored-styles',
        title: 'Developer-flavored styles',
        tag: 'Taste',
        summary:
          'ASCII, agentic-build animations: fine as brand expression; keep text as real, selectable, readable text.',
      },
    ],
  },
  {
    number: '13',
    slug: 'pre-ship-checklist',
    title: 'Pre-ship checklist',
    shortTitle: 'Pre-ship checklist',
    description:
      'Seventeen concrete checks to run before shipping any screen or flow. Interactive progress persists locally.',
    rules: [],
  },
  {
    number: '14',
    slug: 'what-changed-from-v1',
    title: 'What changed from version 1',
    shortTitle: 'Changelog v1 → v2',
    description:
      'How version 2 was rebuilt from the critique of the first playbook.',
    rules: [],
  },
  {
    number: '15',
    slug: 'where-to-verify',
    title: 'Where to verify',
    shortTitle: 'Where to verify',
    description:
      'Primary standards, research papers, and guidelines to check before quoting any number as fact.',
    rules: [],
  },
];

export function getChapterBySlug(slug: string): PlaybookChapter | undefined {
  return PLAYBOOK_CHAPTERS.find((c) => c.slug === slug);
}
