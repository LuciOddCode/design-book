import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { PlaybookProvider } from '@/components/PlaybookContext';
import { AppShell } from '@/components/shell/AppShell';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'UI/UX Playbook, Version 2 — Interactive Design Reference',
  description:
    'A living UI/UX reference playbook with confidence-tagged rules, interactive concept labs, and an exportable pre-ship checklist.',
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('playbook-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full" suppressHydrationWarning>
        <PlaybookProvider>
          <AppShell>{children}</AppShell>
        </PlaybookProvider>
      </body>
    </html>
  );
}
