import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GŌ Beauty — Skin Longevity in Every Formula',
  description:
    'Intense Restore NMN + Resveratrol Skin Longevity Gel-Cream. A topical longevity supplement that replenishes moisture and fortifies the skin barrier.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
