import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nijiros AI · 虹 · AI for every person, crafted in Tokyo',
  description:
    'Nijiros is a Tokyo AI startup founded in 2026, building AI that everyone can use and that can handle everything: assistants, autonomous agents, vision, voice and edge AI.',
};

export const viewport: Viewport = { themeColor: '#0f0e0c' };

const FONTS =
  'https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600;700;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Yuji+Syuku&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&display=swap';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={FONTS} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
