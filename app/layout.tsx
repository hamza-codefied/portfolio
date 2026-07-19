import type { Metadata } from 'next';
import '@/index.css';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: {
    default: 'Hamza Ali — Full Stack Engineer',
    template: '%s — Hamza Ali',
  },
  description:
    'Portfolio of Hamza Ali, a full stack engineer building fast, accessible, and beautifully animated web applications end-to-end.',
  icons: { icon: '/shortlogo.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. ColorZilla adds
    // `cz-shortcut-listen`) mutate <html>/<body> before React hydrates,
    // which would otherwise trigger a spurious attribute-mismatch warning.
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
